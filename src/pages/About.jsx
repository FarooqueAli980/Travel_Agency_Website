import React from "react";
import { FaGlobe, FaPlane, FaSmile, FaHotel } from "react-icons/fa";

const About = () => {
  return (
    <div>
      {/* Hero Section */}
      <div
        className="relative min-h-[50vh] bg-cover bg-center"
        style={{ backgroundImage: "url('/images/heroImage.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            About Us
          </h2>
          <p className="text-gray-200 mt-2 text-lg">
            Discover who we are and why travelers love us 🌍
          </p>
        </div>
      </div>

      {/* About Content */}
      <div className="max-w-5xl mx-auto py-16 px-6 text-center">
        <h3 className="text-3xl font-bold text-gray-800 mb-6">
          Welcome to Travel Agency
        </h3>
        <p className="text-gray-600 text-lg leading-relaxed">
          We are passionate about creating unforgettable travel experiences.  
          From breathtaking destinations to seamless bookings, our mission is 
          to make your journeys smooth, exciting, and memorable.  
          With years of experience and a global network, we are your trusted 
          partner in exploring the world.
        </p>
      </div>

      {/* Why Choose Us Section */}
      <div className="bg-gray-50 py-16 px-6">
        <h3 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Why Choose Us?
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {/* Card 1 */}
          <div className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-xl transition">
            <FaGlobe className="text-yellow-400 text-4xl mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-gray-800 mb-2">
              Worldwide Destinations
            </h4>
            <p className="text-gray-600 text-sm">
              Explore the most popular and exotic destinations around the globe.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-xl transition">
            <FaPlane className="text-yellow-400 text-4xl mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-gray-800 mb-2">
              Easy Bookings
            </h4>
            <p className="text-gray-600 text-sm">
              Hassle-free booking system for flights, hotels, and tours.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-xl transition">
            <FaHotel className="text-yellow-400 text-4xl mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-gray-800 mb-2">
              Best Stays
            </h4>
            <p className="text-gray-600 text-sm">
              Comfortable and affordable accommodations for every traveler.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-xl transition">
            <FaSmile className="text-yellow-400 text-4xl mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-gray-800 mb-2">
              Happy Clients
            </h4>
            <p className="text-gray-600 text-sm">
              Thousands of satisfied travelers trust us with their journeys.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
