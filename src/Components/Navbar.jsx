import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { TiShoppingCart } from "react-icons/ti";
import { TbMenuDeep } from "react-icons/tb";
import { FiX } from "react-icons/fi";
import { useQuote } from "../context/QuoteContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const navLinkStyles = ({ isActive }) =>
    `text-sm font-semibold transition-all duration-200 ${
      isActive
        ? "text-blue-700"
        : "text-gray-700 hover:text-blue-700"
    }`;

//     const cartCount = cart.reduce(
//   (total, item) => total + (item.quantity || 1),
//   0
// );

const { quoteItems } = useQuote();

  const cartCount = quoteItems.reduce(
    (total, item) => total + item.quantity,
    0
  );
  return (
    <>
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-[0_4px_12px_rgba(0,0,0,0.08)] px-0 md:px-8 lg:px-16 xl:px-32 py-0"
      // className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-[0_4px_12px_rgba(0,0,0,0.08)] px-32 py-0"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-5 md:py-4">
      {/* <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4"> */}

        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center"
        >
          <img
            src="/productImg/nhxlogo.png"
            alt="Nahimex Logo"
            className="h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={navLinkStyles}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <Link
  to="/quote"
  onClick={() => setMenuOpen(false)}
  className="relative flex items-center justify-center text-gray-800 transition hover:text-blue-700"
  aria-label={`My Quote, ${cartCount} items`}
>
  <TiShoppingCart size={28} />

  {cartCount > 0 && (
    <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-xs font-bold text-white">
      {cartCount}
    </span>
  )}
</Link>
          {/* <Link to="/quote" className="relative">
  <TiShoppingCart size={25} />

  {cartCount > 0 && (
    <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
      {cartCount}
    </span>
  )}
</Link> */}
          {/* <Link
            to="/quote"
            onClick={() => setMenuOpen(false)}
            className="relative flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition duration-300 hover:scale-105 hover:bg-blue-800"
          >
            <TiShoppingCart size={20} />
            <span className="hidden sm:inline">My Carts</span>
          </Link> */}

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="text-gray-800 transition hover:text-blue-700 md:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <FiX size={25} />
            ) : (
              <TbMenuDeep size={25} />
            )}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-gray-100 bg-white px-5 shadow-md md:hidden"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block border-b border-gray-100 py-3 font-medium transition ${
                    isActive
                      ? "text-blue-700"
                      : "text-gray-700 hover:text-blue-700"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <NavLink
              to="/quote"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block py-3 font-semibold transition ${
                  isActive
                    ? "text-blue-700"
                    : "text-gray-700 hover:text-blue-700"
                }`
              }
            >
              My Quote
            </NavLink>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
    </>
  );
}

export default Navbar;

