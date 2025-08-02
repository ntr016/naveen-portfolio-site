import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <motion.footer
      className="py-8 px-6 border-t border-gray-700"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-gray-300 text-sm">
          Built with React, Framer Motion & Tailwind CSS. © 2024 Naveen Raja
        </p>
      </div>
    </motion.footer>
  );
};

export default Footer;