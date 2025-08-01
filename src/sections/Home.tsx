import { motion } from "framer-motion";

const Home = () => {
  return (
    <motion.section
      id="home"
      className="flex items-center justify-center h-[calc(100vh-64px)] bg-[#0a192f] text-white px-4 text-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div>
        <h1 className="text-5xl font-bold mb-4">
          <span className="text-green-400">Naveen Raja</span>
        </h1>
        <p className="text-xl max-w-2xl mx-auto text-gray-300">
          Senior Software Development Engineer in Test (SDET) | DevOps Advocate | ATC & Fintech Automation Expert
        </p>
      </div>
    </motion.section>
  );
};

export default Home;
