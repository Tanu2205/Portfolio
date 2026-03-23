import React, { useState } from "react";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const projects = [
  {
    title: "Meal Planner",
    description: "Personalized Meal Planner with recipe suggestion and shopping options.",
    live: "https://meal-planner-nine-eta.vercel.app/",
    github: "https://github.com/Tanu2205/Meal-planner",
  },
  {
    title: "AI-UI Generator App",
    description: "Generate a website UI along with code.",
    live: "https://ai-ui-generator-pi.vercel.app/",
    github: "https://github.com/Tanu2205/Ai-ui-generator",
  },
  {
    title: "Code-Math",
    description: "Educational platform for students.",
    live: "",
    github: "https://github.com/Tanu2205/Code-Math",
  },
  {
    title: "Quiz App",
    description: "Quiz app using JavaScript.",
    live: "https://tanu2205.github.io/quiz-app/",
    github: "https://github.com/Tanu2205/quiz-app",
  },
  {
    title: "Blog Website",
    description: "Create, update and delete blogs.",
    live: "https://blog-website-bl5h.onrender.com/posts",
    github: "https://github.com/Tanu2205/blog-website",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-black text-white min-h-screen font-sans">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-4 md:px-8 py-5 border-b border-gray-800 sticky top-0 bg-black/80 backdrop-blur z-50">

        {/* Logo */}
        <h1
          onClick={() => document.getElementById("home").scrollIntoView({ behavior: "smooth" })}
          className="text-xl md:text-2xl font-bold text-green-400 cursor-pointer"
        >
          Tanushri
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          {["home", "about", "projects", "contact"].map((item) => (
            <li
              key={item}
              onClick={() => document.getElementById(item).scrollIntoView({ behavior: "smooth" })}
              className="hover:text-green-400 cursor-pointer capitalize"
            >
              {item}
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden cursor-pointer text-2xl" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute top-16 left-0 w-full bg-black border-t border-gray-800 flex flex-col items-center gap-6 py-6 md:hidden">
            {["home", "about", "projects", "contact"].map((item) => (
              <p
                key={item}
                onClick={() => {
                  document.getElementById(item).scrollIntoView({ behavior: "smooth" });
                  setMenuOpen(false);
                }}
                className="text-lg hover:text-green-400 cursor-pointer capitalize"
              >
                {item}
              </p>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="home" className="flex flex-col items-center text-center py-20 md:py-28 px-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
          Hi, I'm{" "}
          <span className="text-green-400">
            <TypeAnimation
              sequence={[
                "Tanushri Soni 👋",
                1000,
                "AI/ML Student 💻",
                1000,
                "Full Stack Developer ⚛️",
                1000,
              ]}
              speed={40}
              repeat={Infinity}
            />
          </span>
        </h2>

        <p className="text-gray-400 max-w-xl text-sm sm:text-base md:text-lg">
          AI/ML Student and MERN Stack Developer focused on clean code and modern design.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => document.getElementById("projects").scrollIntoView({ behavior: "smooth" })}
            className="bg-green-400 text-black px-6 py-2 rounded-lg hover:scale-110 transition"
          >
            View Projects
          </button>

          <a
            href="/resume.pdf"
            download
            className="border border-green-400 px-6 py-2 rounded-lg hover:bg-green-400 hover:text-black transition"
          >
            Download Resume
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-4 md:px-8 py-16 md:py-20 text-center border-t border-gray-800">
        <h3 className="text-2xl md:text-3xl font-semibold mb-6 text-green-400">About Me</h3>
        <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-lg">
          I'm a Computer Science student passionate about building modern UI and solving problems.
        </p>
      </section>

      {/* Skills */}
      <section className="px-4 md:px-8 py-16 md:py-20 text-center border-t border-gray-800">
        <h3 className="text-2xl md:text-3xl font-semibold mb-8 text-green-400">Skills</h3>

        <div className="flex flex-wrap justify-center gap-3 md:gap-4">
          {["React","AIML","JavaScript","Tailwind","HTML","CSS","MongoDB","SQL","Git"].map((skill, i) => (
            <span key={i} className="px-4 py-2 border border-gray-700 rounded-full text-xs md:text-sm">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-4 md:px-8 py-16 md:py-20 border-t border-gray-800">
        <h3 className="text-2xl md:text-3xl font-semibold mb-8 text-center text-green-400">Projects</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div key={index} className="bg-gray-900 p-4 md:p-6 rounded-xl border border-gray-800">
              <h4 className="text-lg md:text-xl font-bold mb-2">{project.title}</h4>
              <p className="text-gray-400 text-sm">{project.description}</p>

              <div className="mt-4 flex gap-4">
                {project.live && (
                  <a href={project.live} target="_blank" className="text-green-400 text-sm">
                    Live
                  </a>
                )}
                <a href={project.github} target="_blank" className="text-green-400 text-sm">
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="text-center py-16 md:py-20 border-t border-gray-800">
  <h3 className="text-2xl md:text-3xl font-semibold mb-6 text-green-400">
    Contact Me
  </h3>

  <p className="text-gray-400 mb-8">
    Let's connect and build something amazing 🚀
  </p>

  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">

    {/* Gmail */}
    <a
      href="mailto:srtanushrisoni@email.com"
      className="flex items-center justify-center gap-2 w-48 px-5 py-3 border border-green-400 rounded-lg 
      hover:bg-green-400 hover:text-black transition duration-300 hover:scale-105"
    >
      <FaEnvelope className="text-lg" />
      Gmail
    </a>

    {/* LinkedIn */}
    <a
      href="https://linkedin.com/in/tanushri-soni-032853292"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-2 w-48 px-5 py-3 border border-green-400 rounded-lg 
      hover:bg-green-400 hover:text-black transition duration-300 hover:scale-105"
    >
      <FaLinkedin className="text-lg" />
      LinkedIn
    </a>

    {/* GitHub */}
    <a
      href="https://github.com/Tanu2205"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-2 w-48 px-5 py-3 border border-green-400 rounded-lg 
      hover:bg-green-400 hover:text-black transition duration-300 hover:scale-105"
    >
      <FaGithub className="text-lg" />
      GitHub
    </a>

  </div>
</section>

      {/* Footer */}
      <footer className="text-center py-6 border-t border-gray-800 text-sm">
        © 2026 Tanushri
      </footer>
    </div>
  );
}

export default App;