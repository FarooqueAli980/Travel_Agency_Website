import React, { useState, useEffect } from "react";

const images = [
  "images/im2.jpeg",
  "images/im3.jpg",
  "images/im4.jpeg",
  "images/im5.jpeg",
  "images/im6.webp",
  "images/im10.jpg",
  "images/im11.jpg",
  "images/im66.jpg",
  "images/im77.jpg",
  "images/im88.webp",
  "images/im99.jpg",
];

const Gallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto change every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 2000); // ⬅️ 2 seconds set kiya

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <div
        className="relative min-h-[60vh] sm:min-h-[70vh] md:h-[80vh] bg-cover bg-center"
        style={{ backgroundImage: "url('/images/heroImage.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center px-4 text-center">
          <h4 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            Our Gallery
          </h4>
        </div>
      </div>

      {/* Slider Section */}
      <div className="max-w-4xl mx-auto py-10 px-4 relative">
        <div className="overflow-hidden rounded-xl shadow-lg">
          <img
            src={images[currentIndex]}
            alt={`Gallery ${currentIndex + 1}`}
            className="w-full h-[400px] object-cover transition-all duration-700 ease-in-out"
          />
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-4 space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full ${
                index === currentIndex ? "bg-blue-600" : "bg-gray-400"
              }`}
              onClick={() => setCurrentIndex(index)}
            ></button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
