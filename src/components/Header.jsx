import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { site } from "../config/site";
import { useActiveSection } from "../hooks/useActiveSection";

export default function Header({ links }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(links.map((l) => l.id));
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });
  const menuButton = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("no-scroll");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [open]);

  return (
    <>
      <header className={`site-header${scrolled || open ? " is-scrolled" : ""}`}>
        <motion.div
          className="scroll-progress"
          style={{ scaleX: progress }}
          aria-hidden="true"
        />
        <div className="header-inner container">
          <a
            href="#top"
            className="wordmark"
            aria-label={`${site.identity.fullName}, back to top`}
          >
            {site.identity.firstName}
            <span className="wordmark-last">{site.identity.lastName}</span>
          </a>

          <nav className="nav-desktop" aria-label="Primary">
            <ul>
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    className={active === l.id ? "is-active" : undefined}
                    aria-current={active === l.id ? "true" : undefined}
                  >
                    {l.label}
                    {active === l.id && (
                      <motion.span
                        layoutId="nav-dot"
                        className="nav-indicator"
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <a className="btn btn-small btn-accent hide-sm" href="#contact">
              Let’s talk
            </a>
            <button
              ref={menuButton}
              type="button"
              className="menu-button"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <nav
        id="mobile-nav"
        className={`nav-mobile${open ? " is-open" : ""}`}
        aria-label="Mobile"
        hidden={!open}
      >
        <ul>
          {links.map((l, i) => (
            <li key={l.id} style={{ "--i": i }}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className={active === l.id ? "is-active" : undefined}
              >
                <span className="nav-num">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="btn btn-accent" href={`mailto:${site.contact.email}`}>
          {site.contact.email}
        </a>
      </nav>
    </>
  );
}
