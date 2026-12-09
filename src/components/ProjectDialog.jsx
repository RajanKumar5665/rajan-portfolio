import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import BrandIcon from "./BrandIcon";
import { EASE, useMotionPref } from "../hooks/motionCore";
import ProjectCover from "./ProjectCover";

/**
 * Uses the native <dialog> element: focus is trapped, Escape closes it,
 * and the background is inert. Focus returns to the card via onClose.
 */
export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  const { enabled } = useMotionPref();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      dialog.showModal();
      document.body.classList.add("no-scroll");
    }
    if (!project && dialog.open) dialog.close();
  }, [project]);

  useEffect(() => {
    const dialog = ref.current;
    const handleClose = () => {
      document.body.classList.remove("no-scroll");
      onClose();
    };
    dialog?.addEventListener("close", handleClose);
    return () => dialog?.removeEventListener("close", handleClose);
  }, [onClose]);

  const onBackdrop = (e) => {
    if (e.target === ref.current) ref.current.close();
  };

  return (
    <dialog ref={ref} className="project-dialog" aria-labelledby="dialog-title" onClick={onBackdrop}>
      {project && (
        <motion.div
          key={project.id}
          className="dialog-body"
          initial={enabled ? { opacity: 0, y: 40 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <button type="button" className="dialog-close" onClick={() => ref.current.close()} aria-label="Close project details">
            <X size={22} />
          </button>

          <div className="dialog-media">
            <ProjectCover project={project} sizes="(max-width: 800px) 100vw, 55vw" eager />
          </div>

          <div className="dialog-content">
            <div className="project-meta">
              <span className="tag">{project.category}</span>
              {project.year && <span className="project-year">{project.year}</span>}
            </div>
            <h3 id="dialog-title" className="dialog-title">
              {project.title}
            </h3>
            <p className="dialog-desc">{project.description}</p>

            {project.role && (
              <p className="dialog-role">
                <span className="label">Role</span> {project.role}
              </p>
            )}

            {project.highlights?.length > 0 && (
              <>
                <h4 className="label">Highlights</h4>
                <ul className="dialog-list">
                  {project.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </>
            )}

            {project.tools?.length > 0 && (
              <>
                <h4 className="label">Stack</h4>
                <ul className="chip-list">
                  {project.tools.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <div className="dialog-actions">
              {project.liveUrl && (
                <a className="btn btn-accent" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Live demo <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              )}
              {project.sourceUrl && (
                <a className="btn btn-ghost" href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
                  <BrandIcon name="github" /> GitHub
                </a>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </dialog>
  );
}
