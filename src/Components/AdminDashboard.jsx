import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaBoxOpen,
  FaClipboardList,
  FaEnvelope,
  FaSignOutAlt,
  FaTachometerAlt,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/admin/login", { replace: true });
    } catch (error) {
      alert(error.message || "Unable to log out.");
    }
  };

  const dashboardItems = [
    {
      title: "Manage Products",
      description: "Add, edit and remove products.",
      icon: <FaBoxOpen />,
      link: "/admin/products",
    },
    {
      title: "Quotation Requests",
      description: "View customer quotation requests.",
      icon: <FaClipboardList />,
      link: "/admin/quotations",
    },
    {
      title: "Customer Messages",
      description: "Manage customer enquiries.",
      icon: <FaEnvelope />,
      link: "/admin/messages",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="flex flex-wrap items-center justify-between gap-4 bg-white px-5 py-5 shadow-sm md:px-10">
        <div>
          <h1 className="text-xl font-extrabold text-blue-800">
            NAHIMEX VENTURES
          </h1>
          <p className="text-xs text-gray-500">
            Administration Panel
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 font-semibold text-red-600 hover:bg-red-100"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10 md:px-10">
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-2 text-blue-700">
            <FaTachometerAlt />
            <span className="text-sm font-semibold uppercase tracking-wider">
              Admin Dashboard
            </span>
          </div>

          <h2 className="text-3xl font-extrabold text-gray-900">
            Welcome back!
          </h2>

          <p className="mt-2 break-all text-gray-500">
            Signed in as {user?.email}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dashboardItems.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-xl text-blue-700">
                {item.icon}
              </div>

              <h3 className="text-lg font-bold text-gray-900">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                {item.description}
              </p>

              <Link
                to={item.link}
                className="mt-5 inline-block font-semibold text-blue-700 hover:text-blue-900"
              >
                Open section →
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-xl bg-blue-800 p-7 text-white">
          <h3 className="text-xl font-bold">
            Manage Your Business
          </h3>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">
            Manage your product catalogue and keep track of
            customer enquiries and quotation requests.
          </p>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
