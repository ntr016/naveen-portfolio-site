

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  tech: string[];
  highlights: string[];
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, tech, highlights }) => {
  return (
    <motion.div
      className="bg-[#1a263a] p-6 rounded-lg border border-gray-700 hover:border-green-400/50 transition-all duration-300"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.05, y: -10 }}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <ArrowRight className="text-green-400" size={20} />
      </div>
      <p className="text-gray-300 mb-4 text-sm leading-relaxed">{description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {tech.map((item, i) => (
          <span key={i} className="text-xs bg-green-400/10 text-green-400 px-2 py-1 rounded border border-green-400/20">
            {item}
          </span>
        ))}
      </div>
      <div className="space-y-1">
        {highlights.map((highlight, i) => (
          <div key={i} className="flex items-center text-xs text-gray-200">
            <span className="text-green-400 mr-2">•</span>
            {highlight}
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default ProjectCard;