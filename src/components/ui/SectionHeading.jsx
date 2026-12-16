import { motion } from "framer-motion";
import { fadeUp, stagger, viewport } from "../../utils/motion";

export default function SectionHeading({ eyebrow, title, description, align = "left" }) {
  return (
    <motion.div
      className={`sh sh--${align}`}
      variants={stagger(0.12)}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
    >
      <motion.span className="sh__eyebrow" variants={fadeUp}>
        {eyebrow}
      </motion.span>
      <motion.h2 className="sh__title silver-text" variants={fadeUp}>
        {title}
      </motion.h2>
      {description && (
        <motion.p className="sh__desc" variants={fadeUp}>
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
