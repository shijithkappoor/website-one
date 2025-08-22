import React from "react";

const team = Array.from({ length: 3 }).map((_, i) => ({
  name: `Member ${i + 1}`,
  role: "Role Placeholder",
}));

const Team = () => (
  <section id="team" className="py-16 px-6">
    <h2 className="text-4xl font-bold text-apple-black text-center mb-12 font-sans">Our Team</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
      {team.map((member, i) => (
        <div key={i} className="bg-white/30 backdrop-blur-lg border border-white/30 rounded-3xl shadow-subtle p-8 flex flex-col items-center font-sans hover:scale-105 transition-transform duration-300 ease-out">
          <div className="w-20 h-20 rounded-full bg-apple-gray flex items-center justify-center mb-4">
            <svg width= "40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="20" r="20" fill="#A3A3A3" />
              <rect x="10" y="25" width="20" height="8" rx="4" fill="#E5E7EB" />
              <circle cx="20" cy="16" r="6" fill="#E5E7EB" />
            </svg>
          </div>
          <span className="text-xl font-bold text-apple-black mb-1">{member.name}</span>
          <span className="text-apple-darkGray">{member.role}</span>
        </div>
      ))}
    </div>
  </section>
);

export default Team;
