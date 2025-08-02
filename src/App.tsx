import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import ScrollToTop from './components/ScrollToTop';
import SectionDivider from './components/SectionDivider';
import Hero from './components/Hero';
import About from './components/About';
import ExperienceSection from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#0a192f] text-[#ccd6f6] font-sans">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <Hero />
      <SectionDivider />
      <About />
      <SectionDivider flip />
      <ExperienceSection />
      <SectionDivider />
      <Projects />
      <SectionDivider flip />
      <Contact />
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default App;
// import React, { useState, useEffect } from 'react';
// import { motion, Variants } from 'framer-motion';
// import { Menu, X, ChevronUp, Github, Linkedin, Mail, ExternalLink, ArrowRight } from 'lucide-react';

// // Navigation Component
// type NavigationProps = {
//   activeSection: string;
//   setActiveSection: (section: string) => void;
// };

// const Navigation: React.FC<NavigationProps> = ({ activeSection, setActiveSection }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   const navItems = [
//     { id: 'home', label: 'Home' },
//     { id: 'about', label: 'About' },
//     { id: 'experience', label: 'Experience' },
//     { id: 'projects', label: 'Projects' },
//     { id: 'contact', label: 'Contact' }
//   ];

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 50);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const scrollToSection = (sectionId: string) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       element.scrollIntoView({ behavior: 'smooth', block: 'start' });
//       setActiveSection(sectionId);
//       setIsOpen(false);
//     }
//   };

//   return (
//     <motion.nav
//       className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//         scrolled ? 'bg-[#0a192f]/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
//       }`}
//       initial={{ y: -100 }}
//       animate={{ y: 0 }}
//       transition={{ duration: 0.5 }}
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           <motion.div 
//             className="text-xl font-bold text-green-400"
//             whileHover={{ scale: 1.05 }}
//           >
//             NR
//           </motion.div>
          
//           {/* Desktop Navigation */}
//           <div className="hidden md:flex space-x-8">
//             {navItems.map((item, index) => (
//               <motion.button
//                 key={item.id}
//                 onClick={() => scrollToSection(item.id)}
//                 className={`text-sm font-medium transition-colors duration-200 hover:text-green-400 ${
//                   activeSection === item.id ? 'text-green-400' : 'text-gray-300'
//                 }`}
//                 whileHover={{ y: -2 }}
//                 initial={{ opacity: 0, y: -20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.1 }}
//               >
//                 {item.label}
//               </motion.button>
//             ))}
//           </div>

//           {/* Mobile menu button */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="text-gray-300 hover:text-green-400"
//             >
//               {isOpen ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Navigation */}
//         {isOpen && (
//           <motion.div 
//             className="md:hidden bg-[#0a192f]/95 backdrop-blur-sm rounded-lg m-4"
//             initial={{ opacity: 0, scale: 0.95 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.2 }}
//           >
//             <div className="px-2 pt-2 pb-3 space-y-1">
//               {navItems.map((item) => (
//                 <button
//                   key={item.id}
//                   onClick={() => scrollToSection(item.id)}
//                   className={`block w-full text-left px-3 py-2 text-base font-medium transition-colors duration-200 hover:text-green-400 rounded ${
//                     activeSection === item.id ? 'text-green-400 bg-green-400/10' : 'text-gray-300'
//                   }`}
//                 >
//                   {item.label}
//                 </button>
//               ))}
//             </div>
//           </motion.div>
//         )}
//       </div>
//     </motion.nav>
//   );
// };

// // Scroll to Top Button
// const ScrollToTop = () => {
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setVisible(window.scrollY > 300);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   return (
//     <motion.button
//       onClick={scrollToTop}
//       className={`fixed bottom-8 right-8 z-40 p-3 bg-green-400 text-[#0a192f] rounded-full shadow-lg transition-all duration-300 hover:bg-green-500 ${
//         visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
//       }`}
//       whileHover={{ scale: 1.1 }}
//       whileTap={{ scale: 0.9 }}
//     >
//       <ChevronUp size={24} />
//     </motion.button>
//   );
// };

// // Enhanced Section Divider
// const SectionDivider = ({ flip = false }) => {
//   return (
//     <div className="relative py-8">
//       <div className="absolute inset-0 flex items-center">
//         <div className="w-full border-t border-green-400/20"></div>
//       </div>
//       <div className="relative flex justify-center">
//         <motion.div 
//           className={`w-8 h-8 bg-[#0a192f] border-2 border-green-400 rounded-full flex items-center justify-center ${
//             flip ? 'rotate-45' : ''
//           }`}
//           whileHover={{ rotate: flip ? 90 : 45, scale: 1.2 }}
//           transition={{ duration: 0.3 }}
//         >
//           <div className="w-2 h-2 bg-green-400 rounded-full"></div>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// // Enhanced Hero Section
// const Hero = () => {
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//         delayChildren: 0.3,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//     },
//   };

//   const fadeInVariants = {
//     hidden: { opacity: 0, x: -20 },
//     visible: {
//       opacity: 1,
//       x: 0,
//     },
//   };

//   return (
//     <motion.section
//       id="home"
//       className="relative min-h-screen text-left overflow-hidden bg-gradient-to-b from-[#0a192f] via-[#0d1b2a] to-[#112240] scroll-mt-24"
//       initial="hidden"
//       animate="visible"
//       variants={containerVariants}
//       transition={{ duration: 0.5, ease: "easeOut" }}
//     >
//       {/* Animated background elements */}
//       <motion.div
//         className="absolute top-20 right-[10%] w-72 h-72 bg-emerald-400/20 rounded-full mix-blend-multiply filter blur-3xl"
//         animate={{
//           scale: [1, 1.2, 1],
//           opacity: [0.3, 0.2, 0.3],
//         }}
//         transition={{
//           duration: 8,
//           repeat: Infinity,
//           ease: "easeInOut",
//         }}
//       />
//       <motion.div
//         className="absolute -top-20 right-[30%] w-96 h-96 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl"
//         animate={{
//           scale: [1.2, 1, 1.2],
//           opacity: [0.2, 0.3, 0.2],
//         }}
//         transition={{
//           duration: 10,
//           repeat: Infinity,
//           ease: "easeInOut",
//           delay: 1,
//         }}
//       />
//       <motion.div
//         className="absolute -bottom-32 left-[20%] w-[500px] h-[500px] bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl"
//         animate={{
//           scale: [1, 1.1, 1],
//           opacity: [0.3, 0.2, 0.3],
//         }}
//         transition={{
//           duration: 12,
//           repeat: Infinity,
//           ease: "easeInOut",
//           delay: 2,
//         }}
//       />

//       <div className="relative z-10 px-6 lg:px-24 pt-24 max-w-7xl mx-auto">
//         <motion.h1
//           className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-2"
//           variants={itemVariants}
//         >
//           Naveen Raja
//         </motion.h1>

//         <motion.h2
//           className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-green-400 mb-4"
//           variants={itemVariants}
//         >
//           Senior SDET • DevOps Engineer
//         </motion.h2>

//         <motion.p
//           className="text-gray-300 max-w-2xl mb-4 text-lg"
//           variants={itemVariants}
//         >
//           I build test frameworks for air traffic control & finance.
//         </motion.p>
        
//         <motion.p
//           className="text-gray-300 max-w-2xl mb-8 text-lg"
//           variants={itemVariants}
//         >
//           Passionate about automation, DevOps, and quality at scale.
//         </motion.p>

//         <motion.div
//           className="mt-12 flex flex-col space-y-4 text-base text-gray-300 font-medium lg:ml-8"
//           variants={containerVariants}
//         >
//           {["about", "experience", "projects"].map((id, index) => (
//             <motion.a
//               key={id}
//               href={`#${id}`}
//               className="relative group pl-6 w-fit"
//               variants={fadeInVariants}
//               custom={index}
//               whileHover={{ x: 10, color: "#10b981" }}
//               transition={{ duration: 0.2, ease: "easeInOut" }}
//             >
//               <motion.span
//                 className="absolute left-0 top-1/2 h-[1px] bg-green-400"
//                 initial={{ width: 0 }}
//                 whileHover={{ width: "24px" }}
//                 animate={{ width: "16px" }}
//                 transition={{ duration: 0.3 }}
//               />
//               <span className="group-hover:text-green-400 transition-colors duration-200 capitalize">
//                 {id}
//               </span>
//             </motion.a>
//           ))}
//         </motion.div>

//         {/* Contact icons */}
//         <motion.div
//           className="mt-12 flex items-center space-x-6 text-gray-300 text-xl"
//           variants={containerVariants}
//         >
//           <motion.a
//             href="mailto:naveenraja.test@gmail.com"
//             className="hover:text-green-400 transition-colors"
//             aria-label="Email"
//             whileHover={{ scale: 1.2, y: -2 }}
//           >
//             <Mail size={24} />
//           </motion.a>
//           <motion.a
//             href="https://github.com/ntr016"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="hover:text-green-400 transition-colors"
//             aria-label="GitHub"
//             whileHover={{ scale: 1.2, y: -2 }}
//           >
//             <Github size={24} />
//           </motion.a>
//           <motion.a
//             href="https://www.linkedin.com/in/naveenraja/"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="hover:text-green-400 transition-colors"
//             aria-label="LinkedIn"
//             whileHover={{ scale: 1.2, y: -2 }}
//           >
//             <Linkedin size={24} />
//           </motion.a>
//         </motion.div>
//       </div>
      
//       {/* Decorative SVG wave transition */}
//       <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] rotate-180">
//         <svg
//           className="relative block w-[calc(150%+1.3px)] h-[100px]"
//           xmlns="http://www.w3.org/2000/svg"
//           viewBox="0 0 500 150"
//           preserveAspectRatio="none"
//         >
//           <path
//             d="M0.00,49.98 C150.00,150.00 349.68,-49.98 500.00,49.98 L500.00,150.00 L0.00,150.00 Z"
//             style={{ stroke: "none", fill: "#10b981" }}
//           />
//         </svg>
//       </div>
//     </motion.section>
//   );
// };

// // Enhanced About Section
// const About = () => {
//   const skills = [
//     { name: 'Python', url: 'https://www.python.org/' },
//     { name: 'Java', url: 'https://www.oracle.com/java/' },
//     { name: 'Playwright', url: 'https://playwright.dev/' },
//     { name: 'Selenium', url: 'https://www.selenium.dev/' },
//     { name: 'Docker', url: 'https://www.docker.com/' },
//     { name: 'Cypress', url: 'https://www.cypress.io/' },
//     { name: 'Jenkins', url: 'https://www.jenkins.io/' },
//     { name: 'AWS', url: 'https://aws.amazon.com/' },
//     { name: 'CI/CD', url: 'https://www.redhat.com/en/topics/devops/what-is-ci-cd' },
//     { name: 'Performance Testing', url: 'https://www.blazemeter.com/blog/performance-testing' },
//     { name: 'API Testing', url: 'https://www.postman.com/api-platform/api-testing/' },
//     { name: 'BDD/TDD', url: 'https://www.browserstack.com/guide/bdd-vs-tdd' }
//   ];

//   return (
//     <motion.section
//       id="about"
//       className="relative min-h-screen bg-gradient-to-b from-[#0a192f] to-[#112240] py-16 px-6 text-left"
//       initial={{ opacity: 0 }}
//       whileInView={{ opacity: 1 }}
//       viewport={{ once: true }}
//       transition={{ duration: 1 }}
//     >
//       <div className="max-w-4xl mx-auto">
//         <motion.h2
//           className="text-3xl font-bold text-green-400 mb-8"
//           initial={{ x: -100, opacity: 0 }}
//           whileInView={{ x: 0, opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 1 }}
//         >
//           About Me
//         </motion.h2>
//         <motion.p
//           className="text-gray-300 mb-6 text-lg leading-relaxed"
//           initial={{ y: 50, opacity: 0 }}
//           whileInView={{ y: 0, opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 1, delay: 0.2 }}
//         >
//           I'm an ISTQB Advanced-certified Senior Software Development Engineer in Test with over six years of experience building test automation frameworks and DevOps solutions for mission-critical aerospace and financial systems.
//         </motion.p>
//         <motion.p
//           className="text-gray-300 mb-10 text-lg leading-relaxed"
//           initial={{ y: 50, opacity: 0 }}
//           whileInView={{ y: 0, opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 1, delay: 0.4 }}
//         >
//           My strength lies in designing scalable automation architectures with Python and Java, implementing CI/CD workflows, and ensuring quality at every stage through rigorous performance and API validation. I bring leadership and strategy from a Master's in Engineering Management, driving collaboration across Agile teams. I'm exceptionally skilled at the below.
//         </motion.p>
//         <motion.div
//           className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm text-gray-300 font-medium"
//           initial={{ scale: 0.8, opacity: 0 }}
//           whileInView={{ scale: 1, opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 1, delay: 0.6 }}
//         >
//           {skills.map((skill, index) => (
//             <motion.a
//               key={skill.name}
//               href={skill.url}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="bg-[#1a263a] py-2 px-4 text-center transition-all duration-300 hover:-translate-y-1 hover:bg-green-500/20 rounded-lg border border-transparent hover:border-green-400/30"
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.1 }}
//               whileHover={{ scale: 1.05 }}
//             >
//               {skill.name}
//             </motion.a>
//           ))}
//         </motion.div>
//       </div>
//     </motion.section>
//   );
// };

// // Enhanced Experience Section
// const Experience = () => {
//   const experiences = [
//     {
//       company: 'Capgemini Engineering',
//       period: 'Oct 2022 – Present · Bath, UK',
//       achievements: [
//         'Architected a scalable Python-based test automation framework supporting 500+ test cases.',
//         'Achieved 40% efficiency improvement for safety-critical ATC systems.',
//         'Developed high-integrity test oracles with 99.8% validation accuracy.',
//         'Built robust Docker-based test environments with isolated networking and dependencies.',
//         'Integrated automation into CI/CD pipelines using Jenkins and Bamboo for zero-downtime deployments.',
//         'Developed REST API test suites using pytest and requests with 99.9% uptime validation.',
//         'Implemented full-spectrum automation: functional, regression, smoke, and integration testing.',
//         'Created bidirectional traceability matrices for 100% requirements coverage.'
//       ]
//     },
//     {
//       company: 'Infosys',
//       period: 'May 2018 – June 2021 · Chennai, India',
//       achievements: [
//         'Developed Java-based automation framework using Selenium, Cucumber, and Maven for Citi\'s $2B+ daily liquidity platform.',
//         'Automated workflows across cash pooling, account reconciliation, and real-time reporting.',
//         'Covered UI, API (REST Assured), and database validation with Oracle SQL and JDBC.',
//         'Designed reusable libraries supporting both BDD and TDD to reduce test development time by 50%.',
//         'Led shift-left testing practices and defect triage using JIRA and ALM.',
//         'Maintained full regulatory compliance with audit-ready traceability documentation.'
//       ]
//     }
//   ];

//   return (
//     <motion.section
//       id="experience"
//       className="relative min-h-screen bg-gradient-to-b from-[#0a192f] to-[#112240] py-16 px-6 text-left"
//       initial={{ opacity: 0 }}
//       whileInView={{ opacity: 1 }}
//       viewport={{ once: true }}
//       transition={{ duration: 1 }}
//     >
//       <div className="max-w-4xl mx-auto">
//         <motion.h2
//           className="text-3xl font-bold text-green-400 mb-8"
//           initial={{ x: -100, opacity: 0 }}
//           whileInView={{ x: 0, opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 1 }}
//         >
//           Experience
//         </motion.h2>
//         <motion.div
//           className="space-y-8"
//           initial={{ scale: 0.8, opacity: 0 }}
//           whileInView={{ scale: 1, opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 1, delay: 0.2 }}
//         >
//           {experiences.map((exp, index) => (
//             <motion.div
//               key={index}
//               className="bg-[#1a263a] p-6 rounded-lg shadow hover:shadow-xl transition-all duration-300 border border-transparent hover:border-green-400/30"
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.2 }}
//               whileHover={{ scale: 1.02 }}
//             >
//               <h3 className="text-xl font-semibold text-white">{exp.company}</h3>
//               <p className="text-sm text-gray-300 mb-4">{exp.period}</p>
//               <ul className="list-disc list-inside text-gray-200 text-sm space-y-2">
//                 {exp.achievements.map((achievement, i) => (
//                   <motion.li
//                     key={i}
//                     initial={{ opacity: 0, x: -20 }}
//                     whileInView={{ opacity: 1, x: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ delay: (index * 0.2) + (i * 0.1) }}
//                   >
//                     {achievement}
//                   </motion.li>
//                 ))}
//               </ul>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </motion.section>
//   );
// };

// // Enhanced Projects Section
// const Projects = () => {
//   const projects = [
//     {
//       title: 'ATC Test Automation Framework',
//       description: 'Scalable Python-based framework for air traffic control systems with 500+ automated test cases, achieving 99.8% validation accuracy for safety-critical operations.',
//       tech: ['Python', 'pytest', 'Docker', 'Jenkins'],
//       highlights: ['500+ test cases', '99.8% accuracy', '40% efficiency gain']
//     },
//     {
//       title: 'Banking Platform Test Suite',
//       description: 'Comprehensive Java automation framework for Citi\'s $2B+ daily liquidity platform covering UI, API, and database testing with full regulatory compliance.',
//       tech: ['Java', 'Selenium', 'REST Assured', 'Oracle SQL'],
//       highlights: ['$2B+ platform', '50% dev time reduction', 'Regulatory compliant']
//     },
//     {
//       title: 'CI/CD Pipeline Integration',
//       description: 'End-to-end DevOps solution integrating test automation with Jenkins and Bamboo for zero-downtime deployments and continuous quality assurance.',
//       tech: ['Jenkins', 'Bamboo', 'Docker', 'AWS'],
//       highlights: ['Zero downtime', 'Full automation', 'Cloud integration']
//     }
//   ];

//   return (
//     <motion.section
//       id="projects"
//       className="py-20 px-6 bg-gradient-to-b from-[#112240] to-[#0a192f]"
//       initial={{ opacity: 0 }}
//       whileInView={{ opacity: 1 }}
//       viewport={{ once: true }}
//       transition={{ duration: 1 }}
//     >
//       <div className="max-w-6xl mx-auto">
//         <motion.h2
//           className="text-3xl font-bold mb-16 text-center text-green-400"
//           initial={{ y: -50, opacity: 0 }}
//           whileInView={{ y: 0, opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 1 }}
//         >
//           Featured Projects
//         </motion.h2>
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {projects.map((project, index) => (
//             <motion.div
//               key={index}
//               className="bg-[#1a263a] p-6 rounded-lg border border-gray-700 hover:border-green-400/50 transition-all duration-300"
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.2 }}
//               whileHover={{ scale: 1.05, y: -10 }}
//             >
//               <div className="flex justify-between items-start mb-4">
//                 <h3 className="text-xl font-semibold text-white">{project.title}</h3>
//                 <ArrowRight className="text-green-400" size={20} />
//               </div>
//               <p className="text-gray-300 mb-4 text-sm leading-relaxed">{project.description}</p>
//               <div className="flex flex-wrap gap-2 mb-4">
//                 {project.tech.map((tech, i) => (
//                   <span key={i} className="text-xs bg-green-400/10 text-green-400 px-2 py-1 rounded border border-green-400/20">
//                     {tech}
//                   </span>
//                 ))}
//               </div>
//               <div className="space-y-1">
//                 {project.highlights.map((highlight, i) => (
//                   <div key={i} className="flex items-center text-xs text-gray-200">
//                     <span className="text-green-400 mr-2">•</span>
//                     {highlight}
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </motion.section>
//   );
// };

// // Enhanced Contact Section
// const Contact = () => {
//   return (
//     <motion.section
//       id="contact"
//       className="py-20 px-6 bg-gradient-to-b from-[#0a192f] to-[#112240]"
//       initial={{ opacity: 0 }}
//       whileInView={{ opacity: 1 }}
//       viewport={{ once: true }}
//       transition={{ duration: 1 }}
//     >
//       <div className="max-w-2xl mx-auto text-center">
//         <motion.h2
//           className="text-3xl font-bold mb-8 text-green-400"
//           initial={{ y: -50, opacity: 0 }}
//           whileInView={{ y: 0, opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 1 }}
//         >
//           Get In Touch
//         </motion.h2>
//         <motion.p
//           className="text-gray-300 mb-8 leading-relaxed"
//           initial={{ y: 30, opacity: 0 }}
//           whileInView={{ y: 0, opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 1, delay: 0.2 }}
//         >
//           I'm always interested in discussing new opportunities, challenging projects, or just connecting with fellow engineers. Whether you have a question about test automation, DevOps, or want to collaborate, feel free to reach out!
//         </motion.p>
//         <motion.div
//           className="flex justify-center space-x-6 mb-8"
//           initial={{ scale: 0.8, opacity: 0 }}
//           whileInView={{ scale: 1, opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 1, delay: 0.4 }}
//         >
//           <motion.a
//             href="mailto:naveenraja.test@gmail.com"
//             className="text-white hover:text-green-400 transition-colors"
//             whileHover={{ scale: 1.2, y: -2 }}
//           >
//             <Mail size={28} />
//           </motion.a>
//           <motion.a
//             href="https://github.com/ntr016"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-white hover:text-green-400 transition-colors"
//             whileHover={{ scale: 1.2, y: -2 }}
//           >
//             <Github size={28} />
//           </motion.a>
//           <motion.a
//             href="https://www.linkedin.com/in/naveenraja/"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-white hover:text-green-400 transition-colors"
//             whileHover={{ scale: 1.2, y: -2 }}
//           >
//             <Linkedin size={28} />
//           </motion.a>
//         </motion.div>
//         <motion.a
//           href="mailto:naveenraja.test@gmail.com"
//           className="inline-block px-8 py-4 border-2 border-green-400 text-green-400 rounded-lg hover:bg-green-400/10 transition-all duration-300"
//           initial={{ y: 30, opacity: 0 }}
//           whileInView={{ y: 0, opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 1, delay: 0.6 }}
//           whileHover={{ scale: 1.05 }}
//         >
//           Say Hello
//         </motion.a>
//       </div>
//     </motion.section>
//   );
// };

// // Footer
// const Footer = () => {
//   return (
//     <motion.footer
//       className="py-8 px-6 border-t border-gray-700"
//       initial={{ opacity: 0 }}
//       whileInView={{ opacity: 1 }}
//       viewport={{ once: true }}
//       transition={{ duration: 1 }}
//     >
//       <div className="max-w-6xl mx-auto text-center">
//         <p className="text-gray-300 text-sm">
//           Built with React, Framer Motion & Tailwind CSS. © 2024 Naveen Raja
//         </p>
//       </div>
//     </motion.footer>
//   );
// };

// // Main App Component
// const App = () => {
//   const [activeSection, setActiveSection] = useState('home');

//   useEffect(() => {
//     const handleScroll = () => {
//       const sections = ['home', 'about', 'experience', 'projects', 'contact'];
//       const scrollPosition = window.scrollY + 100;

//       sections.forEach((section) => {
//         const element = document.getElementById(section);
//         if (element) {
//           const { offsetTop, offsetHeight } = element;
//           if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
//             setActiveSection(section);
//           }
//         }
//       });
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   return (
//     <div className="bg-[#0a192f] text-[#ccd6f6] font-sans">
//       <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
//       <Hero />
//       <SectionDivider />
//       <About />
//       <SectionDivider flip />
//       <Experience />
//       <SectionDivider />
//       <Projects />
//       <SectionDivider flip />
//       <Contact />
//       <Footer />
//       <ScrollToTop />
//     </div>
//   );
// };

// export default App;