import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaBoxOpen,
  FaShoppingCart,
  FaCheck,
} from "react-icons/fa";
import { FaLongArrowAltLeft } from "react-icons/fa";
import { supabase } from "../lib/supabase";
import { useQuote } from "../context/QuoteContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToQuote, quoteItems } = useQuote();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isAdded, setIsAdded] = useState(false);

  // FETCH PRODUCT FROM SUPABASE
  useEffect(() => {
    let isMounted = true;

    const fetchProduct = async () => {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .single();

      if (!isMounted) return;

      if (error) {
        console.error("Error fetching product:", error.message);
        setError("Unable to load this product.");
        setProduct(null);
      } else {
        setProduct(data);
      }

      setLoading(false);
    };

    fetchProduct();

    return () => {
      isMounted = false;
    };
  }, [id]);

  // RESET ADDED MESSAGE
  useEffect(() => {
    if (!isAdded) return;

    const timer = setTimeout(() => {
      setIsAdded(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [isAdded]);

  const handleAddToQuote = () => {
    if (!product) return;

    addToQuote(product);
    setIsAdded(true);
  };

  const alreadyAdded = quoteItems.some(
    (item) => String(item.id) === String(product?.id)
  );

  if (loading) {
    return (
      <section className="px-5 py-24 text-center">
        <p className="text-lg font-semibold text-gray-600">
          Loading product...
        </p>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="px-5 py-24 text-center">
        <h2 className="mb-4 text-2xl font-bold">
          {error || "Product not found"}
        </h2>

        <Link
          to="/products"
          className="font-semibold text-blue-700"
        >
          Return to Products
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2">

      {/* PRODUCT IMAGE */}
      <div className="flex min-h-80 items-center justify-center rounded-2xl bg-gray-100 p-8">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="max-h-96 w-full object-contain"
          />
        ) : (
          <FaBoxOpen size={100} className="text-gray-400" />
        )}
      </div>

      {/* PRODUCT INFORMATION */}
      <div >
        <Link
          to="/products"
          className="mb-6 inline-block text-sm text-blue-700"
        >
         <span className="inline-flex"><FaLongArrowAltLeft /> </span>  Back to Products
        </Link>

        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-700">
          {product.category || "General"}
        </p>

        <h1 className="mb-5 text-4xl font-extrabold text-gray-900">
          {product.name}
        </h1>

        <p className="mb-6 leading-8 text-gray-600">
          {product.description}
        </p>

        <p className="mb-7 text-2xl font-extrabold text-gray-900">
          ₦{Number(product.price || 0).toLocaleString("en-NG")}
        </p>

        {/* ADD TO QUOTATION */}
        <button
          type="button"
          onClick={handleAddToQuote}
          className={`flex items-center justify-center gap-3 rounded-lg px-7 py-4 font-bold text-white transition ${
            isAdded
              ? "bg-green-600"
              : "bg-blue-700 hover:bg-blue-800"
          }`}
        >
          {isAdded ? (
            <>
              <FaCheck />
              Added ✓
            </>
          ) : alreadyAdded ? (
            <>
              <FaShoppingCart />
              Add Another
            </>
          ) : (
            <>
              <FaShoppingCart />
              Add to Cart
            </>
          )}
        </button>

        <Link
          to="/quote"
          className="mt-4 inline-block font-semibold text-blue-700 hover:underline"
        >
          View My Cart ({quoteItems.length})
        </Link>
      </div>
    </section>
  );
}

export default ProductDetails;

