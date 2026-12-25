
import { motion } from "framer-motion";
import { Code2, Cpu, Database, Globe, Layers, Wrench } from "lucide-react";

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Java", "JavaScript", "TypeScript", "Python", "C/C++"],
  },
  {
    title: "Frontend Development",
    icon: Globe,
    skills: ["React.js", "Angular", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    icon: Layers,
    skills: ["Spring Boot", "Node.js", "REST APIs", "JDBC"],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MongoDB", "MySQL", "PostgreSQL"],
  },
  {
    title: "Embedded & IoT",
    icon: Cpu,
    skills: ["Arduino", "ESP32", "Sensors", "IoT Integration"],
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    skills: ["Git", "GitHub", "Docker", "Postman", "VS Code"],
  },
];

export default function About() {
  return (
    <motion.section
      className="page-section"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="section-heading">
        <span className="eyebrow">GET TO KNOW ME</span>
        <h1>About Me</h1>
        <p>A little introduction about my background and technical interests.</p>
      </div>

      <div className="content-card about-card">
        <h2>Who I Am</h2>
        <p>
          I'm David Tandel, a software engineer interested in building
          innovative technology solutions. My interests span full-stack
          development, embedded systems, IoT and AI/ML.
        </p>
        <p>
          I enjoy working across software and hardware, from designing
          connected devices and integrating sensors to developing
          web applications and interactive visualizations.
        </p>
        <p>
          My goal is to continuously learn, solve real-world problems
          and build reliable, meaningful products.
        </p>
      </div>

      <div className="section-heading subsection-heading">
        <h2>Technical Skills</h2>
        <p>Technologies and tools I work with.</p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => {
          const Icon = group.icon;

          return (
            <div className="content-card skill-card" key={group.title}>
              <div className="skill-heading">
                <Icon size={21} />
                <h3>{group.title}</h3>
              </div>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}
