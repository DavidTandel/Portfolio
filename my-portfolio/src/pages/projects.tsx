
import { motion } from "framer-motion";
import { ExternalLink, ShoppingCart, TrendingUp } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "E-Commerce Web Application",
    category: "Full Stack Development",
    description:
      "A full-stack e-commerce application featuring product browsing, shopping cart functionality, user interactions, and an integrated backend for managing e-commerce operations.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "JavaScript",
      "MongoDB",
    ],
    icon: ShoppingCart,
    github: "https://github.com/DavidTandel/Codsoft-Level3_task1",
    demo: "https://drive.google.com/file/d/1u4_yEM0WtLEu0Lppmfl-4hcQsYfqH1pA/view?usp=sharing",
  },
  {
    title: "Stock Prediction of Apple",
    category: "Machine Learning / Data Science",
    description:
      "A stock market prediction project focused on analyzing historical Apple (AAPL) stock data and exploring machine learning techniques to forecast stock price trends.",
    technologies: [
      "Python",
      "Machine Learning",
      "Data Analysis",
      "Stock Market",
    ],
    icon: TrendingUp,
    github: "https://github.com/DavidTandel/Stock-Prediction",
    demo: "",
  },
];

export default function Projects() {
  return (
    <motion.section
      className="page-section"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="section-heading">
        <span className="eyebrow">WHAT I'VE BUILT</span>
        <h1>Projects</h1>
        <p>Some of my technical projects and explorations.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => {
          const Icon = project.icon;

          return (
            <article
              className="content-card project-card"
              key={project.title}
            >
              <div className="project-icon">
                <Icon size={28} />
              </div>

              <span className="project-category">
                {project.category}
              </span>

              <h2>{project.title}</h2>
              <p>{project.description}</p>

              <div className="skill-tags">
                {project.technologies.map((tech) => (
                  <span className="skill-tag" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub size={17} /> GitHub
                </a>

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink size={17} /> Live Demo
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </motion.section>
  );
}
