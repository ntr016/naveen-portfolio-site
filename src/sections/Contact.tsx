const Contact = () => (
  <section id="contact" className="bg-[#0a192f] py-20 px-4 text-center">
    <div className="max-w-xl mx-auto">
      <h2 className="text-3xl font-bold text-green-400 mb-4">Let's Connect</h2>
      <p className="text-gray-400 mb-6">
        Drop me a message if you'd like to collaborate, ask a question, or just say hello.
      </p>
      <div className="space-y-4 text-lg">
        <p>
          📧 <a href="mailto:naveentr016@gmail.com" className="text-green-300 hover:underline">naveentr016@gmail.com</a>
        </p>
        <p>
          🔗 <a href="https://www.linkedin.com/in/naveen-raja-b0592a15" className="text-green-300 hover:underline" target="_blank" rel="noreferrer">LinkedIn Profile</a>
        </p>
      </div>
    </div>
  </section>
);

export default Contact;
