import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";

import {
  FaTrash,
  FaMinus,
  FaPlus,
  FaFileInvoice,
} from "react-icons/fa";

import { useQuote } from "../context/QuoteContext";
import { supabase } from "../lib/supabase";

function Quote() {
  const navigate = useNavigate();
  const {
    quoteItems,
    updateQuantity,
    removeFromQuote,
    clearQuote,
  } = useQuote();

  const [successMessage, setSuccessMessage] = useState("");
  const [submitError, setSubmitError] = useState("");

  const subtotal = quoteItems.reduce(
    (total, item) =>
      total + Number(item.price || 0) * item.quantity,
    0
  );

  const formatPrice = (price) =>
    `₦${Number(price || 0).toLocaleString("en-NG")}`;

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      address: "",
      message: "",
    },

    validationSchema: Yup.object({
      name: Yup.string()
        .trim()
        .min(2, "Name must contain at least 2 characters")
        .required("Full name is required"),

      email: Yup.string()
        .email("Enter a valid email address")
        .required("Email address is required"),

      phone: Yup.string()
        .matches(/^[0-9+\s()-]{7,20}$/, "Enter a valid phone number")
        .required("Phone number is required"),

      company: Yup.string(),

      address: Yup.string()
        .required("Delivery address is required"),

      message: Yup.string()
        .max(1000, "Message must be 1000 characters or less"),
    }),

    onSubmit: async (values, { resetForm }) => {
      setSuccessMessage("");
      setSubmitError("");

      if (quoteItems.length === 0) {
        setSubmitError("Please add products to your quotation first.");
        return;
      }

      try {
        // 1. Save the customer's quotation details
        const { data: quotation, error: quotationError } =
          await supabase
            .from("quotations")
            .insert([
              {
                customer_name: values.name.trim(),
                email: values.email.trim(),
                phone: values.phone.trim(),
                company: values.company.trim(),
                delivery_address: values.address.trim(),
                message: values.message.trim(),
                subtotal: subtotal,
              },
            ])
            .select("id")
            .single();

        if (quotationError) {
          throw quotationError;
        }

        // 2. Save the products selected by the customer
        const quotationItems = quoteItems.map((item) => ({
          quotation_id: quotation.id,
          product_id: item.id ?? null,
          product_name: item.name,
          category: item.category || "",
          image: item.image || "",
          unit_price: Number(item.price || 0),
          quantity: Number(item.quantity || 1),
        }));

        const { error: itemsError } = await supabase
          .from("quotation_items")
          .insert(quotationItems);

        if (itemsError) {
          throw itemsError;
        }

        // 3. Show success and clear the submitted form/cart
        setSuccessMessage(
          "Your cart request has been submitted successfully. Our team will contact you."
        );

        resetForm();
        clearQuote();

      } catch (error) {
        console.error("Quotation submission error:", error);

        setSubmitError(
          error.message ||
            "Something went wrong. Please try again."
        );
      }
    },
  });

  const FieldError = ({ name }) =>
    formik.touched[name] && formik.errors[name] ? (
      <p className="mt-1 text-sm text-red-600">
        {formik.errors[name]}
      </p>
    ) : null;

  return (
    <section className="min-h-screen bg-gray-50 px-5 py-14">
      <div className="mx-auto max-w-6xl">

        {/* PAGE HEADER */}
        <div className="mb-10">
          <p className="mb-2 font-semibold uppercase tracking-widest text-blue-700">
            Nahimex Ventures
          </p>

          <h1 className="text-3xl font-extrabold text-gray-900 md:text-4xl">
            Request a Quotation
          </h1>

          <p className="mt-3 text-gray-600">
            Select your products, provide your details and send
            your cart request to our team.
          </p>
        </div>

        {/* SUCCESS MESSAGE */}
        {successMessage && (
          <div className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4 text-green-700">
            {successMessage}
          </div>
        )}

        {/* ERROR MESSAGE */}
        {submitError && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
            {submitError}
          </div>
        )}

        <div className="grid items-start gap-8 lg:grid-cols-2">

          {/* SELECTED PRODUCTS */}
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold">
              Your Selected Products ({quoteItems.length})
            </h2>

            {quoteItems.length === 0 ? (
              <div className="py-12 text-center">
                <FaFileInvoice className="mx-auto mb-4 text-5xl text-gray-300" />

                <h3 className="mb-2 font-bold text-gray-800">
                  Your cart is empty
                </h3>

                <p className="mb-6 text-sm text-gray-500">
                  Browse our products and add the items you need.
                </p>

                <Link
                  to="/products"
                  className="inline-block rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
                >
                  Browse Products
                </Link>
              </div>
            ) : (
              <div className="space-y-5">
                {quoteItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 border-b border-gray-100 pb-5"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-24 w-24 rounded-lg bg-gray-100 object-contain p-2"
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-gray-900">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        {formatPrice(item.price)} each
                      </p>

                      <div className="mt-3 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                          className="rounded bg-gray-100 p-2 disabled:opacity-40"
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          <FaMinus size={10} />
                        </button>

                        <span className="font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="rounded bg-gray-100 p-2"
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          <FaPlus size={10} />
                        </button>

                        <button
                          type="button"
                          onClick={() => removeFromQuote(item.id)}
                          className="ml-auto text-red-500 hover:text-red-700"
                          aria-label={`Remove ${item.name}`}
                        >
                          <FaTrash />
                        </button>
                      </div>

                      <p className="mt-3 text-sm font-bold text-gray-800">
                        Item total:{" "}
                        {formatPrice(
                          Number(item.price || 0) * item.quantity
                        )}
                      </p>
                    </div>
                  </div>
                ))}

                <div className="border-t pt-5">
                  <div className="flex justify-between text-lg font-extrabold">
                    <span>Estimated Subtotal</span>

                    <span className="text-blue-700">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-gray-500">
                    Final prices, delivery and other charges will be
                    confirmed by Nahimex Ventures.
                  </p>

                  {/* <button
                    type="button"
                    onClick={clearQuote}
                    className="mt-5 text-sm font-semibold text-red-600 hover:text-red-800"
                  >
                    Clear All Products
                  </button> */}

                  <div className="mt-5 space-y-4">
  <button
    type="button"
    onClick={clearQuote}
    className="text-sm font-semibold text-red-600 hover:text-red-800"
  >
    Clear All Products
  </button>

  <button
    type="button"
    onClick={() => navigate("/checkout")}
    disabled={quoteItems.length === 0}
    className="w-full rounded-xl bg-blue-700 px-6 py-4 font-bold text-white transition duration-300 hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
  >
    Proceed to Checkout →
  </button>
</div>
                </div>
              </div>
            )}
          </div>

          {/* CUSTOMER FORM */}
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-2 text-xl font-bold">
              Customer Information
            </h2>

            <p className="mb-6 text-sm text-gray-500">
              Complete your details so our team can contact you.
            </p>

            <form
              onSubmit={formik.handleSubmit}
              className="space-y-5"
            >
              {/* FULL NAME */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Full Name *
                </label>

                <input
                  name="name"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Enter your full name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />

                <FieldError name="name" />
              </div>

              {/* EMAIL */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Email Address *
                </label>

                <input
                  type="email"
                  name="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Enter your email address"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />

                <FieldError name="email" />
              </div>

              {/* PHONE */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Phone Number *
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formik.values.phone}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Enter your phone number"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />

                <FieldError name="phone" />
              </div>

              {/* COMPANY */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Company Name (Optional)
                </label>

                <input
                  name="company"
                  value={formik.values.company}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Enter your company name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />
              </div>

              {/* ADDRESS */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Delivery Address *
                </label>

                <textarea
                  name="address"
                  rows="3"
                  value={formik.values.address}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Enter your delivery address"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />

                <FieldError name="address" />
              </div>

              {/* MESSAGE */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Additional Requirements
                </label>

                <textarea
                  name="message"
                  rows="4"
                  value={formik.values.message}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Tell us about your requirements..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />

                <FieldError name="message" />
              </div>

              {/* SUBMIT BUTTON */}
              <div className="pt-3">
                <button
                  type="submit"
                  disabled={
                    quoteItems.length === 0 || formik.isSubmitting
                  }
                  className="flex w-full items-center justify-center gap-3 rounded-lg bg-blue-700 px-6 py-4 font-bold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {formik.isSubmitting
                    ? "Submitting..."
                    : "Submit Cart Request"}
                </button>
              </div>

              <p className="text-center text-xs text-gray-500">
                Your quotation request will be saved securely so
                our team can review and contact you.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Quote;

