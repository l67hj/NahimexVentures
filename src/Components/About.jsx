import React from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCheckCircle,
  FaBoxOpen,
  FaHandshake,
  FaStar,
  FaTruck,
} from "react-icons/fa";

function About() {
  const values = [
    {
      icon: <FaStar />,
      title: "Quality",
      description:
        "We are committed to offering quality products that meet our customers' expectations.",
    },
    {
      icon: <FaHandshake />,
      title: "Trust",
      description:
        "We believe in building lasting relationships through honesty, respect and dependable service.",
    },
    {
      icon: <FaBoxOpen />,
      title: "Variety",
      description:
        "Our expanding collection gives customers access to different products in one place.",
    },
    {
      icon: <FaTruck />,
      title: "Reliability",
      description:
        "We value every order and work towards providing a dependable wholesale experience.",
    },
  ];

  const services = [
    {
      number: "01",
      title: "Wholesale Distribution",
      description:
        "We specialise in tissue papers and serviettes, offering quality products at competitive wholesale prices. Our collection continues to grow to meet the needs of different customers and businesses.",
      image: "/productImg/tissues.png",
      alt: "Tissue papers and serviettes",
    },
    {
      number: "02",
      title: "Lifestyle & Everyday Products",
      description:
        "Beyond tissue products, we offer a variety of everyday and lifestyle items, including diffusers, selfie LED lights and other carefully sourced products.",
      image: "/productImg/lit.png",
      alt: "Lifestyle products and accessories",
    },
    {
      number: "03",
      title: "Hajj Bag Production & Supply",
      description:
        "Through our associated company, NAHMARBAGGAGE, we take orders for customised Hajj bags and, on selected occasions, coordinate Ankara uniform distribution at Hajj camps.",
      image: "/productImg/bag.png",
      alt: "Custom Hajj travel bags",
    },
  ];

  return (
    <main className="overflow-hidden bg-white">

      {/* ================= HERO SECTION ================= */}
      <section className="relative bg-[#101F3D] text-white">
        <div className="absolute inset-0 bg-linear-to-r from-[#101F3D] via-[#101F3D]/95 to-blue-900/60" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">

          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-blue-300">
              Discover Nahimex Ventures
            </p>

            <h1 className="max-w-xl text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
              More Than Products.
              <span className="mt-2 block text-blue-300">
                A Commitment to Quality and Trust.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-gray-300 md:text-lg">
              From wholesale distribution to everyday lifestyle
              products and customised Hajj bags, we are a growing
              business built around variety, value and dependable
              service.
            </p>

            {/* <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-3 rounded-lg bg-blue-600 px-7 py-4 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-blue-700"
              >
                Explore Products
                <FaArrowRight />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center rounded-lg border border-white/40 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-[#101F3D]"
              >
                Contact Us
              </Link>
            </div> */}
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-blue-400/20 blur-2xl" />

            <img
              src="/productImg/about-hero.png"
              alt="Nahimex Ventures products"
              className="relative h-80 w-full rounded-2xl object-cover shadow-2xl md:h-115"
            />

            {/* <div className="absolute -bottom-5 left-5 rounded-xl bg-white p-5 text-gray-900 shadow-xl sm:left-8">
              <p className="text-sm font-bold text-blue-700">
                Nahimex Ventures
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Quality You Can Feel. Prices You'll Love.
              </p>
            </div> */}
          </div>

        </div>
      </section>


      {/* ================= OUR STORY ================= */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:grid-cols-2 md:py-28">

        <div className="relative">
          <img
            src="/productImg/product-hero.png"
            alt="Tissue products and serviettes"
            className="h-87.5 w-full rounded-2xl object-contain md:h-120"
          />

          {/* <div className="absolute -bottom-6 -right-3 rounded-xl bg-blue-700 p-6 text-white shadow-xl sm:-right-6">
            <p className="text-2xl font-extrabold">Ibadan</p>
            <p className="mt-1 text-sm text-blue-100">
              Oyo State, Nigeria
            </p>
          </div> */}
        </div>

        <div className="pt-5 md:pt-0">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
            Our Story
          </p>

          <h2 className="text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl">
            Built on Experience.
            <span className="text-blue-700"> Growing with Purpose.</span>
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            Nahimex Ventures is a proudly Ibadan-rooted business
            built on the belief that quality products, fair value
            and dependable service should go hand in hand.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            With a pioneering place in tissue wholesale
            distribution in Ibadan, particularly around Bola Ige
            International Market, Gbagi, we have continued to
            build our presence by understanding what customers
            need and making those products accessible.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            Over time, our business has grown beyond tissue
            papers and serviettes into a wider collection of
            everyday and lifestyle products. We have also
            extended our services through NAHMARBAGGAGE,
            offering customised bag production and related
            support for Hajj pilgrims.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            Our journey is one of growth, opportunity and a
            continuous commitment to serving our customers
            better.
          </p>

          <Link
            to="/products"
            className="mt-8 inline-flex items-center gap-3 font-bold text-blue-700 transition hover:gap-5"
          >
            Discover Our Products
            <FaArrowRight />
          </Link>
        </div>

      </section>


      {/* ================= WHAT WE DO ================= */}
      <section className="bg-gray-50 px-5 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
              What We Do
            </p>

            <h2 className="text-3xl font-extrabold text-gray-900 md:text-4xl">
              Different Needs.
              <span className="text-blue-700"> One Trusted Business.</span>
            </h2>

            <p className="mt-5 leading-7 text-gray-500">
              Our business continues to evolve, bringing together
              different products and services under one growing
              business.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.number}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="h-64 w-full object-contain transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-5 top-5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-bold text-white">
                    {service.number}
                  </span>
                </div>

                <div className="p-7">
                  <h3 className="text-xl font-bold text-gray-900">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ================= NAHMARBAGGAGE ================= */}
      <section className="bg-white px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
              A Part of Our Growing Story
            </p>

            <h2 className="text-3xl font-extrabold leading-tight text-gray-900 md:text-5xl">
              Introducing
              <span className="block text-blue-700">
                NAHMARBAGGAGE
              </span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Beyond wholesale distribution, our business
              extends into specialised services through
              NAHMARBAGGAGE, our associated company dedicated
              to Hajj bag production and supply.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              We take orders for customised bags designed to
              support pilgrims preparing for their Hajj journey.
              We also sometimes coordinate the distribution of
              Ankara uniforms at Hajj camps.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              It is another expression of our commitment to
              understanding people's needs and providing
              practical products for important moments.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Customised Hajj bag orders",
                "Bag production and supply",
                "Ankara uniform distribution on selected occasions",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <FaCheckCircle className="mt-1 shrink-0 text-blue-700" />
                  <p className="text-sm font-medium text-gray-700">
                    {item}
                  </p>
                </div>
              ))}
            </div>

          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-blue-100 blur-2xl" />

            <img
              src="/productImg/hajj.png"
              alt="Custom Hajj travel bags"
              className="relative h-87.5 w-full rounded-2xl object-cover shadow-xl md:h-120"
            />
          </div>

        </div>
      </section>


      {/* ================= OUR VALUES ================= */}
      <section className="bg-[#101F3D] px-5 py-20 text-white md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-blue-300">
              What Drives Us
            </p>

            <h2 className="text-3xl font-extrabold md:text-4xl">
              The Values Behind Our Business
            </h2>

            <p className="mt-5 leading-7 text-gray-300">
              Our products may vary, but the principles guiding
              our business remain the same.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-7 transition duration-300 hover:-translate-y-2 hover:bg-white/10"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-xl text-white">
                  {value.icon}
                </div>

                <h3 className="text-xl font-bold">
                  {value.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-300">
                  {value.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ================= FINAL CTA ================= */}
      <section className="px-5 py-20 md:py-24">
        <div className="mx-auto max-w-5xl rounded-3xl bg-linear-to-r from-blue-800 to-blue-600 px-7 py-14 text-center text-white shadow-xl md:px-16 md:py-20">

          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
            Let's Do Business Together
          </p>

          <h2 className="text-3xl font-extrabold leading-tight md:text-5xl">
            Looking for Quality Products and Dependable Service?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-blue-100">
            Whether you need wholesale tissue supplies,
            everyday products or customised Hajj bags,
            Nahimex Ventures is ready to hear from you.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              to="/products"
              className="inline-flex items-center gap-3 rounded-lg bg-white px-7 py-4 font-bold text-blue-800 transition hover:bg-gray-100"
            >
              View our Products
              <FaArrowRight />
            </Link>

            <Link
              to="/contact"
              className="rounded-lg border border-white/60 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-blue-800"
            >
              Contact Us
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}

export default About;


