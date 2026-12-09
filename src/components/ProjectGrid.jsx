import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Search } from "lucide-react";
import { projects } from "../data/projects";
import { MaskReveal, Reveal } from "../hooks/motion";
import { EASE, useMotionPref } from "../hooks/motionCore";
import ProjectCover from "./ProjectCover";
import ProjectDialog from "./ProjectDialog";

const pad = (n) => String(n).padStart(2, "0");

/** One project card: framed cover with a label, then number, title and meta. */
function WorkCard({ project, number, wide, onOpen }) {
  const ref = useRef(null);
  const { enabled } = useMotionPref();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], enabled ? ["-6%", "6%"] : ["0%", "0%"]);
  return (
    <button ref={ref} type="button" className={`work-card${wide ? " is-wide" : ""}`} onClick={onOpen} aria-haspopup="dialog">
      <span className="work-media">
        <motion.span className="work-media-inner" style={{ y }}>
          <ProjectCover project={project} sizes={wide ? "(max-width: 800px) 100vw, 1240px" : "(max-width: 800px) 100vw, 620px"} />
        </motion.span>
        <span className="work-label">{project.liveUrl ? "Live" : project.category}</span>
        <span className="work-open" aria-hidden="true">
          <ArrowUpRight size={22} />
        </span>
      </span>
      <span className="work-info">
        <span className="work-num">{pad(number)}</span>
        <span className="work-text">
          <span className="work-title">{project.title}</span>
          <span className="work-meta">
            {project.category}
            {project.year ? ` / ${project.year}` : ""}
          </span>
        </span>
        <ArrowUpRight className="work-arrow" size={20} aria-hidden="true" />
      </span>
    </button>
  );
}

export default function ProjectGrid() {
  const { enabled } = useMotionPref();
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState(null);
  const triggerRef = useRef(null);

  const categories = useMemo(() => ["All", ...new Set(projects.map((p) => p.category))], []);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = projects.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (!q) return true;
      return [p.title, p.subtitle, p.summary, p.category, ...p.tools, ...p.highlights].join(" ").toLowerCase().includes(q);
    });
    // Featured project leads the grid.
    return [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }, [category, query]);

  const openProject = projects.find((p) => p.id === openId) || null;
  const open = (id, e) => {
    triggerRef.current = e.currentTarget;
    setOpenId(id);
  };
  const close = () => {
    setOpenId(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <Reveal className="block-head">
          <div>
            <span className="eyebrow">01 / Selected work</span>
            <h2 id="work-title" className="block-title">
              <MaskReveal>
                Work that <span className="accent">speaks</span>
              </MaskReveal>
            </h2>
          </div>
          <p className="block-count">
            <span>{pad(projects.length)}</span> projects
          </p>
        </Reveal>

        {projects.length === 0 ? (
          <p className="empty-state">Projects are on their way, check back soon.</p>
        ) : (
          <>
            <Reveal className="work-tabs" role="group" aria-label="Filter projects by category">
              {categories.map((c) => (
                <button key={c} type="button" className={`work-tab${category === c ? " is-active" : ""}`} aria-pressed={category === c} onClick={() => setCategory(c)}>
                  {c}
                  {category === c && <motion.span layoutId="tab-underline" className="work-tab-line" />}
                </button>
              ))}
            </Reveal>
            <Reveal>
              <label className="work-search">
                <Search size={18} aria-hidden="true" />
                <span className="work-search-label">Search</span>
                <input type="search" placeholder="Title or category" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search projects" />
              </label>
            </Reveal>

            <p className="sr-only" aria-live="polite">
              {filtered.length} project{filtered.length === 1 ? "" : "s"} shown
            </p>

            {filtered.length === 0 ? (
              <p className="empty-state">
                No projects match your search.{" "}
                <button
                  type="button"
                  className="btn-link"
                  onClick={() => {
                    setQuery("");
                    setCategory("All");
                  }}
                >
                  Clear filters
                </button>
              </p>
            ) : (
              <ul className="work-grid">
                <AnimatePresence mode="popLayout" initial={false}>
                  {filtered.map((p, i) => (
                    <motion.li
                      key={p.id}
                      layout={enabled}
                      className={i === 0 ? "is-wide" : undefined}
                      initial={enabled ? { opacity: 0, y: 60 } : false}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      exit={enabled ? { opacity: 0, transition: { duration: 0.2 } } : undefined}
                      transition={{ duration: 0.8, delay: enabled ? (i % 2) * 0.1 : 0, ease: EASE }}
                    >
                      <WorkCard project={p} number={projects.indexOf(p) + 1} wide={i === 0} onOpen={(e) => open(p.id, e)} />
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </>
        )}
      </div>
      <ProjectDialog project={openProject} onClose={close} />
    </section>
  );
}
