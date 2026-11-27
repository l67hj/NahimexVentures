
import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { FaLock, FaArrowLeft, FaCheckCircle } from "react-icons/fa";
import { useQuote } from "../context/QuoteContext";
import { supabase } from "../lib/supabase";

const formatPrice = (price) =>
  `₦${Number(price || 0).toLocaleString("en-NG")}`;

const validationSchema = Yup.object({
  customer_name: Yup.string().required("Full name is required"),
  customer_email: Yup.string()
    .email("Enter a valid email")
    .required("Email is required"),
  customer_phone: Yup.string().required("Phone number is required"),
  company: Yup.string(),
  state: Yup.string().required("State is required"),
  city: Yup.string().required("City is required"),
  delivery_address: Yup.string().required("Delivery address is required"),
  customer_note: Yup.string(),
  payment_method: Yup.string()
    .oneOf(["paystack", "bank_transfer", "cod"])
    .required("Choose a payment method"),
  delivery_payment: Yup.string()
    .oneOf(["now", "on_arrival"])
    .required("Choose when to pay delivery fee"),
});

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

function Checkout() {
  const { quoteItems, clearQuote } = useQuote();
  const navigate = useNavigate();

  const [successOrder, setSuccessOrder] = useState(null);
  const [submitError, setSubmitError] = useState("");

  const subtotal = quoteItems.reduce(
    (total, item) =>
      total + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  // Delivery fee can be configured later.
  const deliveryFee = 0;

  const total = subtotal + deliveryFee;

  const initialValues = {
    customer_name: "",
    customer_email: "",
    customer_phone: "",
    company: "",
    state: "",
    city: "",
    delivery_address: "",
    customer_note: "",
    payment_method: "paystack",
    delivery_payment: "now",
  };


const handleCheckout = async (values, { setSubmitting }) => {
  setSubmitError("");

  try {
    if (quoteItems.length === 0) {
      throw new Error("Your cart is empty.");
    }

    const { data, error } = await supabase.functions.invoke(
      "create-order",
      {
        body: {
          ...values,
          items: quoteItems.map((item) => ({
            product_id: item.id || item.product_id,
            quantity: Number(item.quantity),
          })),
          delivery_fee: deliveryFee,
        },
      }
    );


if (error) {
  console.error("SUPABASE FUNCTION ERROR:", error);

  let errorMessage = error.message;

  if (error.context && typeof error.context.json === "function") {
    try {
      const details = await error.context.json();

      console.error("CREATE ORDER SERVER RESPONSE:", details);

      errorMessage =
        details.error || details.message || errorMessage;
    } catch (readError) {
      console.error("Could not read server response:", readError);
    }
  }

  throw new Error(errorMessage);
}


    // if (error) {
    //   let errorMessage = error.message;

    //   if (error.context && typeof error.context.json === "function") {
    //     try {
    //       const details = await error.context.json();
    //       errorMessage = details.error || details.message || errorMessage;
    //     } catch {
    //       console.log("Could not read server error details.");
    //     }
    //   }

    //   throw new Error(errorMessage);
    // }

    if (!data?.success) {
      throw new Error(data?.error || "Unable to place your order.");
    }

    if (values.payment_method === "paystack") {
      if (!data.authorization_url) {
        throw new Error("Payment link could not be generated.");
      }

      window.location.href = data.authorization_url;
      return;
    }

    setSuccessOrder(data);
    clearQuote();
  } catch (error) {
    console.error("Checkout error:", error);
    setSubmitError(
      error.message || "Something went wrong. Please try again."
    );
  } finally {
    setSubmitting(false);
  }
};


//   const handleCheckout = async (values, { setSubmitting }) => {
//     setSubmitError("");

//     try {
//       if (quoteItems.length === 0) {
//         throw new Error("Your cart is empty.");
//       }

//       // const { data, error } = await import("../lib/supabase").then(
//       //   async ({ supabase }) =>
//       //     await supabase.functions.invoke("create-order", {
//       //       body: {
//       //         ...values,
//       //         items: quoteItems.map((item) => ({
//       //           product_id: item.id || item.product_id,
//       //           quantity: Number(item.quantity),
//       //         })),
//       //         delivery_fee: deliveryFee,
//       //       },
//       //     })
//       // );
//        const { data, error } = await supabase.functions.invoke(
//   "create-order",
//   {
//     body: {
//       ...values,
//       items: quoteItems.map((item) => ({
//         product_id: item.id || item.product_id,
//         quantity: Number(item.quantity),
//       })),
//       delivery_fee: deliveryFee,
//     },
//   }
// );

//       if (error) throw error;
//       if (!data?.success) {
//         throw new Error(data?.error || "Unable to place your order.");
//       }

//       if (values.payment_method === "paystack") {
//         if (!data.authorization_url) {
//           throw new Error("Payment link could not be generated.");
//         }

//         window.location.href = data.authorization_url;
//         return;
//       }

//       setSuccessOrder(data);
//       clearQuote();
//     } 
//      catch (error) {
//   console.error("Checkout error:", error);

//   let errorMessage = error.message;

//   if (error.context && typeof error.context.json === "function") {
//     try {
//       const details = await error.context.json();
//       errorMessage = details.error || errorMessage;
//     } catch {
//       console.log("Could not read the server error details.");
//     }
//   }

//   setSubmitError(
//     errorMessage || "Something went wrong. Please try again."
//   );
// } finally {
//     // catch (error) {
//     //   console.error("Checkout error:", error);
//     //   setSubmitError(
//     //     error.message || "Something went wrong. Please try again."
//     //   );
//     // } finally {
//     //   setSubmitting(false);
//     // }
//   };

  if (successOrder) {
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-20">
        <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 text-center shadow-sm">
          <FaCheckCircle className="mx-auto mb-5 text-5xl text-green-500" />

          <h1 className="mb-3 text-2xl font-bold text-gray-900">
            Order Received!
          </h1>

          <p className="mb-5 text-gray-500">
            Thank you for shopping with Nahimex Ventures. Your order has been
            received successfully.
          </p>

          <p className="mb-2 text-sm text-gray-500">Order number</p>

          <p className="mb-5 text-xl font-bold text-blue-700">
            {successOrder.order_number}
          </p>

          <p className="mb-7 text-lg font-semibold">
            {formatPrice(successOrder.total)}
          </p>

          <button
            onClick={() => navigate("/products")}
            className="w-full rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (quoteItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-24 text-center">
        <h1 className="mb-3 text-2xl font-bold text-gray-900">
          Your cart is empty
        </h1>

        <p className="mb-6 text-gray-500">
          Add some products before proceeding to checkout.
        </p>

        <button
          onClick={() => navigate("/products")}
          className="rounded-xl bg-blue-700 px-7 py-3 font-semibold text-white hover:bg-blue-800"
        >
          Explore Products
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {/* Header */}
      <div className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <button
            onClick={() => navigate("/quote")}
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-700"
          >
            <FaArrowLeft />
            Back to Cart
          </button>

          {/* <h1 className="text-xl font-bold text-blue-800">
            NAHIMEX <span className="text-gray-800">VENTURES</span>
          </h1> */}

          <span className="flex items-center gap-2 text-xs font-medium text-green-600">
            <FaLock />
            Secure Checkout
          </span>
        </div>
      </div>

      {/* Page heading */}
      <div className="mx-auto max-w-7xl px-5 pt-12">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-700">
          Almost there!
        </p>

        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
          Complete Your Order
        </h2>

        <p className="mt-3 text-gray-500">
          Provide your delivery details and choose your preferred payment
          method.
        </p>
      </div>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleCheckout}
      >
        {({ isSubmitting, values, setFieldValue }) => (
          <Form className="mx-auto mt-10 grid max-w-7xl gap-8 px-5 lg:grid-cols-3">
            {/* Customer details */}
            <div className="space-y-7 lg:col-span-2">
              <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
                <h3 className="mb-6 text-xl font-bold text-gray-900">
                  01. Customer Information
                </h3>

                <div className="grid gap-5 md:grid-cols-2">
                  {[
                    ["customer_name", "Full Name", "Enter your full name"],
                    ["customer_email", "Email Address", "Enter your email"],
                    ["customer_phone", "Phone Number", "e.g. 08012345678"],
                    ["company", "Company (Optional)", "Company name"],
                  ].map(([name, label, placeholder]) => (
                    <div key={name}>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        {label}
                      </label>

                      <Field
                        name={name}
                        placeholder={placeholder}
                        className={inputClass}
                      />

                      <ErrorMessage
                        name={name}
                        component="p"
                        className="mt-1 text-xs text-red-500"
                      />
                    </div>
                  ))}
                </div>
              </section>

              {/* Delivery details */}
              <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
                <h3 className="mb-6 text-xl font-bold text-gray-900">
                  02. Delivery Information
                </h3>

                <div className="grid gap-5 md:grid-cols-2">
                  {[
                    ["state", "State", "Enter your state"],
                    ["city", "City / Town", "Enter your city"],
                  ].map(([name, label, placeholder]) => (
                    <div key={name}>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        {label}
                      </label>

                      <Field
                        name={name}
                        placeholder={placeholder}
                        className={inputClass}
                      />

                      <ErrorMessage
                        name={name}
                        component="p"
                        className="mt-1 text-xs text-red-500"
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-5">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Complete Delivery Address
                  </label>

                  <Field
                    as="textarea"
                    name="delivery_address"
                    rows="3"
                    placeholder="House number, street, area and landmark..."
                    className={inputClass}
                  />

                  <ErrorMessage
                    name="delivery_address"
                    component="p"
                    className="mt-1 text-xs text-red-500"
                  />
                </div>

                <div className="mt-5">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Additional Notes (Optional)
                  </label>

                  <Field
                    as="textarea"
                    name="customer_note"
                    rows="3"
                    placeholder="Any special delivery instructions?"
                    className={inputClass}
                  />
                </div>
              </section>

              {/* Payment methods */}
              <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
                <h3 className="mb-6 text-xl font-bold text-gray-900">
                  03. Payment Method
                </h3>

                <div className="space-y-4">
                  {[
                    {
                      value: "paystack",
                      title: "Pay Online",
                      description:
                        "Pay securely with your bank card or supported payment options through Paystack.",
                    },
                    {
                      value: "bank_transfer",
                      title: "Bank Transfer",
                      description:
                        "Place your order and receive instructions for making a bank transfer.",
                    },
                    {
                      value: "cod",
                      title: "Pay on Delivery",
                      description:
                        "Pay when your order arrives, subject to delivery availability.",
                    },
                  ].map((method) => (
                    <label
                      key={method.value}
                      className={`flex cursor-pointer gap-4 rounded-xl border p-4 transition ${
                        values.payment_method === method.value
                          ? "border-blue-600 bg-blue-50"
                          : "border-gray-200 hover:border-blue-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment_method"
                        checked={values.payment_method === method.value}
                        onChange={() =>
                          setFieldValue("payment_method", method.value)
                        }
                        className="mt-1 accent-blue-700"
                      />

                      <div>
                        <p className="font-semibold text-gray-900">
                          {method.title}
                        </p>

                        <p className="mt-1 text-sm leading-relaxed text-gray-500">
                          {method.description}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>

                {values.payment_method === "paystack" && (
                  <div className="mt-6 border-t border-gray-100 pt-5">
                    <p className="mb-3 text-sm font-semibold text-gray-800">
                      When would you like to pay the delivery fee?
                    </p>

                    <div className="space-y-3">
                      <label className="flex items-center gap-3 text-sm text-gray-600">
                        <input
                          type="radio"
                          name="delivery_payment"
                          checked={values.delivery_payment === "now"}
                          onChange={() =>
                            setFieldValue("delivery_payment", "now")
                          }
                          className="accent-blue-700"
                        />
                        Pay everything now
                      </label>

                      <label className="flex items-center gap-3 text-sm text-gray-600">
                        <input
                          type="radio"
                          name="delivery_payment"
                          checked={values.delivery_payment === "on_arrival"}
                          onChange={() =>
                            setFieldValue("delivery_payment", "on_arrival")
                          }
                          className="accent-blue-700"
                        />
                        Pay delivery fee on arrival
                      </label>
                    </div>
                  </div>
                )}
              </section>
            </div>

            {/* Order summary */}
            <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:sticky lg:top-6">
              <h3 className="mb-6 text-xl font-bold text-gray-900">
                Your Order
              </h3>

              <div className="max-h-80 space-y-5 overflow-y-auto">
                {quoteItems.map((item) => (
                  <div
                    key={item.id || item.product_id}
                    className="flex gap-4"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 rounded-xl bg-gray-100 object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-sm font-semibold text-gray-800">
                        {item.name}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Quantity: {item.quantity}
                      </p>

                      <p className="mt-1 text-sm font-bold text-blue-800">
                        {formatPrice(
                          Number(item.price || 0) *
                            Number(item.quantity || 1)
                        )}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="my-6 space-y-4 border-t border-gray-100 pt-5 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>

                <div className="flex justify-between text-gray-500">
                  <span>Delivery Fee</span>
                  <span>
                    {deliveryFee === 0 ? "To be confirmed" : formatPrice(deliveryFee)}
                  </span>
                </div>

                <div className="flex justify-between border-t border-gray-100 pt-4 text-lg font-bold text-gray-900">
                  <span>Estimated Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              {submitError && (
                <p className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-600">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-blue-700 px-5 py-4 font-bold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting
                  ? "Processing Order..."
                  : values.payment_method === "paystack"
                    ? "Continue to Payment"
                    : "Place My Order"}
              </button>

              <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-gray-400">
                <FaLock />
                Your information is handled securely.
              </p>
            </aside>
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default Checkout;
