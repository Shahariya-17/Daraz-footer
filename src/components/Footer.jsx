import React from "react";
import logoImg from "../assets/logo/daraz-logo.png";
import appStoreLogo from "../assets/logo/app-store.png";
import googlePlayStoreLogo from "../assets/logo/google-play-store-logo.png";
import appGalleryLogo from "../assets/logo/app-gallery.png";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      className="bg-gray-100 px-6 py-10 w-11/12 mx-auto rounded-2xl shadow-md"
    >
      <div className="flex flex-col sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {/* Customer Care */}
        <nav>
          <h6 className="text-lg font-semibold mb-3 text-gray-800">
            Customer Care
          </h6>
          <ul className="space-y-1 text-gray-600 text-sm">
            {[
              "Help Center",
              "How to Buy",
              "Returns & Refunds",
              "Contact Us",
              "Terms & Conditions",
              "CCMS - Central Complaint Management System",
            ].map((item, index) => (
              <motion.li
                key={index}
                whileHover={{ scale: 1.05, x: 5 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <a className="hover:text-red-500 cursor-pointer">{item}</a>
              </motion.li>
            ))}
          </ul>
        </nav>

        {/* Daraz Info */}
        <nav>
          <h6 className="text-lg font-semibold mb-3 text-gray-800">Daraz</h6>
          <ul className="space-y-1 text-gray-600 text-sm">
            {[
              "About Daraz",
              "Digital Payments",
              "Daraz Card",
              "Daraz Blog",
              "Daraz Cares",
              "Privacy Policy",
              "Daraz Mart",
              "Daraz App",
              "Daraz Exclusives",
              "Daraz Donates",
              "Daraz University",
              "Sell on Daraz",
              "Code of Conduct",
              "Join the Daraz Affiliate Program",
            ].map((item, index) => (
              <motion.li
                key={index}
                whileHover={{ scale: 1.05, x: 5 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <a className="hover:text-red-500 cursor-pointer">{item}</a>
              </motion.li>
            ))}
          </ul>
        </nav>

        {/* Logo + Text */}
        <motion.nav
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 150 }}
          className="flex flex-col sm:flex-row items-center sm:items-start gap-3"
        >
          <img
            className="w-[70px] h-[70px] hover:scale-105 transition-transform duration-300"
            src={logoImg}
            alt="Daraz Logo"
          />
          <div className="text-center sm:text-left">
            <h5 className="text-lg font-semibold text-red-500">
              Happy Shopping
            </h5>
            <p className="text-gray-700 text-sm">Download App</p>
          </div>
        </motion.nav>

        {/* App Download Logos */}
        <motion.nav
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col gap-3"
        >
          <div className="flex flex-col sm:flex-row items-center gap-3">
            {[appStoreLogo, googlePlayStoreLogo].map((src, i) => (
              <motion.img
                key={i}
                src={src}
                alt="Store Logo"
                className="w-[110px] sm:w-[130px] object-contain block cursor-pointer"
                whileHover={{ scale: 1.08 }}
                transition={{ type: "spring", stiffness: 200 }}
              />
            ))}
          </div>
          <motion.img
            src={appGalleryLogo}
            alt="App Gallery"
            className="w-[110px] sm:w-[130px] object-contain block cursor-pointer"
            whileHover={{ scale: 1.08 }}
            transition={{ type: "spring", stiffness: 200 }}
          />
        </motion.nav>
      </div>

      {/* Copyright */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-10 border-t border-gray-300 pt-5 text-center text-sm text-gray-500"
      >
        © {new Date().getFullYear()} Daraz Bangladesh. All rights reserved.
      </motion.div>
    </motion.footer>
  );
};

export default Footer;
