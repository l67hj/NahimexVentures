import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

import { supabase } from "../lib/supabase";
import ProductCard from "../Components/ProductCard";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH PRODUCTS FROM SUPABASE
  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (!isMounted) return;

      if (error) {
        console.error("Error fetching products:", error.message);
        setError("Unable to load products. Please try again later.");
        setProducts([]);
      } else {
        setProducts(data || []);
      }

      setLoading(false);
    };

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  const featuredProducts = products.slice(0, 4);

  return (
    <>
      {/* HERO SECTION */}

      <section className="relative isolate flex min-h-[85vh] items-center justify-center overflow-hidden text-white">

        {/* BACKGROUND VIDEO */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/productImg/warehouse.png"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        >
          <source
            src="/videos/warehouse.mp4"
            type="video/mp4"
          />
        </video>

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 -z-10 bg-black/65" />

        {/* HERO CONTENT */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.2 },
            },
          }}
          className="mx-auto max-w-4xl px-5 py-24 text-center"
        >
          <motion.h4
            variants={fadeUp}
            className="mb-6 text-sm font-bold uppercase tracking-[0.3em] text-blue-400 sm:text-base"
          >
            Welcome to Nahimex Ventures
          </motion.h4>

          <motion.h1
            variants={fadeUp}
            className="mb-6 text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Tissues & Serviettes
            <span className="mt-2 block text-blue-400">
              At Prices You'll Love.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mb-10 max-w-2xl text-base leading-8 text-gray-200 sm:text-lg"
          >
            Your trusted wholesale partner for quality tissue products
            and serviettes. Enjoy affordable wholesale prices,
            dependable supply and excellence in every order.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link
              to="/products"
              className="rounded-lg bg-blue-600 px-8 py-3.5 font-semibold text-white shadow-lg transition duration-300 hover:scale-105 hover:bg-blue-700"
            >
              Explore Products
            </Link>

            <Link
              to="/contact"
              className="rounded-lg border border-white/80 bg-white/10 px-8 py-3.5 font-semibold text-white backdrop-blur-sm transition duration-300 hover:scale-105 hover:bg-white hover:text-gray-950"
            >
              Contact Us
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="mx-auto max-w-7xl px-5 py-20">

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
          className="mb-10 flex flex-wrap items-end justify-between gap-4"
        >
          <motion.div variants={fadeUp}>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-blue-700">
              Our collection
            </p>

            <h2 className="text-3xl font-extrabold text-gray-900">
              Featured Products
            </h2>
          </motion.div>

          <motion.div variants={fadeUp}>
            <Link
              to="/products"
              className="inline-flex items-center gap-1 font-semibold text-blue-700 transition hover:text-blue-900"
            >
              View All <FaArrowRight />
            </Link>
          </motion.div>
        </motion.div>

        {/* LOADING */}
        {loading ? (
          <p className="py-10 text-center text-gray-500">
            Loading featured products...
          </p>
        ) : error ? (
          <p className="py-10 text-center text-red-600">
            {error}
          </p>
        ) : featuredProducts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
              />
            ))}
          </div>
        ) : (
          <p className="py-10 text-center text-gray-500">
            No products have been added yet.
          </p>
        )}
      </section>

      {/* QUOTATION CALL TO ACTION */}
      <motion.section
        initial={{ opacity: 0, y: 45 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="bg-blue-700 px-5 py-16 text-center text-white"
      >
        <h2 className="mb-4 text-3xl font-extrabold">
          Looking for bulk products?
        </h2>

        <p className="mx-auto mb-7 max-w-xl text-blue-100">
          Send us your quotation request and let us help you find what you need.
        </p>

        <Link
          to="/quote"
          className="inline-block rounded-lg bg-white px-7 py-3 font-bold text-blue-700 transition duration-300 hover:scale-105 hover:bg-gray-100"
        >
          Request a Quote
        </Link>
      </motion.section>
    </>
  );
}

export default Home;

