
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Code2,
} from "lucide-react";

const experiences = [
  {
    role: "Assistant System Engineer",
    company: "Tata Consultancy Services (TCS)",
    duration: "August 2025 – December 2026",
    location: "Gujarat, India",

    description: [
      "Developed and maintained enterprise applications using Java, Spring Boot, Angular, React.js, Node.js, and Express.js.",
      "Designed and implemented full-stack solutions using Java, Spring Boot, TypeScript, JavaScript, and MySQL.",
      "Built reusable, modular, and maintainable application components following industry-standard software development practices.",
      "Developed and integrated RESTful APIs to enable seamless communication between frontend applications and backend services.",
      "Designed and optimized MySQL database schemas, CRUD operations, queries, and data-handling workflows.",
      "Implemented Model Context Protocol (MCP) within enterprise applications to enable structured AI-powered interactions.",
      "Developed an AI-powered chatbot by integrating LLM APIs to automate responses and streamline user interactions.",
      "Performed code reviews, debugging, and performance optimization to improve application reliability and maintainability.",
      "Collaborated with cross-functional teams to analyze technical requirements, identify gaps, and deliver effective software solutions.",
      "Worked across frontend, backend, database, and API integration layers to develop scalable and efficient enterprise applications.",
    ],

    technologies: [
      "Java",
      "Spring Boot",
      "Angular",
      "React.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MySQL",
      "REST APIs",
      "MCP",
      "LLM APIs",
      "Git",
    ],
  },

{
  role: "Research Intern",
  company: "SELC Labs, DA-IICT (DAU)",
  duration: "January 2025 – August 2025",
  location: "Gujarat, India",
  mentor: "Prof. Sujay Kadam",

  description: [
    "Led a team of 6 interns in developing web-based applications and integrated hardware/software solutions for a sustainability-focused research project.",
    "Designed and developed React-based user interfaces and real-time dashboards using HTML, CSS, and JavaScript to enhance data visualization and user interaction.",
    "Designed and developed 7 functional prototypes of data collection devices, integrating hardware and software components for reliable data acquisition.",
    "Implemented microservice-based architecture to enable reliable data transmission and seamless communication between system components.",
    "Worked on system integration, data collection workflows, and application development to improve overall system performance and usability.",
    "Conducted testing, debugging, and validation of hardware and software prototypes to ensure reliable operation and accurate data collection.",
    "Collaborated with researchers and team members to identify technical challenges and develop effective solutions for research objectives.",
    "Co-authored and published 3 research papers presented at international conferences, including IEEE FNWF 2025 and APSCON 2026.",
    "Contributed to research paper revisions and technical documentation, translating experimental findings into publishable research outcomes.",
    "Received invitations to review Q3 journal papers and book chapters, contributing to academic research and scholarly publications."
  ],

  technologies: [
    "React.js",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Microservices",
    "REST APIs",
    "Hardware Integration",
    "IoT",
    "Data Visualization",
    "Real-Time Dashboards",
    "System Integration",
    "Testing & Validation"
  ],
},

];

export default function Experience() {
  return (
    <motion.section
      className="page-section"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="section-heading">
        <span className="eyebrow">MY JOURNEY</span>
        <h1>Experience</h1>
        <p>My professional journey and contributions.</p>
      </div>

      <div className="timeline">
        {experiences.map((experience, index) => (
          <article className="content-card timeline-card" key={index}>
            <div className="timeline-icon">
              <BriefcaseBusiness size={22} />
            </div>

            <h2>{experience.role}</h2>
            <h3>{experience.company}</h3>
            <div>{experience.mentor && (
                <p className="experience-mentor">Mentor: {experience.mentor}</p>
              )}</div>

            <div className="experience-meta">
              <span>
                <CalendarDays size={15} />
                {experience.duration}
              </span>
              <span>
                <MapPin size={15} />
                {experience.location}
              </span>
              
            </div>

            <div className="experience-details">
              <h4>Key Responsibilities</h4>

              <ul className="detail-list">
                {experience.description.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="experience-technologies">
              <h4>
                <Code2 size={18} />
                Technologies Used
              </h4>

              <div className="technology-tags">
                {experience.technologies.map((tech, i) => (
                  <span className="technology-tag" key={i}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </motion.section>
  );
}
