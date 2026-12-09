import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { site } from "../config/site";
import { experience } from "../data/experience";
import { projects } from "../data/projects";
import { MaskReveal, Reveal } from "../hooks/motion";
import { EASE } from "../hooks/motionCore";

const pad = (n) => String(n).padStart(2, "0");

function JourneyRow({ item, defaultOpen, index }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  return (
    <Reveal as="li" delay={index * 0.06} className={`jr${open ? " is-open" : ""}`}>
      <h4 className="jr-heading">
        <button type="button" className="jr-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((v) => !v)}>
          <span className="jr-period">
            {item.period}
          </span>
          <span className="jr-main">
            <span className="jr-title">{item.title}</span>
            <span className="jr-org">{item.org}</span>
          </span>
          <Plus className="jr-icon" size={20} aria-hidden="true" />
        </button>
      </h4>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            className="jr-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <div className="jr-panel-inner">
              <p>{item.description}</p>
              {item.tags?.length > 0 && <p className="jr-tags">{item.tags.join(" / ")}</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Reveal>
  );
}

export default function Experience() {
  const showExp = site.preferences.showExperience && experience.length > 0;
  if (!showExp && projects.length === 0) return null;

  return (
    <section id="experience" className="section" aria-labelledby="exp-title">
      <div className="container">
        <Reveal className="block-head">
          <div>
            <span className="eyebrow">03 / The journey</span>
            <h2 id="exp-title" className="block-title">
              <MaskReveal>
                Keep building <span className="accent">keep shipping</span>
              </MaskReveal>
            </h2>
          </div>
        </Reveal>

        <div className="journey-grid">
          {showExp && (
            <div>
              <p className="col-label">Experience &amp; milestones</p>
              <ol className="jr-list">
                {experience.map((it, i) => (
                  <JourneyRow key={it.title} item={it} index={i} defaultOpen={i === 0} />
                ))}
              </ol>
            </div>
          )}

          {projects.length > 0 && (
            <Reveal className="shipped" delay={0.15}>
              <p className="col-label">A few milestones</p>
              <p className="shipped-title">
                Shipped
                <br />
                <span className="accent">Built end to end</span>
              </p>
              <ul className="shipped-list">
                {projects.map((p, i) => (
                  <li key={p.id}>
                    <a href={p.liveUrl || "#work"} {...(p.liveUrl ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="shipped-row">
                      <span className="shipped-num">{pad(i + 1)}</span>
                      <span className="shipped-main">
                        <span className="shipped-name">{p.title}</span>
                        <span className="shipped-meta">
                          {p.category}
                          {p.year ? ` / ${p.year}` : ""}
                        </span>
                      </span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
