import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";

function App() {
  return (
    <div className="scroll-smooth bg-[#0a192f] text-gray-300 font-sans">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
