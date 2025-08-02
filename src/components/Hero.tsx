import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin } from 'lucide-react';

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const fadeInVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
    },
  };

  return (
    <motion.section
      id="home"
      className="relative min-h-screen text-left overflow-hidden bg-gradient-to-b from-[#0a192f] via-[#0d1b2a] to-[#112240] scroll-mt-24"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Animated background elements */}
      <motion.div
        className="absolute top-20 right-[10%] w-72 h-72 bg-emerald-400/20 rounded-full mix-blend-multiply filter blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.2, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute -top-20 right-[30%] w-96 h-96 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
      <motion.div
        className="absolute -bottom-32 left-[20%] w-[500px] h-[500px] bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.2, 0.3],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      <div className="relative z-10 px-6 lg:px-24 pt-24 max-w-7xl mx-auto">
        <motion.h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-2"
          variants={itemVariants}
        >
          Naveen Raja
        </motion.h1>

        <motion.h2
          className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-green-400 mb-4"
          variants={itemVariants}
        >
          Senior SDET • DevOps Engineer
        </motion.h2>

        <motion.p
          className="text-gray-300 max-w-2xl mb-4 text-lg"
          variants={itemVariants}
        >
          I build test frameworks for air traffic control & finance.
        </motion.p>
        
        <motion.p
          className="text-gray-300 max-w-2xl mb-8 text-lg"
          variants={itemVariants}
        >
          Passionate about automation, DevOps, and quality at scale.
        </motion.p>

        <motion.div
          className="mt-12 flex flex-col space-y-4 text-base text-gray-300 font-medium lg:ml-8"
          variants={containerVariants}
        >
          {["about", "experience", "projects"].map((id, index) => (
            <motion.a
              key={id}
              href={`#${id}`}
              className="relative group pl-6 w-fit"
              variants={fadeInVariants}
              custom={index}
              whileHover={{ x: 10, color: "#10b981" }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
            >
              <motion.span
                className="absolute left-0 top-1/2 h-[1px] bg-green-400"
                initial={{ width: 0 }}
                whileHover={{ width: "24px" }}
                animate={{ width: "16px" }}
                transition={{ duration: 0.3 }}
              />
              <span className="group-hover:text-green-400 transition-colors duration-200 capitalize">
                {id}
              </span>
            </motion.a>
          ))}
        </motion.div>

        {/* Contact icons */}
        <motion.div
          className="mt-12 flex items-center space-x-6 text-gray-300 text-xl"
          variants={containerVariants}
        >
          <motion.a
            href="mailto:naveenraja.test@gmail.com"
            className="hover:text-green-400 transition-colors"
            aria-label="Email"
            whileHover={{ scale: 1.2, y: -2 }}
          >
            <Mail size={24} />
          </motion.a>
          <motion.a
            href="https://github.com/ntr016"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-400 transition-colors"
            aria-label="GitHub"
            whileHover={{ scale: 1.2, y: -2 }}
          >
            <Github size={24} />
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/naveenraja/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-400 transition-colors"
            aria-label="LinkedIn"
            whileHover={{ scale: 1.2, y: -2 }}
          >
            <Linkedin size={24} />
          </motion.a>
        </motion.div>
      </div>
      
      {/* Decorative SVG wave transition */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] rotate-180">
        <svg
          className="relative block w-[calc(150%+1.3px)] h-[100px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 500 150"
          preserveAspectRatio="none"
        >
          <path
            d="M0.00,49.98 C150.00,150.00 349.68,-49.98 500.00,49.98 L500.00,150.00 L0.00,150.00 Z"
            style={{ stroke: "none", fill: "#10b981" }}
          />
        </svg>
      </div>
    </motion.section>
  );
};

export default Hero;