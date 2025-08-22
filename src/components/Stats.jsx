import React from "react";

const stats = [
  { label: "Client & Employee Retention", value: "85%" },
  { label: "Projects Delivered", value: "25" },
  { label: "Campaign Clients", value: "12+" },
  { label: "Years in Business", value: "4+" },
  { label: "Talented Employees", value: "8" },
  { label: "Locations", value: "2" },
];

const Stats = () => (
  <section id="stats" className="py-12 px-6">
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-5xl mx-auto">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-white/30 backdrop-blur-lg border border-white/30 rounded-2xl shadow-subtle p-6 flex flex-col items-center hover:scale-105 transition-transform duration-300 ease-out">
          <span className="text-3xl font-bold text-apple-black font-sans mb-2">{stat.value}</span>
          <span className="text-sm text-apple-darkGray text-center font-sans">{stat.label}</span>
        </div>
      ))}
    </div>
  </section>
);

export default Stats;
