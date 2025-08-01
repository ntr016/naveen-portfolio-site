const Footer = () => {
  return (
    <footer className="bg-[#112240] text-center py-6 mt-auto text-gray-400">
      <p className="text-sm">
        © {new Date().getFullYear()} Naveen Raja • 
        <a href="mailto:naveentr016@gmail.com" className="text-green-400 ml-1 hover:underline">Email</a> • 
        <a href="https://www.linkedin.com/in/naveen-raja-b0592a15" target="_blank" rel="noreferrer" className="text-green-400 ml-1 hover:underline">LinkedIn</a>
      </p>
    </footer>
  );
};

export default Footer;
