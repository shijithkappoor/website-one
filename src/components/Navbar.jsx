
const navLinks = [
  { label: "Home", id: "home" },
  { label: "Stats", id: "stats" },
  { label: "Design Studio", id: "designstudio" },
  { label: "Team", id: "team" },
  { label: "Clients", id: "clients" },
  { label: "Contact", id: "contact" },
];

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
};

const Navbar = () => (
  <nav className="fixed top-0 w-full bg-white/10 backdrop-blur-lg shadow-subtle py-4 px-8 z-50 flex justify-between items-center rounded-b-2xl font-sans">
  <div className="text-2xl font-bold text-apple-black">S0meTh!ng</div>
    <div className="flex gap-8">
      {navLinks.map((link) => (
        <a
          key={link.id}
          href={`#${link.id}`}
          className="text-apple-darkGray font-medium hover:text-apple-black transition-colors duration-300 ease-in-out"
          onMouseEnter={() => scrollToSection(link.id)}
        >
          {link.label}
        </a>
      ))}
    </div>
  </nav>
);

export default Navbar;
