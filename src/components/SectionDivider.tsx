import React from 'react';
import { motion } from 'framer-motion';
import { SectionDividerProps } from './types';

const SectionDivider: React.FC<SectionDividerProps> = ({ flip = false }) => {
  return (
    <div className="relative py-8">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-green-400/20"></div>
      </div>
      <div className="relative flex justify-center">
        <motion.div 
          className={`w-8 h-8 bg-[#0a192f] border-2 border-green-400 rounded-full flex items-center justify-center ${
            flip ? 'rotate-45' : ''
          }`}
          whileHover={{ rotate: flip ? 90 : 45, scale: 1.2 }}
          transition={{ duration: 0.3 }}
        >
          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
        </motion.div>
      </div>
    </div>
  );
};

export default SectionDivider;