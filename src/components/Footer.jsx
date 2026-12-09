import { ArrowUp } from "lucide-react";
import { site } from "../config/site";
import BrandIcon from "./BrandIcon";

export default function Footer() {
  const { identity, contact } = site;
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <a href="#top" className="wordmark footer-wordmark" aria-label={`${identity.fullName}, back to top`}>
          {identity.firstName}
          <span className="wordmark-last">{identity.lastName}</span>
        </a>
        <p className="footer-copy">
          © {new Date().getFullYear()} {identity.fullName} / Built with React and Framer Motion
        </p>
        <ul className="footer-links">
          {contact.github && (
            <li>
              <a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <BrandIcon name="github" />
              </a>
            </li>
          )}
          {contact.linkedin && (
            <li>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <BrandIcon name="linkedin" />
              </a>
            </li>
          )}
          {contact.upwork && (
            <li>
              <a href={contact.upwork} target="_blank" rel="noopener noreferrer" aria-label="Upwork">
                <BrandIcon name="upwork" />
              </a>
            </li>
          )}
          {contact.fiverr && (
            <li>
              <a href={contact.fiverr} target="_blank" rel="noopener noreferrer" aria-label="Fiverr">
                <BrandIcon name="fiverr" size={22} />
              </a>
            </li>
          )}
          <li>
            <a href="#top" aria-label="Back to top">
              <ArrowUp size={18} aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
