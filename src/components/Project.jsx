import { CONTACT, PROJECTS } from "../constants";

export default function Project() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">Selected work</h2>
        <a className="text-link" href={CONTACT.github}>More on GitHub</a>
      </div>
      <div className="project-grid">
        {PROJECTS.map((project) => (
          <article className={`project project-${project.theme}`} key={project.title}>
            <a className="project-media" href={project.liveLink} aria-label={`Open ${project.title} demo`}>
              <img src={project.image} alt="" width={1024} height={1024} loading="lazy" decoding="async" />
            </a>
            <div className="project-copy">
              <p className="eyebrow">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="tags" aria-label="Technologies">
                {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
              <div className="project-actions">
                <a className="text-link" href={project.liveLink} aria-label={`Live demo for ${project.title}`}>Live demo</a>
                <a className="text-link" href={project.github} aria-label={`Source code for ${project.title}`}>Source code</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
