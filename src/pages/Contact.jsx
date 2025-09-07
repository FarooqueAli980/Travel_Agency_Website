import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <div>
      {/* Hero Section */}
      <div
        className="relative min-h-[50vh] bg-cover bg-center"
        style={{ backgroundImage: "url('/images/heroImage.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Contact Us
          </h2>
          <p className="text-gray-200 mt-2 text-lg">
            We’d love to hear from you! Get in touch 📩
          </p>
        </div>
      </div>

      {/* Contact Section */}
      <div className="max-w-6xl mx-auto py-16 px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* Left: Contact Form */}
        <div className="bg-white shadow-lg rounded-xl p-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">Send a Message</h3>
          <form className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            />
            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            ></textarea>
            <button
              type="submit"
              className="w-full bg-yellow-400 text-black font-semibold py-2 rounded-lg hover:bg-yellow-500 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Right: Contact Info */}
        <div className="flex flex-col justify-center space-y-6">
          <div className="flex items-center space-x-4">
            <FaPhoneAlt className="text-yellow-400 text-2xl" />
            <p className="text-gray-700 text-lg">+92 3480337841</p>
          </div>
          <div className="flex items-center space-x-4">
            <FaEnvelope className="text-yellow-400 text-2xl" />
            <p className="text-gray-700 text-lg">farooqueali980@gmail.com</p>
          </div>
          <div className="flex items-center space-x-4">
            <FaMapMarkerAlt className="text-yellow-400 text-2xl" />
            <p className="text-gray-700 text-lg">Hyderabad, Sindh, Pakistan</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
