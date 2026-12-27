import { motion } from "framer-motion";
import { ArrowDown, Download, Code2, Cpu, Brain } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <motion.section
      className="page-section home-section"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="hero-content">
        <span className="eyebrow">
          <span className="availability-dot" />
          SOFTWARE ENGINEER
        </span>

        <h1>
          Hello, I'm <span className="gradient-text">David Tandel.</span>
        </h1>

        <h2>
          I build software, intelligent applications and connected systems.
        </h2>

        <p className="hero-description">
          Passionate about developing practical technology solutions through
          software engineering, embedded systems, IoT and emerging technologies.
        </p>

        <div className="hero-buttons">
          <Link to="/projects" className="btn btn-primary">
            Explore Projects <ArrowDown size={17} />
          </Link>

          <a
            href="/src/assets/David_Full_Stack.pdf"
            download
            className="btn btn-outline"
          >
            <Download size={17} /> Download Resume
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/DavidTandel"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub size={20} /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/david-tandel" target="_blank" rel="noreferrer">
            <FaLinkedin size={20} /> LinkedIn
          </a>
        </div>
      </div>

      <div className="hero-cards">
        <div className="hero-card">
          <Code2 size={26} />
          <h3>Software Development</h3>
          <p>Building scalable applications and solutions.</p>
        </div>

        <div className="hero-card">
          <Cpu size={26} />
          <h3>Embedded & IoT</h3>
          <p>Connecting hardware, sensors and software.</p>
        </div>

        <div className="hero-card">
          <Brain size={26} />
          <h3>AI & Emerging Tech</h3>
          <p>Exploring intelligent and innovative systems.</p>
        </div>
      </div>
    </motion.section>
  );
}
