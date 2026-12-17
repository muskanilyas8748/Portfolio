import { useState } from "react";
import { motion } from "framer-motion";
import { FaArrowLeft, FaArrowRight, FaExternalLinkAlt, FaGithub, FaPlay, FaTimes } from "react-icons/fa";
import { projectsIntro, projects, projectFilters } from "../../data/portfolioData";
import { EASE } from "../../utils/motion";
import SectionHeading from "../ui/SectionHeading";
import "../../styles/ui.css";
import "../../styles/sections.css";
import "../../styles/projects.css";

const pad = (n) => String(n).padStart(2, "0");
const kind = (type) => (type === "web" ? "Web" : "Mobile");

// The big screen: thumbnail first, the demo video after pressing play.
function Stage({ project }) {
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);

  if (playing) {
    return (
      <div className={`pshow__stage pshow__stage--${project.type}`}>
        {missing ? (
          <p className="pshow__missing">
            Demo video coming soon.
            {/* this hint is only visible while developing */}
            {import.meta.env.DEV && <code>public{project.video}</code>}
          </p>
        ) : (
          <video
            className="pshow__video"
            src={project.video}
            controls
            autoPlay
            playsInline
            onError={() => setMissing(true)}
          />
        )}
        <button className="pshow__close" onClick={() => setPlaying(false)} aria-label="Close video">
          <FaTimes />
        </button>
      </div>
    );
  }

  return (
    <button
      className={`pshow__stage pshow__stage--${project.type}`}
      onClick={() => setPlaying(true)}
      aria-label={`Play ${project.title} demo`}
    >
      <img className="pshow__img" src={project.image} alt={`${project.title} thumbnail`} />
      <span className="pshow__play">
        <FaPlay aria-hidden="true" />
        Watch demo
      </span>
    </button>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [activeId, setActiveId] = useState(projects[0].id);

  const visible = projects.filter((p) => filter === "all" || p.type === filter);
  const index = Math.max(0, visible.findIndex((p) => p.id === activeId));
  const project = visible[index];
  const count = (id) => projects.filter((p) => id === "all" || p.type === id).length;
  const step = (by) => setActiveId(visible[(index + by + visible.length) % visible.length].id);

  const pickFilter = (id) => {
    setFilter(id);
    setActiveId(projects.find((p) => id === "all" || p.type === id).id);
  };

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <SectionHeading
          eyebrow={projectsIntro.eyebrow}
          title={projectsIntro.heading}
          description={projectsIntro.description}
        />

        <div className="ptabs" role="group" aria-label="Filter projects">
          {projectFilters.map((f) => (
            <button
              key={f.id}
              className={`ptabs__tab ${filter === f.id ? "is-active" : ""}`}
              aria-pressed={filter === f.id}
              onClick={() => pickFilter(f.id)}
            >
              {f.label}
              <sup>{count(f.id)}</sup>
            </button>
          ))}
        </div>

        <div className="pshow">
          {/* the card itself never unmounts: only its content fades in, so nothing flashes away */}
          <div className="pshow__main card">
            <motion.div
              key={`stage-${project.id}`}
              className="pshow__left"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <Stage project={project} />
            </motion.div>

            <div className="pshow__info">
              <motion.div
                key={`info-${project.id}`}
                className="pshow__details"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <span className="pshow__kind">{kind(project.type)} project</span>
                <h3>{project.title}</h3>
                <p className="pshow__sub">{project.subtitle}</p>
                <p className="pshow__desc">{project.description}</p>

                <ul className="pshow__tech">
                  {project.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>

                {(project.github || project.live) && (
                  <div className="pshow__links">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer">
                        <FaGithub /> Code
                      </a>
                    )}
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer">
                        <FaExternalLinkAlt /> Live Demo
                      </a>
                    )}
                  </div>
                )}
              </motion.div>

              <div className="pshow__nav">
                <span className="pshow__count">
                  {pad(index + 1)} / {pad(visible.length)}
                </span>
                <div className="pshow__arrows">
                  <button onClick={() => step(-1)} aria-label="Previous project">
                    <FaArrowLeft />
                  </button>
                  <button onClick={() => step(1)} aria-label="Next project">
                    <FaArrowRight />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pindex">
          <ol className="pindex__list">
            {visible.map((p, i) => (
              <li key={p.id}>
                <button
                  className={`pindex__row ${p.id === project.id ? "is-active" : ""}`}
                  onClick={() => setActiveId(p.id)}
                  aria-pressed={p.id === project.id}
                >
                  <span className="pindex__num">{pad(i + 1)}</span>
                  <span className="pindex__name">{p.title}</span>
                  <span className="pindex__sub">{p.subtitle}</span>
                  <span className="pindex__type">{kind(p.type)}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}