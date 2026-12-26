
import { motion } from "framer-motion";
import {
  Drama,
  Users,
  Lightbulb,
  PenTool,
  Heart,
  Trophy,
  ArrowUpRight,
} from "lucide-react";

const activities = [
  {
    icon: Drama,
    title: "Theatre & Performing Arts",
    organization: "Khoj Theatre",
    description:
      "Actively involved in theatre and stage performances, exploring storytelling, character development, and creative expression.",
    tags: ["Acting", "Storytelling", "Stage Performance"],
  },
  {
    icon: Users,
    title: "Teamwork & Collaboration",
    organization: "Collaborative Activities",
    description:
      "Enjoy working with people from different backgrounds, sharing ideas, coordinating tasks, and contributing towards common goals.",
    tags: ["Teamwork", "Communication", "Collaboration"],
  },
  {
    icon: Lightbulb,
    title: "Creative Problem Solving",
    organization: "Personal Interests",
    description:
      "Interested in exploring new ideas, approaching challenges creatively, and finding practical solutions beyond conventional approaches.",
    tags: ["Innovation", "Critical Thinking", "Creativity"],
  },
  {
    icon: PenTool,
    title: "Writing & Storytelling",
    organization: "Creative Pursuits",
    description:
      "Interested in writing scripts and developing stories, combining creativity with meaningful themes and engaging narratives.",
    tags: ["Script Writing", "Storytelling", "Creativity"],
  },
  {
    icon: Trophy,
    title: "Learning & Personal Growth",
    organization: "Continuous Development",
    description:
      "Continuously exploring new skills, technologies, and experiences to grow both personally and professionally.",
    tags: ["Self Learning", "Adaptability", "Growth"],
  },
  {
    icon: Heart,
    title: "Community & Participation",
    organization: "Campus Activities",
    description:
      "Value participating in group activities, building connections, and contributing positively to shared experiences.",
    tags: ["Participation", "Networking", "Engagement"],
  },
];

export default function Activities() {
  return (
    <motion.section
      className="page-section"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="section-heading">
        <span className="eyebrow">LIFE BEYOND TECHNOLOGY</span>
        <h1>
          Beyond the <span className="highlight">Code.</span>
        </h1>
        <p>
          A little glimpse into the activities, experiences, and creative
          interests that shape who I am outside the world of software
          development.
        </p>
      </div>

      <div className="content-card activities-intro">
        <h2>More Than Just a Developer</h2>
        <p>
          I believe that creativity, communication, teamwork, and
          continuous learning are just as important as technical skills.
          My interests outside technology help me develop a broader
          perspective and approach challenges with fresh ideas.
        </p>
      </div>

      <div className="section-heading subsection-heading">
        <h2>Extracurricular Activities</h2>
        <p>Activities, experiences, and interests beyond technology.</p>
      </div>

      <div className="skills-grid activities-grid">
        {activities.map((activity) => {
          const Icon = activity.icon;

          return (
            <div className="content-card skill-card activity-card" key={activity.title}>
              <div className="skill-heading">
                <Icon size={21} />
                <h3>{activity.title}</h3>
              </div>

              <span className="activity-organization">
                {activity.organization}
              </span>

              <p>{activity.description}</p>

              <div className="skill-tags activity-tags">
                {activity.tags.map((tag) => (
                  <span key={tag} className="skill-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <ArrowUpRight className="activity-arrow" size={19} />
            </div>
          );
        })}
      </div>

      <div className="content-card activities-footer">
        <h2>Always Exploring. Always Growing.</h2>
        <p>
          Every experience adds a new perspective. I enjoy stepping outside
          my comfort zone, learning from people, and discovering opportunities
          to create something meaningful.
        </p>
      </div>
    </motion.section>
  );
}
