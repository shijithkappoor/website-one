
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Stats from './components/Stats';
import DesignStudio from './components/DesignStudio';
import Team from './components/Team';
import Clients from './components/Clients';
import Contact from './components/Contact';


function App() {
  return (
    <div className="min-h-screen flex flex-col bg-apple-gray font-sans relative overflow-x-hidden">
      <div className="bg-iridescent pointer-events-none" aria-hidden="true" />
      <Navbar />
      <Hero />
      <Stats />
      <DesignStudio />
      <Team />
      <Clients />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
