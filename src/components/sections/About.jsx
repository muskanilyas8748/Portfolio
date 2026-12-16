import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { about, personal } from "../../data/portfolioData";
import { fadeUp, stagger, viewport } from "../../utils/motion";
import SectionHeading from "../ui/SectionHeading";
import "../../styles/sections.css";

function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const target = parseInt(value, 10) || 0;
  const suffix = value.replace(/[0-9]/g, "");
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about__grid">
          <div className="about__text">
            <SectionHeading eyebrow={about.eyebrow} title={about.heading} />

            <motion.div variants={stagger(0.12, 0.1)} initial="hidden" whileInView="show" viewport={viewport}>
              {about.paragraphs.map((p, i) => (
                <motion.p key={p} className={i === 0 ? "about__lead" : undefined} variants={fadeUp}>
                  {p}
                </motion.p>
              ))}

              <motion.ul className="about__list" variants={fadeUp}>
                {about.highlights.map((h, i) => (
                  <li key={h}>
                    <span className="about__num">{String(i + 1).padStart(2, "0")}</span>
                    <span>{h}</span>
                  </li>
                ))}
              </motion.ul>
            </motion.div>
          </div>

          <motion.div
            className="about__side"
            variants={stagger(0.15)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <motion.div className="code card" variants={fadeUp}>
              <div className="code__bar">
                <i />
                <i />
                <i className="is-red" />
                <span>profile.js</span>
              </div>
              <pre className="code__body">
                <code>
                  <span className="c-key">const</span> <span className="c-var">developer</span> = {"{"}
                  {"\n"}  name: <span className="c-str">"{personal.name}"</span>,
                  {"\n"}  role: <span className="c-str">"{personal.role}"</span>,
                  {"\n"}  stack: [<span className="c-str">"React"</span>, <span className="c-str">"Node"</span>,{" "}
                  <span className="c-str">"MongoDB"</span>],
                  {"\n"}  location: <span className="c-str">"{personal.location}"</span>,
                  {"\n"}  available: <span className="c-bool">true</span>,
                  {"\n"}
                  {"}"};
                </code>
              </pre>
            </motion.div>

            <motion.div className="stats card" variants={fadeUp}>
              {about.stats.map((s) => (
                <div key={s.label} className="stat">
                  <strong className="stat__value silver-text">
                    <CountUp value={s.value} />
                  </strong>
                  <span className="stat__label">{s.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}