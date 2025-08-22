import React from "react";

const clients = Array.from({ length: 6 }).map((_, i) => ({
  name: `Client ${i + 1}`,
  icon: (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="16" fill="#E5E7EB" />
      <circle cx="32" cy="32" r="18" fill="#A3A3A3" />
      <text x="32" y="38" textAnchor="middle" fontSize="16" fill="#fff" fontFamily="sans-serif">{i + 1}</text>
    </svg>
  )
}));


const Clients = () => (
  <section id="clients" className="py-20 px-6">
    <h2 className="text-5xl font-extrabold text-center mb-12 font-sans tracking-tight text-apple-black drop-shadow-lg">Our Clients</h2>
    <div className="flex flex-wrap justify-center items-center gap-10 max-w-5xl mx-auto">
      {clients.map((client, idx) => (
        <div
          key={idx}
          className="relative rounded-3xl p-6 flex items-center justify-center border border-white/40 bg-white/30 backdrop-blur-xl shadow-xl overflow-hidden transition-all duration-300 ease-out hover:scale-[1.07] hover:shadow-2xl hover:border-apple-blue/60 group"
          style={{ boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.10), 0 1.5px 8px 0 rgba(0,0,0,0.04)' }}
        >
          {/* Iridescent border overlay */}
          <div className="pointer-events-none absolute -inset-0.5 rounded-3xl border-2 border-transparent group-hover:border-apple-blue/60 group-hover:shadow-[0_0_24px_2px_rgba(0,176,255,0.15)] animate-iridescent-border" />
          {/* Glossy highlight overlay */}
          <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[80%] h-1/3 rounded-t-3xl bg-white/60 blur-[2px] opacity-60" style={{ WebkitMaskImage: 'linear-gradient(to bottom, white 60%, transparent 100%)', maskImage: 'linear-gradient(to bottom, white 60%, transparent 100%)' }} />
          {/* Soft floating effect */}
          {client.icon}
        </div>
      ))}
    </div>
  </section>
);

export default Clients;
