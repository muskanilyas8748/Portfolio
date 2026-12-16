import { useEffect, useRef, useState } from "react";
import "../../styles/preloader.css";

const DELAY = 500; // wait before starting
const DUR = 3600; // counter 0 to 100
const HOLD = 900; // pause at 100%
const EXIT = 900; // slide-up time

export default function Preloader({
  onExitStart,
  onComplete,
  name = "MUSKAN",
  role = "Full Stack Developer",
}) {
  const [ready, setReady] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const topRef = useRef(null);
  const dotRef = useRef(null);
  const pcRef = useRef(null);
  const stRef = useRef(null);
  const fillRef = useRef(null);

  useEffect(() => {
    let raf;
    let exitTimer;
    let phase = 0;
    const t0 = performance.now();

    const fadeIn = requestAnimationFrame(() => setReady(true));

    const frame = (now) => {
      const t = now - t0;
      const p = Math.min(Math.max((t - DELAY) / DUR, 0), 1);
      const e = 1 - Math.pow(1 - p, 2.2); // smooth ease-out
      const v = Math.round(e * 100);

      if (pcRef.current) pcRef.current.textContent = String(v).padStart(3, "0") + "%";
      if (fillRef.current) fillRef.current.style.width = e * 100 + "%";
      if (topRef.current) topRef.current.style.setProperty("--p", e * 106 + "%");
      if (stRef.current) stRef.current.textContent = v >= 100 ? "Welcome" : "Portfolio 2026";

      if (v >= 100 && phase === 0) {
        phase = 1;
        dotRef.current?.classList.add("on");
      }

      if (phase === 1 && t >= DELAY + DUR + HOLD) {
        phase = 2;
        setLeaving(true);
        onExitStart?.();
        exitTimer = setTimeout(() => onComplete?.(), EXIT);
        return; // stop the loop
      }

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(fadeIn);
      cancelAnimationFrame(raf);
      clearTimeout(exitTimer);
    };
  }, [onComplete, onExitStart]);

  return (
    <div
      className={`preloader ${ready ? "go" : ""} ${leaving ? "out" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="preloader__glow" />
      <div className="preloader__stack">
        <h1 className="preloader__name" aria-label={name}>
          <span className="preloader__nm">
            <span className="preloader__base">{name}</span>
            <span className="preloader__top" ref={topRef} aria-hidden="true">
              {name}
            </span>
          </span>
          <i className="preloader__dot" ref={dotRef} />
        </h1>

        <p className="preloader__tag">{role}</p>

        <div className="preloader__row">
          <span ref={stRef} className="preloader__status">
            Loading
          </span>
          <span ref={pcRef} className="preloader__percent">
            000%
          </span>
        </div>
        <div className="preloader__track">
          <div className="preloader__fill" ref={fillRef} />
        </div>
      </div>
    </div>
  );
}
