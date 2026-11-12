import React, { useEffect, useState } from "react";
import ProductCard from "../Components/ProductCard";
import { FaArrowRight } from "react-icons/fa";
import { supabase } from "../lib/supabase";

function Products() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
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
        setError(error.message);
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

  // GET PRODUCT CATEGORIES
  const categories = [
    "All",
    ...new Set(
      products.map((product) => product.category).filter(Boolean)
    ),
  ];

  // SEARCH AND FILTER PRODUCTS
  const filteredProducts = products.filter((product) => {
    const matchesSearch = (product.name || "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // SCROLL TO PRODUCT COLLECTION
  const scrollToProducts = () => {
    document.getElementById("product-collection")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* PRODUCT HERO */}
      <section className="bg-lineae-to-br from-blue-50 via-white to-gray-100">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-20">

          {/* HERO TEXT */}
          <div className="order-2 md:order-1">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
              Nahimex Ventures
            </p>

            <h1 className="max-w-xl text-4xl font-extrabold leading-tight text-gray-900 md:text-5xl lg:text-6xl">
              Quality Tissue Products for{" "}
              <span className="text-blue-700">
                Every Need.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-gray-600 md:text-lg">
              Explore our range of quality tissue papers and
              serviettes, available at competitive wholesale
              prices. Quality you can trust, value you will love.
            </p>

            <button
              type="button"
              onClick={scrollToProducts}
              className="mt-8 inline-flex items-center gap-3 rounded-lg bg-blue-700 px-7 py-4 font-semibold text-white shadow-md transition duration-300 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-lg"
            >
               Products
              <span aria-hidden="true"><FaArrowRight /></span>
            </button>
          </div>

          {/* HERO IMAGE */}
          <div className="relative order-1 md:order-2">
            <div className="absolute -inset-4 rounded-3xl bg-blue-100/60 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl">
              <img
                src="/productImg/products-hero.png"
                alt="Nahimex tissue papers and serviette products"
                className="h-75 w-full object-contain  sm:h-95 md:h-107.5"
              />
            </div>

            <div className="absolute -bottom-5 -left-3 rounded-xl bg-white px-5 py-4 shadow-lg sm:left-5">
              <p className="text-sm font-bold text-gray-900">
                Quality You Can Feel.
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Prices You'll Love.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* PRODUCT COLLECTION */}
      <section
        id="product-collection"
        className="mx-auto min-h-screen max-w-7xl px-5 py-14"
      >
        {/* PAGE HEADER */}
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-blue-700">
            Our collection
          </p>

          <h2 className="text-3xl font-extrabold text-gray-900 md:text-4xl">
            Explore Our Products
          </h2>

          <p className="mt-3 text-gray-500">
            Browse our products and add items to your quotation.
          </p>
        </div>

        {/* SEARCH AND CATEGORY */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search products..."
              className="w-full rounded-lg border border-gray-300 py-3 pl-4 pr-4 outline-none focus:border-blue-600"
            />
          </div>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* PRODUCTS */}
        {loading ? (
          <p className="py-16 text-center text-gray-500">
            Loading products...
          </p>
        ) : error ? (
          <div className="rounded-xl bg-red-50 p-6 text-center text-red-700">
            <p className="font-semibold">
              Unable to load products.
            </p>
            <p className="mt-2 text-sm">{error}</p>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-gray-50 py-16 text-center">
            <h3 className="text-lg font-bold">
              No products found
            </h3>

            <p className="mt-2 text-gray-500">
              {products.length === 0
                ? "Products will appear here when they are added."
                : "Try another search term or category."}
            </p>
          </div>
        )}
      </section>
    </>
  );
}

export default Products;

