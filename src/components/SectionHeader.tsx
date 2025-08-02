

import React from 'react';
import { motion } from 'framer-motion';

type SectionHeaderProps = {
  title: string;
};

const SectionHeader: React.FC<SectionHeaderProps> = ({ title }) => {
  return (
    <motion.div
      className="mb-12"
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-3xl font-bold text-green-400 relative pl-8">
        <span className="absolute left-0 top-1/2 w-6 h-1 bg-green-400 transform -translate-y-1/2" />
        {title}
      </h2>
    </motion.div>
  );
};

export default SectionHeader;