
import { motion } from "framer-motion";
import { BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";

const experiences = [
  {
    role: "Software Engineer",
    company: "[Your Company Name]",
    duration: "[Start Date] – Present",
    location: "[Location]",
    description: [
      "Developing and maintaining software applications.",
      "Working with frontend and backend technologies.",
      "Integrating APIs, databases and external services.",
      "Collaborating with team members to deliver technical solutions.",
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

            <div className="experience-meta">
              <span><CalendarDays size={15} /> {experience.duration}</span>
              <span><MapPin size={15} /> {experience.location}</span>
            </div>

            <ul className="detail-list">
              {experience.description.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </motion.section>
  );
}
