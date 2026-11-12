import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const formatPrice = (price) =>
  `₦${Number(price || 0).toLocaleString("en-NG")}`;

const formatDate = (date) =>
  date ? new Date(date).toLocaleString("en-NG") : "—";

function AdminQuotations() {
  const [quotations, setQuotations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedQuotation, setSelectedQuotation] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchQuotations = async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("quotations")
      .select(`
        *,
        quotation_items (*)
      `)
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setQuotations(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchQuotations();
  }, []);

  const updateStatus = async (id, status) => {
    setUpdatingId(id);
    setError("");

    const { error } = await supabase
      .from("quotations")
      .update({ status })
      .eq("id", id);

    if (error) {
      setError(error.message);
    } else {
      setQuotations((previous) =>
        previous.map((quotation) =>
          quotation.id === id
            ? { ...quotation, status }
            : quotation
        )
      );

      setSelectedQuotation((previous) =>
        previous?.id === id
          ? { ...previous, status }
          : previous
      );
    }

    setUpdatingId(null);
  };

  const statusStyle = (status) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      case "completed":
        return "bg-blue-100 text-blue-700";
      case "reviewed":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Customer Quotations
            </h1>

            <p className="mt-2 text-gray-500">
              Review customer quotation requests and manage their status.
            </p>
          </div>

          <button
            onClick={fetchQuotations}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 font-medium hover:bg-gray-100"
          >
            Refresh
          </button>
        </div>

        {error && (
          <p className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {loading ? (
          <p className="py-12 text-center text-gray-500">
            Loading quotations...
          </p>
        ) : quotations.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <h2 className="text-lg font-semibold text-gray-800">
              No quotations yet
            </h2>

            <p className="mt-2 text-gray-500">
              Customer quotation requests will appear here after submission.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
            <table className="w-full min-w-225 text-left">
              <thead>
                <tr className="border-b bg-gray-50 text-sm text-gray-600">
                  <th className="p-4">Customer</th>
                  <th className="p-4">Contact</th>
                  <th className="p-4">Company</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Details</th>
                </tr>
              </thead>

              <tbody>
                {quotations.map((quotation) => (
                  <tr key={quotation.id} className="border-b">
                    <td className="p-4 font-semibold text-gray-800">
                      {quotation.customer_name}
                    </td>

                    <td className="p-4 text-sm text-gray-600">
                      <p>{quotation.email}</p>
                      <p>{quotation.phone}</p>
                    </td>

                    <td className="p-4 text-gray-600">
                      {quotation.company || "—"}
                    </td>

                    <td className="p-4 font-semibold">
                      {formatPrice(quotation.subtotal)}
                    </td>

                    <td className="p-4 text-sm text-gray-600">
                      {formatDate(quotation.created_at)}
                    </td>

                    <td className="p-4">
                      <select
                        value={quotation.status || "pending"}
                        disabled={updatingId === quotation.id}
                        onChange={(e) =>
                          updateStatus(quotation.id, e.target.value)
                        }
                        className={`rounded-lg px-3 py-2 text-sm font-semibold outline-none ${statusStyle(quotation.status)}`}
                      >
                        <option value="pending">Pending</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                        <option value="completed">Completed</option>
                      </select>
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() => setSelectedQuotation(quotation)}
                        className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {selectedQuotation && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
              <div className="mb-6 flex items-center justify-between gap-4">
                <h2 className="text-xl font-bold text-gray-900">
                  Quotation Details
                </h2>

                <button
                  onClick={() => setSelectedQuotation(null)}
                  className="text-2xl text-gray-500 hover:text-gray-900"
                  aria-label="Close quotation details"
                >
                  &times;
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-gray-500">Customer</p>
                  <p className="font-semibold">
                    {selectedQuotation.customer_name}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-semibold break-all">
                    {selectedQuotation.email}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="font-semibold">
                    {selectedQuotation.phone}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Company</p>
                  <p className="font-semibold">
                    {selectedQuotation.company || "—"}
                  </p>
                </div>

                <div className="sm:col-span-2">
                  <p className="text-sm text-gray-500">Delivery Address</p>
                  <p className="font-semibold">
                    {selectedQuotation.delivery_address || "—"}
                  </p>
                </div>

                <div className="sm:col-span-2">
                  <p className="text-sm text-gray-500">Customer Message</p>
                  <p className="whitespace-pre-wrap">
                    {selectedQuotation.message || "No message provided."}
                  </p>
                </div>
              </div>

              <div className="my-6 border-t" />

              <h3 className="mb-4 font-bold text-gray-800">
                Requested Products
              </h3>

              {selectedQuotation.quotation_items?.length ? (
                <div className="space-y-3">
                  {selectedQuotation.quotation_items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 rounded-lg bg-gray-50 p-3"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.product_name}
                            className="h-12 w-12 rounded-lg object-cover"
                          />
                        )}

                        <div className="min-w-0">
                          <p className="font-semibold text-gray-800">
                            {item.product_name}
                          </p>

                          <p className="text-sm text-gray-500">
                            Quantity: {item.quantity}
                          </p>
                        </div>
                      </div>

                      <p className="shrink-0 font-semibold">
                        {formatPrice(
                          Number(item.unit_price) * Number(item.quantity)
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">
                  No product items were found for this quotation.
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-5">
                <div>
                  <p className="text-sm text-gray-500">
                    Quotation Subtotal
                  </p>

                  <p className="text-xl font-bold text-blue-700">
                    {formatPrice(selectedQuotation.subtotal)}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedQuotation(null)}
                  className="rounded-lg bg-gray-900 px-5 py-3 font-semibold text-white hover:bg-black"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default AdminQuotations;
