
const Contact = () => (
  <section id="contact" className="py-16">
    <h2 className="text-4xl font-bold text-apple-black text-center mb-12 font-sans">Contact</h2>
    <div className="max-w-lg mx-auto px-6 bg-white/70 backdrop-blur-lg border border-white/50 p-8 rounded-3xl shadow-subtle space-y-6 font-sans flex flex-col items-center">
      <span className="text-lg text-apple-black mb-2">Email us at</span>
  <a href="mailto:info@something.com" className="text-2xl font-bold text-apple-black underline hover:text-apple-darkGray transition-colors duration-300 ease-in-out">info@something.com</a>
    </div>
  </section>
);

export default Contact;
