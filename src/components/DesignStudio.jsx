import React from "react";

const groups = [
  ["Videography", "Photography", "Live Streaming", "Event Management"],
  ["Branding", "Graphic Design", "3D Animations", "3D Modelling", "2D Drawings"],
  ["Print Services", "Social Media Marketing", "SEO"],
];

const DesignStudio = () => (
  <section id="designstudio" className="py-16 px-6">
    <h2 className="text-4xl font-bold text-apple-black text-center mb-12 font-sans">Design Studio Services</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
      {groups.map((group, idx) => (
        <div key={idx} className="bg-white/30 backdrop-blur-lg border border-white/30 rounded-3xl shadow-subtle p-8 flex flex-col gap-4 font-sans hover:scale-105 transition-transform duration-300 ease-out">
          {group.map((service) => (
            <span key={service} className="text-apple-black text-lg font-medium">{service}</span>
          ))}
        </div>
      ))}
    </div>
  </section>
);

export default DesignStudio;
