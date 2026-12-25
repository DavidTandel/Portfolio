import { motion } from "framer-motion";
import { ExternalLink, Cpu, Box, FileText } from "lucide-react";
import { FaGithub} from "react-icons/fa";

const projects = [
  {
    title: "Coal Mine IoT Monitoring System",
    category: "Embedded Systems / IoT",
    description:
      "An IoT-based monitoring prototype integrating environmental sensors to collect temperature, humidity, pressure and gas-related data.",
    technologies: ["Arduino", "C++", "IoT", "Sensors", "Node.js"],
    icon: Cpu,
    github: "https://github.com/DavidTandel",
    demo: "",
  },
  {
    title: "Digital Twin & Fleet Visualization",
    category: "3D Visualization / IoT",
    description:
      "An interactive 3D visualization concept for monitoring equipment orientation, sensor information and GPS-based positioning.",
    technologies: ["React", "Three.js", "Arduino", "MPU6050", "GPS"],
    icon: Box,
    github: "https://github.com/DavidTandel",
    demo: "",
  },
  {
    title: "Invoice OCR Application",
    category: "AI / Full Stack",
    description:
      "An invoice extraction application concept focused on extracting structured information from multilingual printed and handwritten bills.",
    technologies: ["React", "Python", "OCR", "MongoDB", "AI/ML"],
    icon: FileText,
    github: "https://github.com/DavidTandel",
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
            <article className="content-card project-card" key={project.title}>
              <div className="project-icon">
                <Icon size={28} />
              </div>

              <span className="project-category">{project.category}</span>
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
                <a href={project.github} target="_blank" rel="noreferrer">
                  <FaGithub size={17} /> GitHub
                </a>

                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer">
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
