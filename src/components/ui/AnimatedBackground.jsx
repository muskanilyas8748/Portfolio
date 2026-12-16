import { useEffect } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { sectionIds } from "../../data/portfolioData";

// Where the red glow sits for each section (percent of the viewport).
// The glow follows the scroll position and glides from one spot to the next.
const RED = {
  home: { left: 72, top: 48, scale: 1, opacity: 1 }, //       right (behind the hero image)
  about: { left: 16, top: 50, scale: 1, opacity: 0.95 }, //   left
  skills: { left: 84, top: 50, scale: 1, opacity: 0.95 }, //   right
  projects: { left: 16, top: 52, scale: 1, opacity: 0.9 }, //  left
  experience: { left: 84, top: 50, scale: 1, opacity: 0.95 }, // right
  contact: { left: 16, top: 56, scale: 1.05, opacity: 1 }, //  left
};

// scroll position at which each section sits in the middle of the screen
const STOPS = { list: sectionIds.map((_, i) => i) };

const SPRING = { stiffness: 70, damping: 22, mass: 0.9 };

// Linear interpolation of `value` across the scroll stops
function lerpStops(y, stops, values) {
  if (y <= stops[0]) return values[0];
  for (let i = 1; i < stops.length; i += 1) {
    if (y <= stops[i]) {
      const span = stops[i] - stops[i - 1] || 1;
      const t = (y - stops[i - 1]) / span;
      return values[i - 1] + (values[i] - values[i - 1]) * t;
    }
  }
  return values[values.length - 1];
}

export default function AnimatedBackground() {
  const { scrollY } = useScroll();
  useEffect(() => {
    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      let last = -1;
      STOPS.list = sectionIds.map((id, i) => {
        const el = document.getElementById(id);
        let y = 0;
        if (i > 0 && el) {
          y = el.offsetTop + el.offsetHeight / 2 - window.innerHeight / 2;
        }
        y = Math.min(Math.max(y, 0), Math.max(max, 0));
        y = Math.max(y, last + 1); // keep the stops in increasing order
        last = y;
        return y;
      });
      scrollY.set(scrollY.get()); // refresh the glow after a resize
    };
    measure();
    const timer = setTimeout(measure, 600); // sections finish laying out
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", measure);
    };
  }, [scrollY]);

  const useTrack = (map, key) =>
    useSpring(
      useTransform(scrollY, (y) =>
        lerpStops(y, STOPS.list, sectionIds.map((id) => map[id][key]))
      ),
      SPRING
    );

  const redLeft = useTrack(RED, "left");
  const redTop = useTrack(RED, "top");
  const redScale = useTrack(RED, "scale");
  const redOpacity = useTrack(RED, "opacity");

  const pct = (v) => `${v}%`;
  const left = useTransform(redLeft, pct);
  const top = useTransform(redTop, pct);

  return (
    <div className="bg-fx" aria-hidden="true">
      <motion.div
        className="bg-fx__red"
        style={{ left, top, x: "-50%", y: "-50%", scale: redScale, opacity: redOpacity }}
      />
    </div>
  );
}