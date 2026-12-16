import { FaArrowUp } from "react-icons/fa";
import { footer, socials, personal } from "../../data/portfolioData";
import { getIcon } from "../../utils/icons";
import "../../styles/layout.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#home" className="nav__logo">
            {personal.name}
            <span className="nav__logo-dot" />
          </a>
          <p>{footer.text}</p>
        </div>

        <div className="socials">
          {socials.map((s) => {
            const Icon = getIcon(s.icon);
            return (
              <a key={s.label} className="social-btn" href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                <Icon />
              </a>
            );
          })}
        </div>

        <a href="#home" className="footer__top">
          Back to top <FaArrowUp />
        </a>
      </div>
    </footer>
  );
}
