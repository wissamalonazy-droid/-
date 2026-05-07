import React from 'react';

const Hero = () => {
  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-b from-[#0A1F44] to-[#0B0B0B]">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Sovereign <span className="text-blue-400">Tools</span>
        </h1>
        <p className="text-gray-400 text-xl mb-10 max-w-2xl mx-auto">
          Explore our curated directory of 65+ advanced digital solutions designed for professional performance.
        </p>
        
        <div className="flex justify-center gap-8">
          <div className="text-center">
            <span className="block text-3xl font-bold">65+</span>
            <span className="text-sm text-gray-500 uppercase tracking-widest">Active Tools</span>
          </div>
          <div className="w-[1px] bg-gray-800"></div>
          <div className="text-center">
            <span className="block text-3xl font-bold">24/7</span>
            <span className="text-sm text-gray-500 uppercase tracking-widest">Availability</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
