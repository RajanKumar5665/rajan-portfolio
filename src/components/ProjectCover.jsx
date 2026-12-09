import { Dumbbell, GraduationCap, Landmark, ShoppingBag, SquareKanban } from "lucide-react";

const ICONS = { kanban: SquareKanban, school: GraduationCap, cart: ShoppingBag, gym: Dumbbell, temple: Landmark };

/** Project screenshot, or a designed icon cover when no screenshot exists. */
export default function ProjectCover({ project, sizes, eager = false, compact = false }) {
  if (project.coverImage) {
    return (
      <img
        src={project.coverImage}
        srcSet={project.coverSrcSet || undefined}
        sizes={sizes}
        width={1200}
        height={655}
        alt={`Screenshot of ${project.title}`}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    );
  }
  const Icon = ICONS[project.icon] || SquareKanban;
  return (
    <div
      className={`icon-cover${compact ? " is-compact" : ""}`}
      style={{ "--hue": project.hue || "#e32b3c" }}
      role="img"
      aria-label={`${project.title} illustration`}
    >
      <Icon className="icon-cover-glyph" strokeWidth={1.25} aria-hidden="true" />
      {!compact && <span className="icon-cover-name">{project.subtitle || project.category}</span>}
    </div>
  );
}
