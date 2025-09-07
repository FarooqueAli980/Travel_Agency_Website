import React from "react";

const destination = [
  {
    image: "images/im1.jpeg",
    title: "Paris, France",
    description:
      "Paris is known as the 'City of Light' and the 'Capital of Love'. Famous for the Eiffel Tower, Louvre Museum, and romantic streets, it's a must-visit for art, culture, and food lovers.",
  },
  {
    image: "images/im2.jpeg",
    title: "New York City, USA",
    description:
      "New York City is a bustling metropolis famous for Times Square, Central Park, and the Statue of Liberty. It's the city that never sleeps, offering endless entertainment and culture.",
  },
  {
    image: "images/im3.jpg",
    title: "Tokyo, Japan",
    description:
      "Tokyo is a perfect mix of modern innovation and traditional culture. Explore its neon-lit streets, ancient temples, sushi bars, and iconic landmarks like the Tokyo Tower.",
  },
  {
    image: "images/im4.jpeg",
    title: "Venice, Italy",
    description:
      "Venice is a magical city built on canals. Known for its gondola rides, historic bridges, and stunning Italian architecture, it's a romantic destination for travelers worldwide.",
  },
  {
    image: "images/im5.jpeg",
    title: "Dubai, UAE",
    description:
      "Dubai is a luxurious city with towering skyscrapers like the Burj Khalifa, world-class shopping malls, desert adventures, and a rich blend of culture and modernity.",
  },
  {
    image: "images/im6.webp",
    title: "Santorini, Greece",
    description:
      "Santorini is a stunning Greek island with whitewashed houses, blue-domed churches, and breathtaking sunsets over the Aegean Sea—a perfect spot for a relaxing vacation.",
  },
];

const PopulerDistination = () => {
  return (
    <div className="py-12 px-4 md:px-12 bg-gray-50">
      {/* Heading */}
      <div className="text-center mb-10">
        <h3 className="text-3xl md:text-4xl font-bold text-gray-800">
          Popular Destinations
        </h3>
        <p className="text-gray-600 mt-2 text-sm md:text-base">
          Explore some of the most beautiful places in the world 🌍
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {destination.map((city, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-6 text-center border border-transparent 
                       hover:bg-yellow-100 hover:shadow-3xl transition-all duration-300"
          
          >
            <img
              src={city.image}
              alt={city.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h4 className="text-xl font-semibold text-gray-800 mb-2 hover:text-yellow-500 transition">
                {city.title}
              </h4>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                {city.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PopulerDistination;
