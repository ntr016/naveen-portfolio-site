import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <motion.section
      id="contact"
      className="py-20 px-6 bg-gradient-to-b from-[#0a192f] to-[#112240]"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <div className="max-w-2xl mx-auto text-center">
        <motion.h2
          className="text-3xl font-bold mb-8 text-green-400"
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          Get In Touch
        </motion.h2>
        <motion.p
          className="text-gray-300 mb-8 leading-relaxed"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          I'm always interested in discussing new opportunities, challenging projects, or just connecting with fellow engineers. Whether you have a question about test automation, DevOps, or want to collaborate, feel free to reach out!
        </motion.p>
        <motion.div
          className="flex justify-center space-x-6 mb-8"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <motion.a
            href="mailto:naveenraja.test@gmail.com"
            className="text-white hover:text-green-400 transition-colors"
            whileHover={{ scale: 1.2, y: -2 }}
          >
            <Mail size={28} />
          </motion.a>
          <motion.a
            href="https://github.com/ntr016"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-green-400 transition-colors"
            whileHover={{ scale: 1.2, y: -2 }}
          >
            <Github size={28} />
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/naveenraja/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-green-400 transition-colors"
            whileHover={{ scale: 1.2, y: -2 }}
          >
            <Linkedin size={28} />
          </motion.a>
        </motion.div>
        <motion.a
          href="mailto:naveenraja.test@gmail.com"
          className="inline-block px-8 py-4 border-2 border-green-400 text-green-400 rounded-lg hover:bg-green-400/10 transition-all duration-300"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          whileHover={{ scale: 1.05 }}
        >
          Say Hello
        </motion.a>
      </div>
    </motion.section>
  );
};

export default Contact;