import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Project } from './types';

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      title: 'ATC Test Automation Framework',
      description: 'Scalable Python-based framework for air traffic control systems with 500+ automated test cases, achieving 99.8% validation accuracy for safety-critical operations.',
      tech: ['Python', 'pytest', 'Docker', 'Jenkins'],
      highlights: ['500+ test cases', '99.8% accuracy', '40% efficiency gain']
    },
    {
      title: 'Banking Platform Test Suite',
      description: 'Comprehensive Java automation framework for Citi\'s $2B+ daily liquidity platform covering UI, API, and database testing with full regulatory compliance.',
      tech: ['Java', 'Selenium', 'REST Assured', 'Oracle SQL'],
      highlights: ['$2B+ platform', '50% dev time reduction', 'Regulatory compliant']
    },
    {
      title: 'CI/CD Pipeline Integration',
      description: 'End-to-end DevOps solution integrating test automation with Jenkins and Bamboo for zero-downtime deployments and continuous quality assurance.',
      tech: ['Jenkins', 'Bamboo', 'Docker', 'AWS'],
      highlights: ['Zero downtime', 'Full automation', 'Cloud integration']
    }
  ];

  return (
    <motion.section
      id="projects"
      className="py-20 px-6 bg-gradient-to-b from-[#112240] to-[#0a192f]"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl font-bold mb-16 text-center text-green-400"
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          Featured Projects
        </motion.h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-[#1a263a] p-6 rounded-lg border border-gray-700 hover:border-green-400/50 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.05, y: -10 }}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <ArrowRight className="text-green-400" size={20} />
              </div>
              <p className="text-gray-300 mb-4 text-sm leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span key={i} className="text-xs bg-green-400/10 text-green-400 px-2 py-1 rounded border border-green-400/20">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="space-y-1">
                {project.highlights.map((highlight, i) => (
                  <div key={i} className="flex items-center text-xs text-gray-200">
                    <span className="text-green-400 mr-2">•</span>
                    {highlight}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Projects;