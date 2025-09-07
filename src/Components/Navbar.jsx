import React, { useState } from 'react';
import { FaTimes } from "react-icons/fa";
import { FaBars } from 'react-icons/fa6';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showModal, setShowModal] = useState(false); // 👈 Modal state
  const [isRegister, setIsRegister] = useState(false); // 👈 Switch b/w login/register

  return (
    <>
      {/* Navbar */}
      <nav className='fixed m-4 top-0 right-0 left-0 shadow-lg z-50 bg-white text-black'>
        <div className='container px-4 flex justify-between items-center h-16'>
          <h3 className='text-2xl font-bold'>Travel</h3>

          {/* Desktop Menu */}
          <div className='hidden md:flex space-x-4 text-sm font-bold items-center'>
            <Link to="/" className='px-6 py-2 hover:bg-yellow-200 rounded-full'>Home</Link>
            <Link to="/gallery" className='px-6 py-2 hover:bg-yellow-200 rounded-full'>Gallery</Link>
            <Link to="/contact" className='px-6 py-2 hover:bg-yellow-200 rounded-full'>Contact</Link>
            <Link to="/about" className='px-6 py-2 hover:bg-yellow-200 rounded-full'>About</Link>
            <button
              onClick={() => setShowModal(true)}
              className="border text-black px-4 py-2 rounded-full hover:bg-yellow-200 transform transition duration-300 hover:scale-105"
            >
              Login
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className='md:hidden'>
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className='md:hidden flex space-y-6 py-4 flex-col bg-white text-sm font-bold items-center'>
            <Link to="/" className='px-6 py-2 hover:bg-yellow-200 rounded-full'>Home</Link>
            <Link to="/gallery" className='px-6 py-2 hover:bg-yellow-200 rounded-full'>Gallery</Link>
            <Link to="/contact" className='px-6 py-2 hover:bg-yellow-200 rounded-full'>Contact</Link>
            <Link to="/about" className='px-6 py-2 hover:bg-yellow-200 rounded-full'>About</Link>
            <button
              onClick={() => setShowModal(true)}
              className="border text-black px-4 py-2 rounded-full hover:bg-yellow-200 transform transition duration-300 hover:scale-105"
            >
              Login
            </button>
          </div>
        )}
      </nav>

      {/* ✅ Modal for Login/Register */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-lg w-96 p-6 relative">
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
            >
              <FaTimes />
            </button>

            <h2 className="text-2xl font-bold mb-4 text-center">
              {isRegister ? "Register" : "Login"}
            </h2>

            {/* Form */}
            <form className="space-y-4">
              {isRegister && (
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full border rounded-lg px-4 py-2"
                  required
                />
              )}
              <input
                type="email"
                placeholder="Email"
                className="w-full border rounded-lg px-4 py-2"
                required
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full border rounded-lg px-4 py-2"
                required
              />
              <button className="w-full bg-yellow-400 hover:bg-yellow-500 rounded-lg px-4 py-2 font-bold">
                {isRegister ? "Register" : "Login"}
              </button>
            </form>

            {/* Switch Login/Register */}
            <p className="mt-4 text-center text-sm">
              {isRegister ? "Already have an account?" : "Don’t have an account?"}{" "}
              <button
                onClick={() => setIsRegister(!isRegister)}
                className="text-blue-600 font-semibold"
              >
                {isRegister ? "Login" : "Register"}
              </button>
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
