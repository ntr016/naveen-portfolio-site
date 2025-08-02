import React from 'react';
import { motion } from 'framer-motion';
import { Experience } from './types';

const ExperienceSection: React.FC = () => {
  const experiences: Experience[] = [
    {
      company: 'Capgemini Engineering',
      period: 'Oct 2022 – Present · Bath, UK',
      achievements: [
        'Architected a scalable Python-based test automation framework supporting 500+ test cases.',
        'Achieved 40% efficiency improvement for safety-critical ATC systems.',
        'Developed high-integrity test oracles with 99.8% validation accuracy.',
        'Built robust Docker-based test environments with isolated networking and dependencies.',
        'Integrated automation into CI/CD pipelines using Jenkins and Bamboo for zero-downtime deployments.',
        'Developed REST API test suites using pytest and requests with 99.9% uptime validation.',
        'Implemented full-spectrum automation: functional, regression, smoke, and integration testing.',
        'Created bidirectional traceability matrices for 100% requirements coverage.'
      ]
    },
    {
      company: 'Infosys',
      period: 'May 2018 – June 2021 · Chennai, India',
      achievements: [
        'Developed Java-based automation framework using Selenium, Cucumber, and Maven for Citi\'s $2B+ daily liquidity platform.',
        'Automated workflows across cash pooling, account reconciliation, and real-time reporting.',
        'Covered UI, API (REST Assured), and database validation with Oracle SQL and JDBC.',
        'Designed reusable libraries supporting both BDD and TDD to reduce test development time by 50%.',
        'Led shift-left testing practices and defect triage using JIRA and ALM.',
        'Maintained full regulatory compliance with audit-ready traceability documentation.'
      ]
    }
  ];

  return (
    <motion.section
      id="experience"
      className="relative min-h-screen bg-gradient-to-b from-[#0a192f] to-[#112240] py-16 px-6 text-left"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-3xl font-bold text-green-400 mb-8"
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          Experience
        </motion.h2>
        <motion.div
          className="space-y-8"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="bg-[#1a263a] p-6 rounded-lg shadow hover:shadow-xl transition-all duration-300 border border-transparent hover:border-green-400/30"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-xl font-semibold text-white">{exp.company}</h3>
              <p className="text-sm text-gray-300 mb-4">{exp.period}</p>
              <ul className="list-disc list-inside text-gray-200 text-sm space-y-2">
                {exp.achievements.map((achievement, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (index * 0.2) + (i * 0.1) }}
                  >
                    {achievement}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ExperienceSection;