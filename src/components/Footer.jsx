import React from "react";
import logoImg from "../assets/logo/daraz-logo.png";
import appStoreLogo from "../assets/logo/app-store.png";
import googlePlayStoreLogo from "../assets/logo/google-play-store-logo.png";
import appGalleryLogo from "../assets/logo/app-gallery.png";

const Footer = () => {
  return (
    <footer className="footer sm:footer-horizontal bg-gray-100 p-10 w-10/12 mx-auto">
      <nav>
        <h6 className="footer-title">Customer Care</h6>
        <a className="link link-hover">Help Center</a>
        <a className="link link-hover">How to Buy</a>
        <a className="link link-hover">Returns & Refunds</a>
        <a className="link link-hover">Contact Us</a>
        <a className="link link-hover">Terms & Conditions</a>
        <a className="link link-hover">
          CCMS - Central Complain Management System
        </a>
      </nav>
      <nav>
        <h6 className="footer-title">Daraz</h6>
        <a className="link link-hover">About Daraz</a>
        <a className="link link-hover">Digital Payments</a>
        <a className="link link-hover">Daraz Card</a>
        <a className="link link-hover">Daraz Blog</a>
        <a className="link link-hover">Daraz Cares</a>
        <a className="link link-hover">Privacy Policy</a>
        <a className="link link-hover">Daraz Mart</a>
        <a className="link link-hover">Daraz App</a>
        <a className="link link-hover">Daraz Exclusives</a>
        <a className="link link-hover">Daraz Donates</a>
        <a className="link link-hover">Daraz University</a>
        <a className="link link-hover">Sell on Daraz</a>
        <a className="link link-hover">Code of Conduct</a>
        <a className="link link-hover">Join the Daraz Affiliate Program</a>
      </nav>
      <nav className="flex items-center gap-4">
        <div>
          <img className="w-[65px] h-[65px]" src={logoImg} alt="" />
        </div>
        <div>
          <h5 className="text-xl text-red-500">Happy Shopping</h5>
          <p>Download App</p>
        </div>
      </nav>
      <nav className="flex flex-col">
        <div className="flex items-center gap-4">
          <img
            src={appStoreLogo}
            alt="App Store"
            className="w-[150px] object-contain"
          />
          <img
            src={googlePlayStoreLogo}
            alt="Google Play"
            className="w-[140px] object-contain"
          />
        </div>

        <div>
          <img
            src={appGalleryLogo}
            alt="App Gallery"
            className="w-[150px] object-contain"
          />
        </div>
      </nav>
    </footer>
  );
};

export default Footer;
