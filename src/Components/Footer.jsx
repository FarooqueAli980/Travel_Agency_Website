import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaYoutube, FaFacebook, FaTwitter } from "react-icons/fa";



const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-6 md:px-16">
      {/* Top Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-b border-gray-700 pb-8">
        {/* About */}
        <div>
          <h2 className="text-2xl font-bold text-white">Travel Agency</h2>
          <p className="mt-4 text-sm leading-relaxed">
            Your trusted partner for unforgettable travel experiences. 
            Explore the world with us 🌍
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/home" className="hover:text-yellow-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-yellow-400 transition">
                Gallery
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-yellow-400 transition">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-yellow-400 transition">
                About
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter & Socials */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Stay Connected</h3>
          <div className="flex space-x-4 text-xl mb-4">
            <a href="#" className="hover:text-yellow-400">
              <FaFacebook />
            </a>
            <a href="#" className="hover:text-yellow-400">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-yellow-400">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-yellow-400">
              <FaYoutube />
            </a>
          </div>
          <form className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 rounded-l-lg bg-gray-800 text-sm focus:outline-none"
            />
            <button
              type="submit"
              className="bg-yellow-400 text-black px-4 rounded-r-lg hover:bg-yellow-500 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-6 text-sm text-gray-400">
        <p>© 2025 Travel Agency. All rights reserved.</p>
        <div className="flex space-x-6 mt-2 md:mt-0">
          <Link to="/privacy" className="hover:text-yellow-400 transition">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-yellow-400 transition">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
