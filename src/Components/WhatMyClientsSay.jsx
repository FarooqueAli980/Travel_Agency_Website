import React from "react";
import { FaQuoteLeft } from "react-icons/fa"; // icon for quotes

const clients = [
  {
    image: "images/Ahmed.jpg",
    name: "Ali Khan",
    role: "Traveler from Pakistan",
    feedback:
      "This travel agency made my Paris trip unforgettable! Everything was perfectly organized, from tickets to hotel bookings.",
  },
  {
    image: "images/Ali.webp",
    name: "Sarah Ahmed",
    role: "Businesswoman, UAE",
    feedback:
      "My New York trip was absolutely smooth. The team was very professional and made sure every detail was perfect.",
  },
  {
    image: "images/Raza.jpeg",
    name: "John Doe",
    role: "Photographer, USA",
    feedback:
      "Tokyo felt like a dream! The recommendations for local spots and food were incredible. Loved the experience.",
  },
  {
    image: "images/Anaya.webp",
    name: "Anaya",
    role: "Student, Italy",
    feedback:
      "Venice was magical. The gondola rides, hotel, and guidance were arranged so well. Truly a memorable trip!",
  },
  {
    image: "images/Ayesha.jpeg",
    name: "Ayesha Batool",
    role: "Photographer, USA",
    feedback:
      "Tokyo felt like a dream! The recommendations for local spots and food were incredible. Loved the experience.",
  },
  {
    image: "images/Sana.jpeg",
    name: "Sana Rani",
    role: "Student, Italy",
    feedback:
      "Venice was magical. The gondola rides, hotel, and guidance were arranged so well. Truly a memorable trip!",
  },
];

const WhatMyClientsSay = () => {
  return (
    <div className="py-12 px-4 md:px-12 bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Heading */}
      <div className="text-center mb-12">
        <h3 className="text-3xl md:text-4xl font-bold text-gray-800">
          What My Clients Say
        </h3>
        <p className="text-gray-600 mt-2 text-sm md:text-base">
          Real stories from travelers who trusted us with their journeys 🌍
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {clients.map((client, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-6 text-center border border-transparent 
                       hover:bg-yellow-100 hover:shadow-3xl transition-all duration-300"
          >
            {/* Client Image */}
            <img
              src={client.image}
              alt={client.name}
              className="w-24 h-24 mx-auto rounded-full object-cover border-4 border-yellow-400 shadow-md"
            />

            {/* Client Name */}
            <h4 className="text-xl font-semibold text-gray-800 mt-4">
              {client.name}
            </h4>

            {/* Role / Description */}
            <p className="text-sm text-gray-500">{client.role}</p>

            {/* Feedback */}
            <div className="mt-4 text-gray-600 text-sm md:text-base leading-relaxed relative">
              <FaQuoteLeft className="text-yellow-400 text-lg absolute -top-2 -left-3" />
              <p className="italic">"{client.feedback}"</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhatMyClientsSay;
