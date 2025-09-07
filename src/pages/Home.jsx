import React from 'react';
import PopulerDistination from '../Components/PopulerDistination';
import Services from '../Components/Services';
import WhatMyClientsSay from '../Components/WhatMyClientsSay';

const Home = () => {
  return (
    <>  
    <div 
      className="relative min-h-[70vh] sm:min-h-[80vh] md:h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/images/heroImage.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
          Explore the World with Us
        </h1>
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white mb-6 max-w-2xl">
          Discover amazing places at exclusive deals
        </p>
        <button
          className="border border-white text-white px-4 sm:px-6 py-2 rounded-full text-base sm:text-lg md:text-xl hover:bg-yellow-500 transform transition duration-300 hover:scale-105"
        >
          Get Started
        </button>
      </div>
    </div>
    <PopulerDistination/>
    <Services/>
    <WhatMyClientsSay/>
    </>
  );
}

export default Home;
