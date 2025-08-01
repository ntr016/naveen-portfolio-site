import { motion } from "framer-motion";

const Projects = () => (
  <motion.section
    id="projects"
    className="bg-[#0a192f] py-20 px-4"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
  >
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-green-400 mb-8 text-center">Projects</h2>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="bg-[#112240] p-6 rounded-lg shadow hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-semibold text-gray-100 mb-2">ATC Conflict Detection System</h3>
          <p className="text-sm text-gray-300">
            Built formal verification-based automation for Air Traffic Control. Achieved 99.8% validation accuracy through real-time binary message decoding and assert automation.
          </p>
        </div>

        <div className="bg-[#112240] p-6 rounded-lg shadow hover:shadow-xl transition-shadow">
          <h3 className="text-lg font-semibold text-gray-100 mb-2">Banking Liquidity Platform</h3>
          <p className="text-sm text-gray-300">
            Developed end-to-end automation for $2B+ daily transactions at Citi. Implemented workflows using Selenium, REST Assured, and Oracle SQL with full test coverage.
          </p>
        </div>
      </div>
    </div>
  </motion.section>
);

export default Projects;
