import { useCallback, useEffect, useState } from "react";
import Preloader from "./components/ui/Preloader";
import AnimatedBackground from "./components/ui/AnimatedBackground";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Contact from "./components/sections/Contact";
import "./styles/ui.css";

export default function App() {
  const [loading, setLoading] = useState(true); // preloader mounted
  const [showSite, setShowSite] = useState(false); // site mounted

  const handleExitStart = useCallback(() => setShowSite(true), []);
  const handleDone = useCallback(() => setLoading(false), []);

  // always start at the top, and lock scrolling while the preloader plays
  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
  }, [loading]);

  return (
    <>
      {loading && <Preloader onExitStart={handleExitStart} onComplete={handleDone} />}

      {showSite && (
        <>
          <AnimatedBackground />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
