
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const response = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return response({ error: "Method not allowed" }, 405);
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get(
      "SUPABASE_SERVICE_ROLE_KEY"
    );
    const paystackKey = Deno.env.get("PAYSTACK_SECRET_KEY");

    if (!supabaseUrl || !serviceRoleKey || !paystackKey) {
      throw new Error(
        "Required server environment variables are missing."
      );
    }

    const supabase = createClient(
      supabaseUrl,
      serviceRoleKey
    );

    const body = await req.json();
    const reference = String(body.reference || "").trim();

    if (
      !reference ||
      reference.length > 100 ||
      !/^[a-zA-Z0-9._=-]+$/.test(reference)
    ) {
      return response(
        { error: "Invalid payment reference." },
        400
      );
    }

    // Find the order associated with this Paystack reference.
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .select(`
        id,
        order_number,
        email,
        subtotal,
        delivery_fee,
        total,
        delivery_payment,
        payment_method,
        payment_status,
        paystack_reference
      `)
      .eq("paystack_reference", reference)
      .maybeSingle();

    if (orderError) throw orderError;

    if (!order) {
      return response(
        { error: "No order was found for this payment reference." },
        404
      );
    }

    if (order.payment_method !== "paystack") {
      return response(
        { error: "This order does not use Paystack." },
        400
      );
    }

    // Make repeated verification requests safe.
    if (order.payment_status === "paid") {
      return response({
        success: true,
        message: "This order has already been paid.",
        order_id: order.id,
        order_number: order.order_number,
        total: order.total,
      });
    }

    // Ask Paystack to verify the transaction.
    const paystackResponse = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${paystackKey}`,
          "Content-Type": "application/json",
        },
      }
    );

    const paystackResult = await paystackResponse.json();

    if (!paystackResponse.ok || !paystackResult.status) {
      console.error(
        "Paystack verification error:",
        paystackResult.message
      );

      return response(
        {
          error:
            paystackResult.message ||
            "Unable to verify your payment. Please try again.",
        },
        502
      );
    }

    const transaction = paystackResult.data;

    // Confirm the transaction reference.
    if (transaction.reference !== reference) {
      return response(
        { error: "Payment reference does not match." },
        400
      );
    }

    // Confirm the currency.
    if (transaction.currency !== "NGN") {
      return response(
        { error: "Incorrect payment currency." },
        400
      );
    }

    // Confirm that the customer paid the correct amount.
    // Delivery may be paid separately on arrival.
    const amountToPay =
      order.delivery_payment === "on_arrival"
        ? Number(order.subtotal)
        : Number(order.total);

    const expectedAmount = Math.round(amountToPay * 100);

    if (
      !Number.isSafeInteger(expectedAmount) ||
      expectedAmount <= 0 ||
      transaction.amount !== expectedAmount
    ) {
      console.error("Payment amount mismatch:", {
        expected: expectedAmount,
        received: transaction.amount,
      });

      return response(
        { error: "The payment amount does not match your order." },
        400
      );
    }

    // Confirm the customer's email.
    if (
      transaction.customer?.email?.toLowerCase() !==
      order.email?.toLowerCase()
    ) {
      return response(
        { error: "Payment customer details do not match." },
        400
      );
    }

    // A callback alone does not mean payment succeeded.
    if (transaction.status !== "success") {
      return response(
        {
          success: false,
          payment_status: transaction.status,
          error:
            "Payment has not been completed successfully. Please check your Paystack transaction.",
        },
        400
      );
    }

    // Only now mark the order as paid.
    const { data: updatedOrder, error: updateError } =
      await supabase
        .from("orders")
        .update({
          payment_status: "paid",
        })
        .eq("id", order.id)
        .eq("payment_status", "pending")
        .select("id, order_number, total")
        .maybeSingle();

    if (updateError) throw updateError;

    // Handle a concurrent verification that already updated the order.
    if (!updatedOrder) {
      const { data: latestOrder, error: latestError } =
        await supabase
          .from("orders")
          .select("id, order_number, total, payment_status")
          .eq("id", order.id)
          .single();

      if (latestError) throw latestError;

      if (latestOrder.payment_status !== "paid") {
        throw new Error("Could not confirm the order payment.");
      }

      return response({
        success: true,
        message: "Payment verified successfully.",
        order_id: latestOrder.id,
        order_number: latestOrder.order_number,
        total: latestOrder.total,
      });
    }

    return response({
      success: true,
      message: "Payment verified successfully!",
      order_id: updatedOrder.id,
      order_number: updatedOrder.order_number,
      total: updatedOrder.total,
    });
  } catch (error) {
    console.error("Verify payment error:", error);

    return response(
      {
        error:
          error instanceof Error
            ? error.message
            : "Payment verification failed.",
      },
      500
    );
  }
});
