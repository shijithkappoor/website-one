import React from "react";


const Hero = () => (
  <section id="home" className="relative min-h-[60vh] flex flex-col items-center justify-center text-center px-6 pt-32 pb-12 bg-transparent">
  <div className="absolute inset-0 bg-transparent backdrop-blur-md z-0" />
    <div className="relative z-10 flex flex-col items-center">
      <div className="w-32 h-32 mb-6 rounded-2xl shadow-subtle bg-white/40 flex items-center justify-center">
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="64" height="64" rx="16" fill="#1d1d1f" />
          <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fontSize="28" fill="#fff" fontFamily="sans-serif">D</text>
        </svg>
      </div>
  <h1 className="text-5xl font-extrabold text-apple-black mb-4 font-sans drop-shadow">S0meTh!ng</h1>
      <p className="text-xl text-apple-darkGray font-sans mb-4">Technologies • Design Studio • Environmental Solutions</p>
    </div>
  </section>
);

export default Hero;
