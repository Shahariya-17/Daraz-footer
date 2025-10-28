import React from "react";
import logoImg from "../assets/logo/daraz-logo.png";
import appStoreLogo from "../assets/logo/app-store.png";
import googlePlayStoreLogo from "../assets/logo/google-play-store-logo.png";
import appGalleryLogo from "../assets/logo/app-gallery.png";

const Footer = () => {
  return (
    <footer className="bg-gray-100 px-6 py-10 w-11/12 mx-auto rounded-2xl">
      <div className="flex flex-col sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

        
        <nav>
          <h6 className="text-lg font-semibold mb-3 text-gray-800">Customer Care</h6>
          <ul className="space-y-1 text-gray-600 text-sm">
            <li><a className="link link-hover">Help Center</a></li>
            <li><a className="link link-hover">How to Buy</a></li>
            <li><a className="link link-hover">Returns & Refunds</a></li>
            <li><a className="link link-hover">Contact Us</a></li>
            <li><a className="link link-hover">Terms & Conditions</a></li>
            <li><a className="link link-hover">CCMS - Central Complaint Management System</a></li>
          </ul>
        </nav>

       
        <nav>
          <h6 className="text-lg font-semibold mb-3 text-gray-800">Daraz</h6>
          <ul className="space-y-1 text-gray-600 text-sm">
            <li><a className="link link-hover">About Daraz</a></li>
            <li><a className="link link-hover">Digital Payments</a></li>
            <li><a className="link link-hover">Daraz Card</a></li>
            <li><a className="link link-hover">Daraz Blog</a></li>
            <li><a className="link link-hover">Daraz Cares</a></li>
            <li><a className="link link-hover">Privacy Policy</a></li>
            <li><a className="link link-hover">Daraz Mart</a></li>
            <li><a className="link link-hover">Daraz App</a></li>
            <li><a className="link link-hover">Daraz Exclusives</a></li>
            <li><a className="link link-hover">Daraz Donates</a></li>
            <li><a className="link link-hover">Daraz University</a></li>
            <li><a className="link link-hover">Sell on Daraz</a></li>
            <li><a className="link link-hover">Code of Conduct</a></li>
            <li><a className="link link-hover">Join the Daraz Affiliate Program</a></li>
          </ul>
        </nav>

        
        <nav className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
          <img className="w-[70px] h-[70px]" src={logoImg} alt="Daraz Logo" />
          <div className="text-center sm:text-left">
            <h5 className="text-lg font-semibold text-red-500">Happy Shopping</h5>
            <p className="text-gray-700 text-sm">Download App</p>
          </div>
        </nav>

        
        <nav className="flex flex-col  gap-3">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <img
              src={appStoreLogo}
              alt="App Store"
              className="w-[110px] sm:w-[130px] object-contain block"
            />
            <img
              src={googlePlayStoreLogo}
              alt="Google Play"
              className="w-[110px] sm:w-[130px] object-contain block"
            />
          </div>
          <div>
            <img
              src={appGalleryLogo}
              alt="App Gallery"
              className="w-[110px] sm:w-[130px] object-contain block"
            />
          </div>
        </nav>
      </div>

      
      <div className="mt-10 border-t border-gray-300 pt-5 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Daraz Bangladesh. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
