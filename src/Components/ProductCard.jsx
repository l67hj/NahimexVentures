import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useQuote } from "../context/QuoteContext";

function ProductCard({ product, index = 0 }) {
  const { addToQuote } = useQuote();
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    if (!isAdded) return;

    const timer = setTimeout(() => {
      setIsAdded(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [isAdded]);

  if (!product) return null;

  const handleAddToQuote = () => {
    addToQuote(product);
    setIsAdded(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: index * 0.12,
        ease: "easeOut",
      }}
      whileHover={{ y: -8 }}
      className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
    >
      <div className="overflow-hidden bg-gray-50">
        <motion.img
          src={product.image}
          alt={product.name}
          loading="lazy"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.4 }}
          className="h-52 w-full object-contain p-4"
        />
      </div>

      <div className="p-5">
        <p className="text-xs font-semibold uppercase text-blue-600">
          {product.category}
        </p>

        <h3 className="mt-2 text-lg font-bold text-gray-900">
          {product.name}
        </h3>

        {/* <p className="mt-2 text-sm text-gray-500">
          {product.description}
        </p> */}

        <p className="mt-4 font-bold text-gray-900">
          ₦{Number(product.price || 0).toLocaleString("en-NG")}
        </p>

        <div className="mt-4 flex items-center gap-2">
          <Link
            to={`/products/${product.id}`}
            className="flex-1 rounded-lg border border-blue-700 px-2 py-3 text-center text-sm font-semibold text-blue-700 transition duration-300 hover:bg-blue-700 hover:text-white"
          >
            View
          </Link>

          <button
            type="button"
            onClick={handleAddToQuote}
            className={`flex-1 rounded-lg px-2 py-3 text-sm font-semibold text-white transition-all duration-300 ${
              isAdded
                ? "bg-green-600"
                : "bg-blue-700 hover:bg-blue-800"
            }`}
          >
            {isAdded ? "Added ✓" : "Add to Cart"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default ProductCard;

