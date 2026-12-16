import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaBars, FaDownload, FaTimes } from "react-icons/fa";
import { navLinks, sectionIds, personal } from "../../data/portfolioData";
import { useActiveSection, useScrollProgress } from "../../hooks/useScrollProgress";
import ProfileMenu from "./ProfileMenu";
import SubNav from "./SubNav";
import "../../styles/layout.css";

export default function Navbar() {
  const active = useActiveSection(sectionIds);
  const progress = useScrollProgress();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // both bars stay fixed; the header only gets its background after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the mobile menu when the screen gets wide
  useEffect(() => {
    const onResize = () => window.innerWidth > 860 && setOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <motion.header
      className={`nav ${scrolled || open ? "is-scrolled" : ""}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Main bar */}
      <div className="container nav__inner">
        <a href="#home" className="nav__logo" aria-label={`${personal.name} home`}>
          {personal.name}
          <span className="nav__logo-dot" />
        </a>

        <nav className="nav__links" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`nav__link ${active === link.id ? "is-active" : ""}`}
              aria-current={active === link.id ? "page" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__right">
          <a href={personal.resumeUrl} className="nav__cv" download>
            <FaDownload aria-hidden="true" />
            <span>Download CV</span>
          </a>

          <ProfileMenu />

          <button
            className="nav__toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Second bar */}
      <SubNav active={active} />

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="nav__mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav__mobile-link ${active === link.id ? "is-active" : ""}`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={personal.resumeUrl}
              className="btn btn--primary nav__mobile-cta"
              download
              onClick={() => setOpen(false)}
            >
              <span>Download CV</span>
              <span className="btn__icon">
                <FaDownload />
              </span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Red scroll line: bottom of the whole header, below both bars */}
      <div className="nav__progress" style={{ transform: `scaleX(${progress})` }} />
    </motion.header>
  );
}