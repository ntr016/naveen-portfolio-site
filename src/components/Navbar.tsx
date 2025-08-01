const Navbar = () => {
  return (
    <nav className="fixed w-full bg-[#112240]/80 backdrop-blur-md text-gray-300 shadow z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" className="text-xl font-bold text-green-400">
          Naveen Raja
        </a>
        <div className="space-x-6 hidden md:flex">
          <a href="#about" className="hover:text-green-300 transition-colors">About</a>
          <a href="#experience" className="hover:text-green-300 transition-colors">Experience</a>
          <a href="#projects" className="hover:text-green-300 transition-colors">Projects</a>
          <a href="#contact" className="hover:text-green-300 transition-colors">Contact</a>
        </div>
        <button className="md:hidden text-green-400">☰</button>
      </div>
    </nav>
  );
};

export default Navbar;
