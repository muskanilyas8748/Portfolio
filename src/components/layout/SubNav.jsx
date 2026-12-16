import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaCheck, FaRegClock, FaRegCopy } from "react-icons/fa";
import { navLinks, personal } from "../../data/portfolioData";
import { openMail } from "../../utils/mail";

const pad = (n) => String(n).padStart(2, "0");

// live local time, updates every few seconds
function useLocalTime(timeZone) {
  const format = () =>
    new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone }).format(new Date());
  const [time, setTime] = useState(format);

  useEffect(() => {
    const id = setInterval(() => setTime(format()), 15000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone]);

  return time;
}

export default function SubNav({ active }) {
  const time = useLocalTime(personal.timezone);
  const [copied, setCopied] = useState(false);

  const index = Math.max(
    0,
    navLinks.findIndex((l) => l.id === active)
  );
  const current = navLinks[index];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      openMail({ to: personal.email });
    }
  };

  return (
    <div className="subnav">
      <div className="container subnav__inner">
        <div className="subnav__status">
          <i className="subnav__pulse" />
          <span>{personal.availabilityShort}</span>
        </div>

        <div className="subnav__section" aria-live="polite">
          <span className="subnav__index">
            {pad(index + 1)}
            <em>/{pad(navLinks.length)}</em>
          </span>
          <span className="subnav__sep" />
          <AnimatePresence mode="wait">
            <motion.span
              key={current.id}
              className="subnav__label"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              {current.label}
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="subnav__meta">
          <span className="subnav__time">
            <FaRegClock aria-hidden="true" />
            {personal.location} · {time}
          </span>
          <button className="subnav__copy" onClick={copyEmail} aria-label="Copy email address">
            {copied ? <FaCheck aria-hidden="true" /> : <FaRegCopy aria-hidden="true" />}
            <span>{copied ? "Copied" : personal.email}</span>
          </button>
        </div>
      </div>
    </div>
  );
}