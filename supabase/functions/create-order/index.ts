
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

type CartItem = {
  product_id: number | string;
  quantity: number;
};
type Product = {
  id: number | string;
  name: string;
  price: number | string;
  image: string | null;
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return response({ error: "Method not allowed" }, 405);
  }

  let supabase: ReturnType<typeof createClient> | null = null;
  let createdOrderId: number | null = null;

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!supabaseUrl || !serviceRoleKey) {
      throw new Error("Supabase environment variables are missing.");
    }

    supabase = createClient(supabaseUrl, serviceRoleKey);

    const body = await req.json();

    const {
      customer_name,
      customer_email,
      customer_phone,
      company,
      state,
      city,
      delivery_address,
      customer_note,
      payment_method,
      delivery_fee = 0,
      delivery_payment = "now",
      items,
    } = body;

    // Validate customer information
    if (
      !customer_name?.trim() ||
      !customer_email?.trim() ||
      !customer_phone?.trim() ||
      !state?.trim() ||
      !city?.trim() ||
      !delivery_address?.trim()
    ) {
      return response(
        { error: "Please complete all required customer details." },
        400
      );
    }

    if (!Array.isArray(items) || items.length === 0) {
      return response({ error: "Your cart is empty." }, 400);
    }

    if (!["paystack", "bank_transfer", "cod"].includes(payment_method)) {
      return response({ error: "Invalid payment method." }, 400);
    }

    if (!["now", "on_arrival"].includes(delivery_payment)) {
      return response(
        { error: "Invalid delivery payment option." },
        400
      );
    }

    const fee = Number(delivery_fee);

    if (!Number.isFinite(fee) || fee < 0) {
      return response({ error: "Invalid delivery fee." }, 400);
    }

    const cartItems = items as CartItem[];

    if (
      cartItems.some(
        (item) =>
          !Number.isSafeInteger(Number(item.product_id)) ||
          Number(item.product_id) < 1 ||
          !Number.isInteger(Number(item.quantity)) ||
          Number(item.quantity) < 1 ||
          Number(item.quantity) > 1000
      )
    ) {
      return response({ error: "Invalid cart items." }, 400);
    }

    const productIds = cartItems.map((item) => Number(item.product_id));

    // Get real product information and prices from Supabase
const { data: products, error: productError } = await supabase
  .from("products")
  .select("id, name, price, image")
  .in("id", productIds);

if (productError) throw productError;

const uniqueProductIds = new Set(productIds);

if (!products || products.length !== uniqueProductIds.size) {
  return response(
    { error: "One or more products could not be found." },
    400
  );
}

// Prepare order items using database prices
const orderItems = cartItems.map((item) => {
  const product = products.find(
    (p: Product) => Number(p.id) === Number(item.product_id)
  );

  if (!product || !Number.isFinite(Number(product.price))) {
    throw new Error("Invalid product or product price.");
  }

  const unitPrice = Number(product.price);
  const quantity = Number(item.quantity);

  return {
    product_id: product.id,
    product_name: product.name,
    image: product.image,
    unit_price: unitPrice,
    quantity,
    item_total: unitPrice * quantity,
  };
});

const subtotal = orderItems.reduce(
  (sum, item) => sum + item.item_total,
  0
);

const total = subtotal + fee;

//     // Get real product information and prices from Supabase
//     const { data: products, error: productError } = await supabase
//       .from("products")
//       .select("id, name, price, image")
//       .in("id", productIds);

//     if (productError) throw productError;

//     const uniqueProductIds = new Set(productIds);

//     if (!products || products.length !== uniqueProductIds.size) {
//       return response(
//         { error: "One or more products could not be found." },
//         400
//       );
//     }
//     // Prepare order items using database prices
// const orderItems = cartItems.map((item) => {
//   const product = products?.find(
//     (p: Product) => Number(p.id) === Number(item.product_id)
//   );

//   if (
//     !product ||
//     !Number.isFinite(Number(product.price)) ||
//     Number(product.price) < 0
//   ) {
//     throw new Error("Invalid product or product price.");
//   }

//   const unitPrice = Number(product.price);
//   const quantity = Number(item.quantity);

//   return {
//     product_id: product.id,
//     product_name: product.name,
//     image: product.image,
//     unit_price: unitPrice,
//     quantity,
//     item_total: unitPrice * quantity,
//   };
// });

//     // Prepare order items using database prices
//     const orderItems = cartItems.map((item) => {
//       const products: Product[] = [];
//       const product = products.find(
//         (p) => Number(p.id) === Number(item.product_id)
//       );
//       type Product = {
//   id: string;
//   name: string;
//   price: number;
//   quantity: number;
// };

//       if (
//         !product ||
//         !Number.isFinite(Number(product.price)) ||
//         Number(product.price) < 0
//       ) {
//         throw new Error("Invalid product or product price.");
//       }

//       const unitPrice = Number(product.price);
//       const quantity = Number(item.quantity);

//       return {
//         product_id: product.id,
//         product_name: product.name,
//         image: product.image,
//         unit_price: unitPrice,
//         quantity,
//         item_total: unitPrice * quantity,
//       };
//     });

    // const subtotal = orderItems.reduce(
    //   (sum, item) => sum + item.item_total,
    //   0
    // );

    // const total = subtotal + fee;

    // Generate a unique order number
    const orderNumber =
      `NHX-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;

    // Save the order using your actual database column names
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        order_number: orderNumber,
        customer_name: customer_name.trim(),
        email: customer_email.trim(),
        phone: customer_phone.trim(),
        company: company?.trim() || null,
        state: state.trim(),
        city: city.trim(),
        delivery_address: delivery_address.trim(),
        customer_note: customer_note?.trim() || null,
        subtotal,
        delivery_fee: fee,
        total,
        payment_method,
        payment_status: "pending",
        order_status: "pending",
        delivery_payment,
      })
      .select("id, order_number")
      .single();

    if (orderError) throw orderError;

    createdOrderId = order.id;

    // Save the products belonging to this order
    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(
        orderItems.map((item) => ({
          ...item,
          order_id: order.id,
        }))
      );

    if (itemsError) {
      // Remove the incomplete order if its items could not be saved
      await supabase
        .from("orders")
        .delete()
        .eq("id", order.id);

      createdOrderId = null;
      throw itemsError;
    }

    // Initialize Paystack for online payments
    if (payment_method === "paystack") {
      const paystackKey = Deno.env.get("PAYSTACK_SECRET_KEY");

      if (!paystackKey) {
        throw new Error("Paystack secret key is not configured.");
      }

      const amountToCharge =
        delivery_payment === "now" ? total : subtotal;

      const paystackResponse = await fetch(
        "https://api.paystack.co/transaction/initialize",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${paystackKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: customer_email.trim(),
            amount: Math.round(amountToCharge * 100),
            currency: "NGN",
            reference: orderNumber,
            callback_url:
             Deno.env.get("PAYSTACK_CALLBACK_URL") || undefined,
              
            metadata: {
              order_id: order.id,
              order_number: orderNumber,
            },
          }),
        }
      );

      const paystackData = await paystackResponse.json();

      if (!paystackResponse.ok || !paystackData.status) {
        throw new Error(
          paystackData.message || "Could not initialize Paystack payment."
        );
      }

      const { error: updateError } = await supabase
        .from("orders")
        .update({
          paystack_reference: paystackData.data.reference,
        })
        .eq("id", order.id);

      if (updateError) throw updateError;

      return response({
        success: true,
        message: "Order created. Proceed to payment.",
        order_id: order.id,
        order_number: orderNumber,
        authorization_url: paystackData.data.authorization_url,
        reference: paystackData.data.reference,
      });
    }

    // Bank transfer and cash-on-delivery orders
    return response({
      success: true,
      message:
        payment_method === "bank_transfer"
          ? "Order created. Please complete your bank transfer."
          : "Order placed successfully. Payment will be made on delivery.",
      order_id: order.id,
      order_number: orderNumber,
      total,
    });
  } catch (error) {
    console.error("Create order error:", error);

    return response(
      {
        error:
          error instanceof Error
            ? error.message
            : "Something went wrong.",
      },
      500
    );
  }
});
