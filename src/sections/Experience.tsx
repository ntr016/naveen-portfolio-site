const Experience = () => (
  <section id="experience" className="bg-[#0a192f] py-20 px-4">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-green-400 mb-8 text-center">Experience</h2>

      <div className="space-y-8">
        <div className="bg-[#112240] p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold text-gray-100">Capgemini Engineering</h3>
          <p className="text-sm text-gray-400 mb-2">Oct 2022 – Present · Bath, UK</p>
          <ul className="list-disc list-inside text-gray-300 text-sm space-y-1">
            <li>Architected a scalable Python-based test automation framework supporting 500+ test cases.</li>
            <li>Achieved 40% efficiency improvement for safety-critical ATC systems.</li>
            <li>Developed high-integrity test oracles with 99.8% validation accuracy.</li>
            <li>Built robust Docker-based test environments with isolated networking and dependencies.</li>
            <li>Integrated automation into CI/CD pipelines using Jenkins and Bamboo for zero-downtime deployments.</li>
            <li>Developed REST API test suites using pytest and requests with 99.9% uptime validation.</li>
            <li>Implemented full-spectrum automation: functional, regression, smoke, and integration testing.</li>
            <li>Created bidirectional traceability matrices for 100% requirements coverage.</li>
          </ul>
        </div>

        <div className="bg-[#112240] p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold text-gray-100">Infosys</h3>
          <p className="text-sm text-gray-400 mb-2">May 2018 – June 2021 · Chennai, India</p>
          <ul className="list-disc list-inside text-gray-300 text-sm space-y-1">
            <li>Developed Java-based automation framework using Selenium, Cucumber, and Maven for Citi's $2B+ daily liquidity platform.</li>
            <li>Automated workflows across cash pooling, account reconciliation, and real-time reporting.</li>
            <li>Covered UI, API (REST Assured), and database validation with Oracle SQL and JDBC.</li>
            <li>Designed reusable libraries supporting both BDD and TDD to reduce test development time by 50%.</li>
            <li>Led shift-left testing practices and defect triage using JIRA and ALM.</li>
            <li>Maintained full regulatory compliance with audit-ready traceability documentation.</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
