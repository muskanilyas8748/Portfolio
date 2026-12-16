import { motion } from "framer-motion";
import { skillsIntro, skillGroups } from "../../data/portfolioData";
import { getLogo } from "../../utils/icons";
import { fadeUp, stagger, viewport } from "../../utils/motion";
import SectionHeading from "../ui/SectionHeading";
import "../../styles/sections.css";

const total = skillGroups.reduce((sum, g) => sum + g.skills.length, 0);

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="skills__head">
          <SectionHeading
            eyebrow={skillsIntro.eyebrow}
            title={skillsIntro.heading}
            description={skillsIntro.description}
          />
          <motion.div
            className="skills__count"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <strong className="silver-text">{total}</strong>
            <span>
              skills across
              <br />
              {skillGroups.length} areas
            </span>
          </motion.div>
        </div>

        <motion.div
          className="skills__grid"
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {skillGroups.map((group, i) => (
            <motion.article key={group.title} className="skill-card card" variants={fadeUp}>
              <header className="skill-card__head">
                <span className="skill-card__index">{String(i + 1).padStart(2, "0")}</span>
                <span className="skill-card__total">{group.skills.length} skills</span>
              </header>
              <h3 className="skill-card__title">{group.title}</h3>
              <p className="skill-card__desc">{group.description}</p>
              <ul className="skill-card__list">
                {group.skills.map((skill) => {
                  const logo = getLogo(skill.icon);
                  return (
                    <li key={skill.name} className="skill-tile">
                      <span className="skill-tile__icon">
                        <img
                          src={logo.src}
                          alt=""
                          width="24"
                          height="24"
                          loading="lazy"
                          className={logo.tone ? `is-${logo.tone}` : undefined}
                        />
                      </span>
                      <span className="skill-tile__name">{skill.name}</span>
                    </li>
                  );
                })}
              </ul>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}