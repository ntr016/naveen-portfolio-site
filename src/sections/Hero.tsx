import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <motion.section
      id="home"
      className="pt-32 pb-20 px-6 text-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h1 className="text-5xl sm:text-6xl font-bold text-gray-100 mb-4">
        Hi, I’m <span className="text-green-400">Naveen Raja</span>.
      </h1>
      <p className="text-xl sm:text-2xl text-gray-400 max-w-2xl mx-auto mb-8 font-light">
        I’m a Senior SDET & DevOps Engineer specializing in building reliable automation frameworks and robust systems in ATC & Fintech domains.
      </p>
      <a
        href="#contact"
        className="inline-block px-6 py-3 bg-green-400 text-[#0a192f] font-semibold rounded hover:bg-green-300 transition"
      >
        Get In Touch
      </a>
    </motion.section>
  );
};

export default Hero;
