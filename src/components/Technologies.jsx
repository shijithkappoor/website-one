import React from "react";

const technologies = Array.from({ length: 3 }).map((_, i) => ({
  name: `Tech ${i + 1}`,
  desc: "Description placeholder."
}));

const Technologies = () => (
  <section id="technologies" className="py-16">
    <h2 className="text-4xl font-bold text-apple-black text-center mb-12 font-sans">Technologies</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-6">
      {technologies.map((tech) => (
  <div key={tech.name} className="bg-white/30 backdrop-blur-lg border border-white/30 p-6 rounded-3xl shadow-subtle hover:scale-105 transition-transform duration-300 ease-out text-apple-darkGray font-sans">
          <h3 className="text-2xl font-bold mb-2 text-apple-black font-sans">{tech.name}</h3>
          <p className="text-apple-darkGray font-sans">{tech.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Technologies;
