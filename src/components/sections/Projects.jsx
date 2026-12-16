import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight, FaExternalLinkAlt, FaGithub, FaPlay, FaTimes } from "react-icons/fa";
import { projectsIntro, projects, projectFilters } from "../../data/portfolioData";
import { EASE } from "../../utils/motion";
import SectionHeading from "../ui/SectionHeading";
import "../../styles/ui.css";
import "../../styles/sections.css";
import "../../styles/projects.css";

// The big screen: thumbnail first, the demo video after pressing play.
function Stage({ project }) {
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);

  if (playing) {
    return (
      <div className={`show__stage show__stage--${project.type}`}>
        {missing ? (
          <p className="show__missing">
            Demo video coming soon.
            {/* this hint is only visible while developing */}
            {import.meta.env.DEV && <code>public{project.video}</code>}
          </p>
        ) : (
          <video
            className="show__video"
            src={project.video}
            controls
            autoPlay
            playsInline
            onError={() => setMissing(true)}
          />
        )}
        <button className="show__stop" onClick={() => setPlaying(false)} aria-label="Close video">
          <FaTimes />
        </button>
      </div>
    );
  }

  return (
    <button className={`show__stage show__stage--${project.type}`} onClick={() => setPlaying(true)} aria-label={`Play ${project.title} demo`}>
      <img className="show__blur" src={project.image} alt="" />
      <img className="show__img" src={project.image} alt={`${project.title} thumbnail`} />
      <span className="show__play">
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

        <div className="filters" role="group" aria-label="Filter projects">
          {projectFilters.map((f) => (
            <button
              key={f.id}
              className={`filters__chip ${filter === f.id ? "is-active" : ""}`}
              aria-pressed={filter === f.id}
              onClick={() => pickFilter(f.id)}
            >
              {f.label}
              <span>{count(f.id)}</span>
            </button>
          ))}
        </div>

        <div className="show" style={{ "--accent": project.color }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={project.id}
              className="show__main"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <Stage project={project} />

              <div className="show__info">
                <span className="show__type">{project.type === "web" ? "Web" : "Mobile"} project</span>
                <h3>{project.title}</h3>
                <p className="show__sub">{project.subtitle}</p>
                <p className="show__desc">{project.description}</p>

                <ul className="show__tech">
                  {project.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>

                {(project.github || project.live) && (
                  <div className="show__links">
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
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="show__nav">
            <button className="show__arrow" onClick={() => step(-1)} aria-label="Previous project">
              <FaChevronLeft />
            </button>

            <div className="show__rail">
              {visible.map((p) => (
                <button
                  key={p.id}
                  className={`show__thumb ${p.id === project.id ? "is-active" : ""}`}
                  style={{ "--accent": p.color }}
                  onClick={() => setActiveId(p.id)}
                  aria-pressed={p.id === project.id}
                >
                  <img src={p.image} alt="" loading="lazy" />
                  <span>{p.title}</span>
                </button>
              ))}
            </div>

            <button className="show__arrow" onClick={() => step(1)} aria-label="Next project">
              <FaChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
