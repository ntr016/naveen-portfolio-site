import { motion } from "framer-motion";
const About = () => (
  <motion.section
    id="about"
    className="bg-[#0a192f] py-20 px-4 text-center"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
  >
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-green-400 mb-6">About Me</h2>
      <p className="text-gray-400 mb-6 text-lg">
        I’m an ISTQB Advanced-certified Senior Software Development Engineer in Test with over six years of experience delivering scalable automation frameworks and DevOps solutions for mission-critical applications in the aerospace and financial domains. I have a proven track record in building robust Python and Java-based frameworks, integrating CI/CD pipelines, and leading quality engineering initiatives that ensure compliance, reliability, and performance in high-stakes environments.
      </p>
      <p className="text-gray-400 mb-10 text-lg">
        With a strong foundation in test architecture, containerisation, API validation, and leadership gained from a Master’s in Engineering Management, I thrive in delivering measurable quality improvements while collaborating across cross-functional Agile teams.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm text-gray-300 font-medium">
        <span className="bg-[#112240] py-2 px-4 rounded shadow">Python</span>
        <span className="bg-[#112240] py-2 px-4 rounded shadow">Java</span>
        <span className="bg-[#112240] py-2 px-4 rounded shadow">Playwright</span>
        <span className="bg-[#112240] py-2 px-4 rounded shadow">Selenium</span>
        <span className="bg-[#112240] py-2 px-4 rounded shadow">Cypress</span>
        <span className="bg-[#112240] py-2 px-4 rounded shadow">Docker</span>
        <span className="bg-[#112240] py-2 px-4 rounded shadow">Jenkins</span>
        <span className="bg-[#112240] py-2 px-4 rounded shadow">AWS</span>
        <span className="bg-[#112240] py-2 px-4 rounded shadow">CI/CD</span>
        <span className="bg-[#112240] py-2 px-4 rounded shadow">BDD/TDD</span>
        <span className="bg-[#112240] py-2 px-4 rounded shadow">Performance Testing</span>
        <span className="bg-[#112240] py-2 px-4 rounded shadow">API Testing</span>
      </div>
    </div>
  </motion.section>
);

export default About;
