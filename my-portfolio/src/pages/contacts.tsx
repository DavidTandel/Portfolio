import { useState } from "react";
import type { SyntheticEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const recipient = "davidtandel2209@gmail.com";
    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  return (
    <motion.section
      className="page-section"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="section-heading">
        <span className="eyebrow">LET'S CONNECT</span>
        <h1>Contact Me</h1>
        <p>Have a project or opportunity in mind? Let's talk.</p>
      </div>

      <div className="contact-grid">
        <div className="content-card contact-info">
          <h2>Get In Touch</h2>
          <p>
            I'm open to discussing software development, IoT, embedded systems
            and interesting technical opportunities.
          </p>

          <div className="contact-detail">
            <Mail size={20} />
            <div>
              <strong>Email</strong>
              <a href="mailto:davidtandel2209@gmail.com">davidtandel2209@gmail.com</a>
            </div>
          </div>

          <div className="contact-detail">
            <MapPin size={20} />
            <div>
              <strong>Location</strong>
              <span>Gujarat, India</span>
            </div>
          </div>

          <div className="contact-socials">
            <a
              href="https://github.com/DavidTandel"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/david-tandel"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>

        <form className="content-card contact-form" onSubmit={handleSubmit}>
          <h2>Send a Message</h2>

          <label htmlFor="name">Your Name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter your name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            type="text"
            placeholder="Enter subject"
            required
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            placeholder="Write your message..."
            rows={5}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />

          <button type="submit" className="btn btn-primary">
            Send Message <Send size={17} />
          </button>
        </form>
      </div>
    </motion.section>
  );
}
