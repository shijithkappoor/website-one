import React from "react";

const projects = [
  { title: "Glassmorphism UI Kit", desc: "A set of reusable glassmorphism components for React and Tailwind." },
  { title: "Eco Dashboard", desc: "A dashboard for tracking environmental impact and sustainability metrics." },
  { title: "Design Studio", desc: "A collaborative design tool for creative teams." },
];

const Projects = () => (
  <section id="projects" className="py-16">
    <h2 className="text-4xl font-bold text-white text-center mb-12">Projects</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 px-6">
      {projects.map((project) => (
        <div key={project.title} className="bg-white/30 backdrop-blur-md rounded-3xl shadow-lg overflow-hidden hover:scale-105 transition p-6">
          <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
          <p className="text-gray-200">{project.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;
