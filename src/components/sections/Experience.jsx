import { motion } from "framer-motion";
import { experienceIntro, experience } from "../../data/portfolioData";
import { fadeUp, stagger, viewport } from "../../utils/motion";
import SectionHeading from "../ui/SectionHeading";
import "../../styles/sections.css";

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <SectionHeading
          eyebrow={experienceIntro.eyebrow}
          title={experienceIntro.heading}
          description={experienceIntro.description}
        />

        <motion.ol
          className="timeline"
          variants={stagger(0.18)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {experience.map((item) => (
            <motion.li key={`${item.role}-${item.period}`} className="timeline__item" variants={fadeUp}>
              <span className="timeline__dot" aria-hidden="true" />
              <div className="timeline__card card">
                <div className="timeline__head">
                  <div>
                    <h3>{item.role}</h3>
                    <p className="timeline__company">{item.company}</p>
                  </div>
                  <span className="timeline__period">{item.period}</span>
                </div>
                <ul className="timeline__points">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
