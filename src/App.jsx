import "./App.css";

import { Link, Route, Routes } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import Products from "./Components/Products";
import ProductDetails from "./Components/ProductDetails";
import Cart from "./Components/Quote";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";

import { QuoteProvider } from "./context/QuoteContext";
import { AuthProvider } from "./context/AuthContext";

import ProtectedRoute from "./Components/ProtectedRoute";
import AdminLogin from "./Components/AdminLogin";
import AdminDashboard from "./Components/AdminDashboard";
import AdminResetPassword from "./Components/AdminResetPassword";

import AdminProducts from "./Components/AdminProducts";
import AdminQuotations from "./Components/AdminQuotations";
import AdminMessages from "./Components/AdminMessages";
import Checkout from "./Components/Checkout";
import PaymentVerification from "./Components/PaymentVerification";

function App() {
  return (
    <AuthProvider>
      <QuoteProvider>
        <Navbar />

        <main>
          <Routes>
            {/* Customer website routes */}
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/quote" element={<Cart />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/payment/verify" element={<PaymentVerification />}/>

            {/* Admin login */}
            <Route
              path="/admin/login"
              element={<AdminLogin />}
            />

            <Route
              path="/admin/reset-password"
              element={<AdminResetPassword />}
             />

           {/* Protected admin routes */}
<Route element={<ProtectedRoute />}>
  <Route
    path="/admin/dashboard"
    element={<AdminDashboard />}
  />

  <Route
    path="/admin/products"
    element={<AdminProducts />}
  />

  <Route
    path="/admin/quotations"
    element={<AdminQuotations />}
  />

  <Route
    path="/admin/messages"
    element={<AdminMessages />}
  />
</Route>

            {/* Protected admin routes
            <Route element={<ProtectedRoute />}>
              <Route
                path="/admin/dashboard"
                element={<AdminDashboard />}
              />
            </Route> */}

            {/* 404 page */}
            <Route
              path="*"
              element={
                <div className="px-5 py-24 text-center">
                  <h1 className="mb-4 text-4xl font-extrabold">
                    404
                  </h1>

                  <p className="mb-6 text-gray-500">
                    Page not found.
                  </p>

                  <Link
                    to="/"
                    className="font-bold text-blue-700"
                  >
                    Return Home
                  </Link>
                </div>
              }
            />
          </Routes>
        </main>

        <Footer />
      </QuoteProvider>
    </AuthProvider>
  );
}

export default App;


