import React from "react";
import { Link } from "react-router-dom";

import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { AiFillTikTok } from "react-icons/ai";
function Footer() {
  return (
    <footer className="mt-20 bg-gray-950 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">

        {/* Company Information */}
        <div>
          <h2 className="mb-4 text-2xl font-extrabold text-white">
            NAHIMEX <span className="text-blue-500">Ventures</span>
          </h2>

          <p className="text-sm leading-7 text-gray-400">
            Your trusted destination for quality products and reliable
            wholesale supply solutions.
          </p>

          <div className="mt-6 flex gap-4">
            {/* <a href="#" aria-label="Facebook" className="transition hover:text-blue-500">
              <FaFacebookF size={18} />
            </a> */}
            <a href="https://www.tiktok.com/@nahimex_ventures?_r=1&_d=ek73hfe180e0hc&sec_uid=MS4wLjABAAAAxoDJkErj33Hf-FCcSJleQE_ldGwRAUA1AIcHaDiaQh9kkYBdvb_Uqvf5QEJQs76r&share_author_id=7501629177986057232&sharer_language=en&source=h5_m&u_code=ek73ig04cai21f&timestamp=1794078385&user_id=7501629177986057232&sec_user_id=MS4wLjABAAAAxoDJkErj33Hf-FCcSJleQE_ldGwRAUA1AIcHaDiaQh9kkYBdvb_Uqvf5QEJQs76r&item_author_type=1&utm_source=copy&utm_campaign=client_share&utm_medium=android&share_iid=7704566461466773255&share_link_id=eb43b565-3c84-4d0f-ae70-400746cb2832&share_app_id=1233&ugbiz_name=ACCOUNT&ug_btm=b8727%2Cb7360&social_share_type=5&enable_checksum=1" aria-label="Instagram" className="transition hover:text-pink-500">
              <AiFillTikTok  size={18} />
            </a>
            <a href="https://wa.me/qr/C7OB67YLO34TI1" aria-label="WhatsApp" className="transition hover:text-green-500">
              <FaWhatsapp size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 font-bold text-white">Quick Links</h3>

          <div className="space-y-3 text-sm">
            <Link to="/" className="block transition hover:text-blue-400">
              Home
            </Link>
            <Link to="/products" className="block transition hover:text-blue-400">
              Products
            </Link>
            <Link to="/about" className="block transition hover:text-blue-400">
              About Us
            </Link>
            <Link to="/contact" className="block transition hover:text-blue-400">
              Contact
            </Link>
            <Link to="/quote" className="block transition hover:text-blue-400">
              My Quotation
            </Link>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="mb-4 font-bold text-white">Our Services</h3>

          <div className="space-y-3 text-sm text-gray-400">
            <p>Wholesale Supply</p>
            <p>Product Sourcing</p>
            <p>Bulk Orders</p>
            <p>Business Procurement</p>
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="mb-4 font-bold text-white">Contact Us</h3>

          <div className="space-y-4 text-sm">
            <p className="flex items-center gap-3">
              <FaPhone className="text-blue-400" />
              +234 902 351 8875
            </p>

            <p className="flex items-center gap-3">
              <FaEnvelope className="text-blue-400" />
             nahimexventures@gmail.com
            </p>

            <p className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-blue-400" />
              Nigeria
            </p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 px-5 py-5 text-center text-sm text-gray-500">
          ©  {new Date().getFullYear()} Nahimex Ventures. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;


