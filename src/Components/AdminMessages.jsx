import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const formatDate = (date) =>
  date ? new Date(date).toLocaleString("en-NG") : "—";

function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedMessage, setSelectedMessage] = useState(null);

  const fetchMessages = async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setMessages(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const updateMessageStatus = async (id, status) => {
    setError("");

    const { error } = await supabase
      .from("messages")
      .update({ status })
      .eq("id", id);

    if (error) {
      setError(error.message);
      return;
    }

    setMessages((previous) =>
      previous.map((message) =>
        message.id === id
          ? { ...message, status }
          : message
      )
    );

    setSelectedMessage((previous) =>
      previous?.id === id
        ? { ...previous, status }
        : previous
    );
  };

  const unreadCount = messages.filter(
    (message) => message.status === "unread"
  ).length;

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Customer Messages
            </h1>

            <p className="mt-2 text-gray-500">
              Read and manage messages sent through your website.
            </p>
          </div>

          <button
            onClick={fetchMessages}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 font-medium hover:bg-gray-100"
          >
            Refresh
          </button>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Messages</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {messages.length}
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Unread Messages</p>
            <p className="mt-2 text-3xl font-bold text-blue-700">
              {unreadCount}
            </p>
          </div>
        </div>

        {error && (
          <p className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {loading ? (
          <p className="py-12 text-center text-gray-500">
            Loading messages...
          </p>
        ) : messages.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <h2 className="text-lg font-semibold text-gray-800">
              No messages yet
            </h2>

            <p className="mt-2 text-gray-500">
              Messages submitted through your contact form will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
            <table className="w-full min-w-187.5 text-left">
              <thead>
                <tr className="border-b bg-gray-50 text-sm text-gray-600">
                  <th className="p-4">Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Subject</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {messages.map((message) => (
                  <tr
                    key={message.id}
                    className={`border-b ${
                      message.status === "unread" ? "bg-blue-50/40" : ""
                    }`}
                  >
                    <td className="p-4 font-semibold text-gray-800">
                      {message.name}
                    </td>

                    <td className="p-4 text-gray-600">
                      {message.email}
                    </td>

                    <td className="p-4 text-gray-600">
                      {message.subject || "No subject"}
                    </td>

                    <td className="p-4 text-sm text-gray-500">
                      {formatDate(message.created_at)}
                    </td>

                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          message.status === "unread"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {message.status || "unread"}
                      </span>
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() => setSelectedMessage(message)}
                        className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                      >
                        Read Message
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {selectedMessage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
            <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
              <div className="mb-6 flex items-center justify-between gap-4">
                <h2 className="text-xl font-bold text-gray-900">
                  Message Details
                </h2>

                <button
                  onClick={() => setSelectedMessage(null)}
                  className="text-2xl text-gray-500 hover:text-gray-900"
                  aria-label="Close message"
                >
                  &times;
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">Name</p>
                  <p className="font-semibold">{selectedMessage.name}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <a
                    href={`mailto:${selectedMessage.email}`}
                    className="font-semibold text-blue-700 hover:underline"
                  >
                    {selectedMessage.email}
                  </a>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Subject</p>
                  <p className="font-semibold">
                    {selectedMessage.subject || "No subject"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Date</p>
                  <p>{formatDate(selectedMessage.created_at)}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Message</p>
                  <p className="whitespace-pre-wrap rounded-lg bg-gray-50 p-4 leading-7 text-gray-700">
                    {selectedMessage.message}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() =>
                    updateMessageStatus(
                      selectedMessage.id,
                      selectedMessage.status === "unread"
                        ? "read"
                        : "unread"
                    )
                  }
                  className="rounded-lg border border-gray-300 px-4 py-3 font-semibold text-gray-700 hover:bg-gray-100"
                >
                  Mark as{" "}
                  {selectedMessage.status === "unread"
                    ? "Read"
                    : "Unread"}
                </button>

                <button
                  onClick={() => setSelectedMessage(null)}
                  className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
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

export default AdminMessages;
