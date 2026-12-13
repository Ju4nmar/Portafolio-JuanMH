import GravityStars from "./ui/gravity-stars";
import { SITE } from "../data/siteConfig";

export default function Footer() {
  return (
    <footer>
      <GravityStars count={110} connectDistance={90} tint={0.65} color="#a9cbff">
        <div className="container footer-content">
          <h3>{SITE.name}</h3>
          <p>{SITE.role}</p>

          <div className="footer-social">
            <a aria-label="GitHub" href={SITE.github} target="_blank" rel="noreferrer">
              <i className="fab fa-github"></i>
            </a>

            <a aria-label="LinkedIn" href={SITE.linkedin} target="_blank" rel="noreferrer">
              <i className="fab fa-linkedin"></i>
            </a>
          </div>

          <span>© 2026 {SITE.name}</span>
        </div>
      </GravityStars>
    </footer>
  );
}
