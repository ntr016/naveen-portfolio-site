import React from 'react';
import { motion } from 'framer-motion';
import { Skill } from './types';

const About: React.FC = () => {
  const skills: Skill[] = [
    { name: 'Python', url: 'https://www.python.org/' },
    { name: 'Java', url: 'https://www.oracle.com/java/' },
    { name: 'Playwright', url: 'https://playwright.dev/' },
    { name: 'Selenium', url: 'https://www.selenium.dev/' },
    { name: 'Docker', url: 'https://www.docker.com/' },
    { name: 'Cypress', url: 'https://www.cypress.io/' },
    { name: 'Jenkins', url: 'https://www.jenkins.io/' },
    { name: 'AWS', url: 'https://aws.amazon.com/' },
    { name: 'CI/CD', url: 'https://www.redhat.com/en/topics/devops/what-is-ci-cd' },
    { name: 'Performance Testing', url: 'https://www.blazemeter.com/blog/performance-testing' },
    { name: 'API Testing', url: 'https://www.postman.com/api-platform/api-testing/' },
    { name: 'BDD/TDD', url: 'https://www.browserstack.com/guide/bdd-vs-tdd' }
  ];

  return (
    <motion.section
      id="about"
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
          About Me
        </motion.h2>
        <motion.p
          className="text-gray-300 mb-6 text-lg leading-relaxed"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          I'm an ISTQB Advanced-certified Senior Software Development Engineer in Test with over six years of experience building test automation frameworks and DevOps solutions for mission-critical aerospace and financial systems.
        </motion.p>
        <motion.p
          className="text-gray-300 mb-10 text-lg leading-relaxed"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          My strength lies in designing scalable automation architectures with Python and Java, implementing CI/CD workflows, and ensuring quality at every stage through rigorous performance and API validation. I bring leadership and strategy from a Master's in Engineering Management, driving collaboration across Agile teams. I'm exceptionally skilled at the below.
        </motion.p>
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm text-gray-300 font-medium"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          {skills.map((skill, index) => (
            <motion.a
              key={skill.name}
              href={skill.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1a263a] py-2 px-4 text-center transition-all duration-300 hover:-translate-y-1 hover:bg-green-500/20 rounded-lg border border-transparent hover:border-green-400/30"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              {skill.name}
            </motion.a>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;