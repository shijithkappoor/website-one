import React from "react";

const team = [
  { name: "Alex", role: "Lead Designer", avatar: "https://randomuser.me/api/portraits/men/32.jpg" },
  { name: "Sam", role: "Frontend Developer", avatar: "https://randomuser.me/api/portraits/men/45.jpg" },
  { name: "Jamie", role: "Product Manager", avatar: "https://randomuser.me/api/portraits/women/65.jpg" },
];

const About = () => (
  <section id="about" className="py-16">
    <h2 className="text-4xl font-bold text-white text-center mb-12">About Us</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-6">
      {team.map((member) => (
        <div key={member.name} className="bg-white/25 backdrop-blur-lg p-6 rounded-3xl shadow-md flex flex-col items-center text-gray-100 hover:shadow-xl transition">
          <img src={member.avatar} alt={member.name} className="w-24 h-24 rounded-full mb-4 shadow-md" />
          <h3 className="text-xl font-bold mb-1">{member.name}</h3>
          <p className="text-gray-200">{member.role}</p>
        </div>
      ))}
    </div>
  </section>
);

export default About;
