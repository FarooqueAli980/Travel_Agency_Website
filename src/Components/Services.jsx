import React from "react";
import {
  FaConciergeBell,
  FaHotel,
  FaPlane,
  FaUmbrellaBeach,
  FaCar,
  FaMapMarkedAlt,
} from "react-icons/fa";

const services = [
  {
    icon: <FaPlane className="text-4xl text-yellow-500" />,
    title: "Flight Booking",
    description:
      "We provide easy and quick flight booking services to make your travel hassle-free and safe. Your journey with us will be smooth—we are waiting to serve you!",
  },
  {
    icon: <FaHotel className="text-4xl text-yellow-400" />,
    title: "Hotel Booking",
    description:
      "Book hotels at the best prices with our exclusive deals and discounts.",
  },
  {
    icon: <FaUmbrellaBeach className="text-4xl text-yellow-400" />,
    title: "Beach Tour",
    description:
      "Enjoy relaxing beach tours with all-inclusive packages and guided experiences.",
  },
  {
    icon: <FaConciergeBell className="text-4xl text-yellow-400" />,
    title: "Concierge Services",
    description:
      "Get personalized concierge services for a seamless travel experience.",
  },
  {
    icon: <FaCar className="text-4xl text-yellow-500" />,
    title: "Car Rentals",
    description:
      "Rent cars at affordable prices for your trips, with easy booking and flexible plans.",
  },
  {
    icon: <FaMapMarkedAlt className="text-4xl text-yellow-500" />,
    title: "Tour Packages",
    description:
      "Discover exciting travel destinations with our custom-made tour packages.",
  },
];

const Services = () => {
  return (
    <div className="py-12 px-4 md:px-12 bg-gray-50">
      {/* Heading */}
      <div className="text-center mb-10">
        <h3 className="text-3xl md:text-4xl font-bold text-gray-800">
          Our Services
        </h3>
        <p className="text-gray-600 mt-2 text-sm md:text-base">
          Always Smile & Travel the Whole World With Us 🌍
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-6 text-center border border-transparent 
                       hover:bg-yellow-100 hover:shadow-3xl transition-all duration-300"
          >
            <div className="flex justify-center items-center mt-6">
              {service.icon}
            </div>
            <div className="p-5 text-center">
              <h4 className="text-xl font-semibold text-gray-800 mb-2 hover:text-yellow-500 transition">
                {service.title}
              </h4>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                {service.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
