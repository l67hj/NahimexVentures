
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaSpinner,
  FaArrowLeft,
  FaLock,
} from "react-icons/fa";

import { supabase } from "../lib/supabase";
import { useQuote } from "../context/QuoteContext";
import React, { useEffect, useRef, useState } from "react";

const formatPrice = (price) =>
  `₦${Number(price || 0).toLocaleString("en-NG")}`;

function PaymentVerification() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const { clearQuote } = useQuote();
  const clearQuoteRef = useRef(clearQuote);

useEffect(() => {
  clearQuoteRef.current = clearQuote;
}, [clearQuote]);

  const reference =
    searchParams.get("reference") ||
    searchParams.get("trxref");

  const [status, setStatus] = useState("verifying");
  const [order, setOrder] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;

    const verifyPayment = async () => {
      if (!reference) {
        setStatus("error");
        setErrorMessage(
          "No payment reference was found. We cannot verify this transaction."
        );
        return;
      }

      setStatus("verifying");
      setErrorMessage("");

      try {
        const { data, error } =
          await supabase.functions.invoke("verify-payment", {
            body: { reference },
          });

        if (error) {
          let message = error.message;

          if (
            error.context &&
            typeof error.context.json === "function"
          ) {
            try {
              const details = await error.context.json();
              message =
                details.error ||
                details.message ||
                message;
            } catch {
              // Keep the original error message.
            }
          }

          throw new Error(message);
        }

        if (!data?.success) {
          throw new Error(
            data?.error || "Payment could not be verified."
          );
        }
        setOrder(data.order);
        setStatus("success");
        clearQuoteRef.current();

        if (active) {
          setOrder(data);
          setStatus("success");

          // Clear the cart only after verified payment.
          clearQuote();
        }
      } catch (error) {
        console.error("Payment verification:", error);

        if (active) {
          setErrorMessage(
            error.message ||
              "Unable to verify your payment."
          );
          setStatus("error");
        }
      }
    };

    verifyPayment();

    return () => {
      active = false;
    };
  }, [reference, retryCount, clearQuote]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-16">
      <div className="w-full max-w-xl rounded-3xl border border-gray-100 bg-white p-7 text-center shadow-sm md:p-10">

        {/* Verifying */}
        {status === "verifying" && (
          <>
            <FaSpinner className="mx-auto mb-6 animate-spin text-5xl text-blue-700" />

            <h1 className="mb-3 text-2xl font-bold text-gray-900">
              Verifying Your Payment
            </h1>

            <p className="text-gray-500">
              Please wait while we confirm your transaction
              with Paystack. Do not close this page.
            </p>

            <div className="mt-7 rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
              <FaLock className="mr-2 inline" />
              Secure payment verification
            </div>
          </>
        )}

        {/* Successful payment */}
        {status === "success" && (
          <>
            <FaCheckCircle className="mx-auto mb-6 text-6xl text-green-500" />

            <h1 className="mb-3 text-2xl font-bold text-gray-900">
              Payment Successful!
            </h1>

            <p className="mb-7 leading-relaxed text-gray-500">
              Thank you for shopping with NAHIMEX VENTURES.
              Your payment has been verified and your order
              has been received.
            </p>

            <div className="mb-7 space-y-3 rounded-2xl bg-gray-50 p-5 text-left">
              <div className="flex justify-between gap-4">
                <span className="text-sm text-gray-500">
                  Order Number
                </span>

                <span className="text-sm font-bold text-gray-900">
                  {order?.order_number}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-sm text-gray-500">
                  Payment Status
                </span>

                <span className="text-sm font-bold text-green-600">
                  Paid
                </span>
              </div>

              <div className="flex justify-between gap-4 border-t border-gray-200 pt-3">
                <span className="font-semibold text-gray-700">
                  Order Total
                </span>

                <span className="text-lg font-bold text-blue-800">
                  {formatPrice(order?.total)}
                </span>
              </div>
            </div>

            <button
              onClick={() => navigate("/products")}
              className="w-full rounded-xl bg-blue-700 px-6 py-4 font-bold text-white transition hover:bg-blue-800"
            >
              Continue Shopping
            </button>
          </>
        )}

        {/* Failed or unverified payment */}
        {status === "error" && (
          <>
            <FaTimesCircle className="mx-auto mb-6 text-6xl text-red-500" />

            <h1 className="mb-3 text-2xl font-bold text-gray-900">
              Payment Not Confirmed
            </h1>

            <p className="mb-6 leading-relaxed text-gray-500">
              {errorMessage}
            </p>

            {reference && (
              <div className="mb-6 rounded-xl bg-gray-50 p-4 text-left">
                <p className="text-xs text-gray-500">
                  Payment Reference
                </p>

                <p className="mt-1 break-all text-sm font-semibold text-gray-800">
                  {reference}
                </p>
              </div>
            )}

            <button
              onClick={() => setRetryCount((count) => count + 1)}
              className="mb-3 w-full rounded-xl bg-blue-700 px-6 py-4 font-bold text-white transition hover:bg-blue-800"
            >
              Try Verification Again
            </button>

            <button
              onClick={() => navigate("/products")}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-4 font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              <FaArrowLeft />
              Back to Products
            </button>

            <p className="mt-5 text-xs leading-relaxed text-gray-400">
              If your account was debited, please contact
              NAHIMEX VENTURES with your payment reference
              before attempting another payment.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default PaymentVerification;
