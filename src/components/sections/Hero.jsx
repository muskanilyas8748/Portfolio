import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FaArrowRight, FaBriefcase } from "react-icons/fa";
import { personal } from "../../data/portfolioData";
import { getLogo } from "../../utils/icons";
import { fadeUp, stagger } from "../../utils/motion";
import Button from "../ui/Button";
import heroImg from "../../assets/images/hero.png";
import "../../styles/hero.css";

// skills that orbit behind the image (icon keys map to the real brand logos in utils/icons.js)
const skills = [
  { name: "React", icon: "react" },
  { name: "Node.js", icon: "node" },
  { name: "Express", icon: "express" },
  { name: "Flutter", icon: "flutter" },
  { name: "PHP", icon: "php" },
  { name: "ASP.NET Core", icon: "dotnet" },
];

// how I work: a short process strip (kept separate from the Skills section on purpose)
const steps = [
  { title: "Understand", text: "the problem first" },
  { title: "Design", text: "structure, then style" },
  { title: "Build", text: "readable code" },
  { title: "Refine", text: "test, polish, repeat" },
];



export default function Hero() {
  // mouse parallax for the hero image
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 });
  const sy = useSpring(my, { stiffness: 80, damping: 18 });
  const imgX = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const imgY = useTransform(sy, [-0.5, 0.5], [-8, 8]);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <motion.div className="hero__content" variants={stagger(0.12, 0.1)} initial="hidden" animate="show">
          <motion.div className="hero__badge" variants={fadeUp}>
            <span className="hero__badge-dot" />
            {personal.availability}
          </motion.div>

          <motion.h1 className="hero__name" variants={fadeUp}>
            <span className="hero__name-line">Full-Stack</span>
            <span className="hero__name-line">Developer</span>
          </motion.h1>

        
          <motion.p className="hero__tagline" variants={fadeUp}>
            I build complete web and mobile products, from the interface to the database, with clean code
            and steady curiosity.
          </motion.p>

          <motion.div className="hero__actions" variants={fadeUp}>
            <Button href="#projects" icon={<FaArrowRight />}>
              View Projects
            </Button>
            <Button href="#contact" variant="ghost" icon={<FaBriefcase />}>
              Hire Me
            </Button>
          </motion.div>

          <motion.ol className="hero__steps" variants={fadeUp} aria-label="How I work">
            {steps.map((st, i) => (
              <li key={st.title}>
                <em>{String(i + 1).padStart(2, "0")}</em>
                <b>{st.title}</b>
                <span>{st.text}</span>
              </li>
            ))}
          </motion.ol>
        </motion.div>

        <motion.div
          className="hero__visual"
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >

          {/* skills orbit behind the image, so she passes in front of them */}
          <div className="hero__orbit" aria-hidden="true">
            {skills.map(({ name, icon }, i) => {
              const logo = getLogo(icon);
              return (
                <div className="orbit-item" style={{ "--a": `${(360 / skills.length) * i}deg` }} key={name}>
                  <div className="orbit-center">
                    <div className="orbit-chip">
                      <img
                        src={logo.src}
                        alt=""
                        width="20"
                        height="20"
                        draggable="false"
                        className={logo.tone ? `is-${logo.tone}` : undefined}
                      />
                      <span>{name}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="hero__code" aria-hidden="true">
            <div className="hero__code-bar">
              <i />
              <i />
              <i />
              <span>approach.js</span>
            </div>
            <pre>
              <code>
                <span className="c-k">const</span> approach <span className="c-p">=</span> {"{"}
                {"\n  "}think<span className="c-p">:</span> <span className="c-s">"first"</span>,
                {"\n  "}build<span className="c-p">:</span> <span className="c-s">"carefully"</span>,
                {"\n  "}learn<span className="c-p">:</span> <span className="c-s">"every day"</span>,
                {"\n"}
                {"}"};
              </code>
            </pre>
          </div>

          <div className="hero__image-anchor">
            <motion.div className="hero__image-wrap" style={{ x: imgX, y: imgY }}>
              <img
                className="hero__image"
                src={heroImg}
                alt="Illustration of a full-stack developer working on a laptop"
                draggable="false"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to about section">
        <span>Scroll</span>
        <i />
      </a>
    </section>
  );
}