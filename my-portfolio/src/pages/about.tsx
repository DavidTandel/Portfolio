
import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Wrench,
  BrainCircuit,
  Sparkles,
  Microscope,
  Workflow,
} from "lucide-react";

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
    title: "AI & Intelligent Systems",
    icon: BrainCircuit,
    skills: [
      "LLM API Integration",
      "AI Chatbot Development",
      "Model Context Protocol",
      "Intelligent Automation",
    ],
  },
  {
    title: "Database & Data Management",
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

const aiInterests = [
  "Machine Learning",
  "Deep Learning",
  "Natural Language Processing",
  "Computer Vision",
  "Generative AI",
  "Large Language Models",
  "Predictive Analytics",
  "AI-powered Automation",
];

export default function About() {
  return (
    <motion.section
      className="page-section"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Introduction */}
      <div className="section-heading">
        <span className="eyebrow">GET TO KNOW ME</span>
        <h1>About Me</h1>
        <p>
          Software engineering, intelligent systems and emerging technologies.
        </p>
      </div>

      <div className="content-card about-card">
        <h2>Who I Am</h2>

        <p>
          I'm David Tandel, a software engineer passionate about building
          innovative and intelligent technology solutions. My interests
          span full-stack development, artificial intelligence,
          machine learning, embedded systems and IoT.
        </p>

        <p>
          I enjoy working at the intersection of software and hardware,
          developing scalable web applications, integrating intelligent
          systems through LLM APIs, and building connected devices
          that solve real-world problems.
        </p>

        <p>
          With an interest in research and emerging technologies,
          I continuously explore ways to combine AI, automation
          and software engineering to develop practical,
          reliable and meaningful applications.
        </p>
      </div>

      {/* Technical Skills */}
      <div className="section-heading subsection-heading">
        <h2>Technical Skills</h2>
        <p>Technologies, frameworks and tools I work with.</p>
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

      {/* AI/ML Interests */}
      <div className="section-heading subsection-heading">
        <h2>AI & Machine Learning</h2>
        <p>
          Exploring intelligent technologies and their real-world applications.
        </p>
      </div>

      <div className="content-card ai-interest-card">
        <div className="ai-interest-heading">
          <BrainCircuit size={25} />
          <h3>Areas of Interest</h3>
        </div>

        <p>
          Interested in exploring AI/ML techniques to build
          intelligent applications, automate workflows and
          develop data-driven solutions.
        </p>

        <div className="skill-tags">
          {aiInterests.map((interest) => (
            <span key={interest} className="skill-tag">
              {interest}
            </span>
          ))}
        </div>
      </div>

      {/* What I Focus On */}
      <div className="section-heading subsection-heading">
        <h2>What I Focus On</h2>
        <p>Combining different technologies to build practical solutions.</p>
      </div>

      <div className="skills-grid focus-grid">
        <div className="content-card skill-card">
          <Sparkles size={25} />
          <h3>Intelligent Applications</h3>
          <p>
            Integrating LLMs, AI APIs and automation into
            applications to improve user experiences.
          </p>
        </div>

        <div className="content-card skill-card">
          <Workflow size={25} />
          <h3>Full-Stack Engineering</h3>
          <p>
            Developing scalable applications, backend
            services and interactive user interfaces.
          </p>
        </div>

        <div className="content-card skill-card">
          <Microscope size={25} />
          <h3>Research & Innovation</h3>
          <p>
            Exploring emerging technologies, developing
            prototypes and contributing to technology research.
          </p>
        </div>
      </div>

    </motion.section>
  );
}
