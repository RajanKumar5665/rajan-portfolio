import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { PROJECTS } from "../constants";
import SectionHeader from "./SectionHeader";

const formatIndex = (number) => String(number).padStart(2, "0");

export default function Project() {
  const viewportRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const lastIndex = PROJECTS.length - 1;

  function goToProject(index) {
    const viewport = viewportRef.current;
    const slide = viewport?.children[index];
    if (!slide) return;

    viewport.scrollTo({
      left: slide.offsetLeft,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  function updateActiveProject({ currentTarget }) {
    const step = currentTarget.children[1]?.offsetLeft;
    if (step) {
      const nearest = Math.round(currentTarget.scrollLeft / step);
      setActiveIndex(Math.min(lastIndex, Math.max(0, nearest)));
    }
  }

  function handleKeyboard(event) {
    if (event.target !== event.currentTarget) return;

    const destinations = {
      ArrowLeft: Math.max(0, activeIndex - 1),
      ArrowRight: Math.min(lastIndex, activeIndex + 1),
      Home: 0,
      End: lastIndex,
    };
    const destination = destinations[event.key];
    if (!Number.isInteger(destination)) return;

    event.preventDefault();
    goToProject(destination);
  }

  return (
    <div className="pb-24 pt-8 section-shell">
      <SectionHeader
        number="03"
        label="// PROJECTS_ARCHIVE"
        title="Featured Projects"
        subtitle="Real-world MERN applications — auth, ecommerce, hiring & AI tools."
      />

      <motion.div
        className="project-carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured projects"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="project-carousel-toolbar">
          <p className="project-carousel-count" aria-hidden="true">
            <span>{formatIndex(activeIndex + 1)}</span> / {formatIndex(PROJECTS.length)}
          </p>
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            Project {activeIndex + 1} of {PROJECTS.length}: {PROJECTS[activeIndex].title}
          </p>
          <div className="project-carousel-buttons">
            <button type="button" aria-label="Previous project" aria-controls="project-slides" aria-disabled={activeIndex === 0} onClick={() => goToProject(activeIndex - 1)}>
              Previous
            </button>
            <button type="button" aria-label="Next project" aria-controls="project-slides" aria-disabled={activeIndex === lastIndex} onClick={() => goToProject(activeIndex + 1)}>
              Next
            </button>
          </div>
        </div>

        <div
          id="project-slides"
          className="project-carousel-viewport"
          tabIndex={0}
          role="group"
          aria-label="Project slides. Use the left and right arrow keys to browse."
          data-lenis-prevent
          ref={viewportRef}
          onScroll={updateActiveProject}
          onKeyDown={handleKeyboard}
        >
          {PROJECTS.map((project, index) => {
            const isActive = index === activeIndex;

            return (
              <article
                key={project.title}
                className="project-slide"
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${PROJECTS.length}`}
                data-active={isActive}
                inert={isActive ? undefined : ""}
              >
                <div className="project-slide-artwork">
                  <img
                    src={project.image}
                    alt={project.title}
                    width={1024}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="project-slide-content">
                  <div className="project-slide-meta">
                    <span>PROJECT_{formatIndex(index + 1)}</span>
                    <span>STATUS: DEPLOYED</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p className="project-slide-description">{project.description}</p>
                  <div className="project-slide-tools">
                    {project.technologies.map((tech) => <span key={tech} className="cyber-tag">{tech}</span>)}
                  </div>
                  <div className="project-slide-links">
                    {project.liveLink && (
                      <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                        <FaExternalLinkAlt aria-hidden="true" /> Live demo
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <FaGithub aria-hidden="true" /> GitHub
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="project-carousel-picker" role="group" aria-label="Choose a project">
          {PROJECTS.map((project, index) => (
            <button
              key={project.title}
              type="button"
              aria-label={`Show ${project.title}`}
              aria-controls="project-slides"
              aria-current={activeIndex === index ? "true" : undefined}
              title={project.title}
              onClick={() => goToProject(index)}
            >
              <img src={project.image} alt="" width={1024} height={1024} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
