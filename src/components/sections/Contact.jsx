import { motion } from "framer-motion";
import { FaArrowRight, FaDownload, FaEnvelope, FaGithub, FaWhatsapp } from "react-icons/fa";
import { contact, personal, socials } from "../../data/portfolioData";
import { fadeUp, stagger, viewport } from "../../utils/motion";
import { onMailClick } from "../../utils/mail";
import SectionHeading from "../ui/SectionHeading";
import "../../styles/sections.css";

const github = socials.find((s) => s.label === "GitHub");

// Three simple ways to get in touch
const cards = [
  {
    label: "GitHub",
    title: "See my code",
    text: "Browse my repositories and projects.",
    href: github?.href,
    icon: <FaGithub aria-hidden="true" />,
    action: <FaArrowRight aria-hidden="true" />,
    external: true,
  },
  {
    label: "Email",
    title: "Email me",
    text: (
      <>
        Send me a message at
        <br />
        {personal.email}
      </>
    ),
    href: `mailto:${personal.email}`,
    mail: true,
    icon: <FaEnvelope aria-hidden="true" />,
    action: <FaArrowRight aria-hidden="true" />,
  },
  {
    label: "WhatsApp",
    title: "Chat with me",
    text: "Prefer a quick chat? Message me directly.",
    href: `https://wa.me/${personal.whatsapp}`,
    icon: <FaWhatsapp aria-hidden="true" />,
    action: <FaArrowRight aria-hidden="true" />,
    external: true,
  },
  {
    label: "Resume",
    title: "Download CV",
    text: "A quick overview of my skills and background.",
    href: personal.resumeUrl,
    icon: <FaDownload aria-hidden="true" />,
    action: <FaDownload aria-hidden="true" />,
    download: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHeading
          eyebrow={contact.eyebrow}
          title={contact.heading}
          description={contact.description}
        />

        <motion.div
          className="contact__cards"
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {cards.map((c) => (
            <motion.a
              key={c.label}
              className="contact-card card"
              variants={fadeUp}
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
              {...(c.download ? { download: true } : {})}
              {...(c.mail ? { onClick: onMailClick({ to: personal.email }) } : {})}
            >
              <span className="contact-card__icon">{c.icon}</span>
              <span className="contact-card__label">{c.label}</span>
              <strong className="contact-card__title">{c.title}</strong>
              <span className="contact-card__text">{c.text}</span>
              <span className="contact-card__action" aria-hidden="true">
                {c.action}
              </span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}