import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { FaUser, FaDownload } from "react-icons/fa";
import { personal, socials } from "../../data/portfolioData";
import { getIcon } from "../../utils/icons";
import { onMailClick } from "../../utils/mail";
import Modal from "../ui/Modal";

const traits = [
  { title: "Fresh eyes", text: "I question the defaults and ask why before I ask how." },
  { title: "Fast learner", text: "Docs first, experiments second, shipped third." },
  { title: "Honest effort", text: "I finish what I start, and I tell you when I'm stuck." },
];

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <div className="profile">
      <button
        className={`profile__btn ${open ? "is-open" : ""}`}
        onClick={() => setOpen(true)}
        aria-label="Open profile"
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <span className="profile__ring">
          <FaUser />
        </span>
      </button>

      <Modal open={open} onClose={close} labelledBy="pm-title" closeLabel="Close profile" className="pm">
        <motion.div
          className="pm__body"
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.07, delayChildren: 0.12 }}
        >
          <div className="pm__main">
          <motion.div className="pm__head" variants={item}>
            <span className="pm__avatar">{personal.name.charAt(0)}</span>
            <div>
              <strong>{personal.name}</strong>
              <span>{personal.role}</span>
            </div>
          </motion.div>

          <motion.p className="modal__eyebrow" variants={item}>
            {"// hello, stranger"}
          </motion.p>

          <motion.h2 className="modal__title" id="pm-title" variants={item}>
            Everyone starts at <em>line one.</em>
          </motion.h2>

          <motion.p className="modal__text" variants={item}>
            I don't have a work history to show you yet. What I do have is a growing pile of projects built
            after hours, a habit of finishing what I start, and a real hunger to learn. Give me a real problem
            and I'll bring the effort of someone who is still eager to prove it.
          </motion.p>


          <motion.p className="pm__status" variants={item}>
            <i />
            {personal.availability}
          </motion.p>
          </div>

          <div className="pm__side">
          <motion.ul className="pm__traits" variants={item}>
            {traits.map((t) => (
              <li key={t.title}>
                <b>{t.title}</b>
                <span>{t.text}</span>
              </li>
            ))}
          </motion.ul>
          </div>

          <motion.div className="pm__foot" variants={item}>
            <div className="pm__socials">
              {socials.map((s) => {
                const Icon = getIcon(s.icon);
                const isMail = s.href.startsWith("mailto:");
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    {...(isMail
                      ? { onClick: onMailClick({ to: personal.email }) }
                      : { target: "_blank", rel: "noreferrer" })}
                    aria-label={s.label}
                    title={s.label}
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>

            <a className="pm__btn" href={personal.resumeUrl} download>
              <FaDownload aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </motion.div>

          <motion.p className="pm__quote" variants={item}>
            {"// no experience yet. plenty of motivation."}
          </motion.p>
        </motion.div>
      </Modal>
    </div>
  );
}
