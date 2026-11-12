import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCheckCircle,
} from "react-icons/fa";
import { supabase } from "../lib/supabase";

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const contactSchema = Yup.object({
    name: Yup.string()
      .min(3, "Name must contain at least 3 characters")
      .required("Your name is required"),

    email: Yup.string()
      .email("Enter a valid email address")
      .required("Email is required"),

    subject: Yup.string().required("Please enter a subject"),

    message: Yup.string()
      .min(10, "Message must contain at least 10 characters")
      .required("Message is required"),
  });

  const handleContactSubmit = async (values, { resetForm }) => {
    setSubmitted(false);
    setSubmitError("");

    // Save the message in Supabase
    const { data, error } = await supabase
      .from("messages")
      .insert([
        {
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        },
      ])
      .select()
      .single();

    if (error) {
      setSubmitError(error.message);
      return;
    }

    // Notification function will be connected in the next step.
    // The message is already safely saved in Supabase.

    setSubmitted(true);
    resetForm();
  };

  return (
    <section className="mx-auto min-h-screen max-w-7xl px-5 py-16">
      <div className="mb-12 text-center">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-700">
          Get in touch
        </p>

        <h1 className="text-4xl font-extrabold text-gray-900">
          Contact Us
        </h1>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-500">
          Have a question or need assistance? Send us a message.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Contact Information */}
        <div className="rounded-2xl bg-gray-950 p-8 text-white sm:p-10">
          <h2 className="mb-6 text-2xl font-bold">Let's Talk</h2>

          <p className="mb-10 leading-8 text-gray-400">
            Our team is ready to help with product enquiries, bulk orders,
            and quotation requests.
          </p>

          <div className="space-y-7">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-blue-700 p-3">
                <FaPhone />
              </div>
              <div>
                <p className="text-sm text-gray-400">Phone</p>
                <p className="font-semibold">+234 902 351 8875</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-blue-700 p-3">
                <FaEnvelope />
              </div>
              <div>
                <p className="text-sm text-gray-400">Email</p>
                <p className="font-semibold">
                  nahimexventures@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-blue-700 p-3">
                <FaMapMarkerAlt />
              </div>
              <div>
                <p className="text-sm text-gray-400">Location</p>
                <p className="font-semibold">Nigeria</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-2xl border border-gray-200 p-6 sm:p-10">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">
            Send a Message
          </h2>

          {submitted && (
            <div className="mb-5 flex items-center gap-2 rounded-lg bg-green-50 p-4 text-sm text-green-700">
              <FaCheckCircle />
              Your message has been submitted successfully!
            </div>
          )}

          {submitError && (
            <div className="mb-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">
              {submitError}
            </div>
          )}

          <Formik
            initialValues={{
              name: "",
              email: "",
              subject: "",
              message: "",
            }}
            validationSchema={contactSchema}
            onSubmit={handleContactSubmit}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-5">
                {[
                  {
                    name: "name",
                    label: "Full Name",
                    placeholder: "Enter your name",
                    type: "text",
                  },
                  {
                    name: "email",
                    label: "Email Address",
                    placeholder: "Enter your email",
                    type: "email",
                  },
                  {
                    name: "subject",
                    label: "Subject",
                    placeholder: "What is your enquiry about?",
                    type: "text",
                  },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      {field.label}
                    </label>

                    <Field
                      name={field.name}
                      type={field.type}
                      placeholder={field.placeholder}
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                    />

                    <ErrorMessage
                      name={field.name}
                      component="p"
                      className="mt-1 text-sm text-red-600"
                    />
                  </div>
                ))}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Message
                  </label>

                  <Field
                    as="textarea"
                    name="message"
                    rows="5"
                    placeholder="Write your message here..."
                    className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                  />

                  <ErrorMessage
                    name="message"
                    component="p"
                    className="mt-1 text-sm text-red-600"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-lg bg-blue-700 px-6 py-4 font-bold text-white transition hover:bg-blue-800 disabled:opacity-60"
                >
                  {isSubmitting ? "Submitting..." : "Send Message"}
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </section>
  );
}

export default Contact;

