
import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
  BookOpen,
  ExternalLink,
} from "lucide-react";

const education = [
  {
    degree: "[Your Degree]",
    institution: "[Your University / College]",
    duration: "[Start Year] – [End Year]",
    description: "[Add your specialization or academic details]",
  },
];

const publications = [
  {
    title:
      "Towards a Sustainable Industrial Metaverse: A Digital Twin Framework for Mining and Energy Infrastructure with AR/VR Interfaces",
    event: "IEEE Future Networks World Forum (FNWF)",
  },
  {
    title:
      "A Robust IoT Architecture for Real-Time Battery and Environmental Monitoring in Coal-Mine Infrastructure",
    event: "APSCON",
  },
  {
    title:
      "Towards a Digital Twin of HEMM Fleet Operations: A Sensor-System Prototype and Simulation Framework for Monitoring in Open-Pit Coal Mines",
    event: "Research Publication",
  },
];

export default function Education() {
  return (
    <motion.section
      className="page-section"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="section-heading">
        <span className="eyebrow">ACADEMIC BACKGROUND</span>
        <h1>Education</h1>
        <p>My academic qualifications and learning journey.</p>
      </div>

      <div className="content-card">
        <div className="subsection-title">
          <GraduationCap size={23} />
          <h2>Education</h2>
        </div>

        {education.map((item) => (
          <div className="education-item" key={item.degree}>
            <h3>{item.degree}</h3>
            <h4>{item.institution}</h4>
            <span className="muted-text">{item.duration}</span>
            <p>{item.description}</p>
          </div>
        ))}
      </div>

      <div className="content-card education-card">
        <div className="subsection-title">
          <Award size={23} />
          <h2>Certifications</h2>
        </div>
        <p className="muted-text">
          Add your professional certifications, courses and achievements here.
        </p>
      </div>

      <div className="content-card education-card">
        <div className="subsection-title">
          <BookOpen size={23} />
          <h2>Research & Publications</h2>
        </div>

        {publications.map((publication) => (
          <div className="publication-item" key={publication.title}>
            <h3>{publication.title}</h3>
            <p>{publication.event}</p>
            <span className="muted-text">
              Publication details and links can be added here.
            </span>
            <ExternalLink size={16} />
          </div>
        ))}
      </div>
    </motion.section>
  );
}
