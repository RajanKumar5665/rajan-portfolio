import { ABOUT_TEXT, EDUCATION, EXPERIENCE, SKILLS } from "../constants";

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="about-intro">
        <h2 id="about-title">About me</h2>
        <div>
          <p className="about-lead">{ABOUT_TEXT}</p>
          <p id="hobbies">Away from the keyboard, I play chess and cricket, work out, and listen to music.</p>
        </div>
      </div>
      <div className="about-details">
        <section id="technologies" aria-labelledby="skills-title">
          <h3 id="skills-title">Tools I work with</h3>
          <dl className="skills-list">
            {SKILLS.map(({ area, tools }) => (
              <div key={area}>
                <dt>{area}</dt>
                <dd>{tools.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </section>
        <div>
          <section id="experience" aria-labelledby="experience-title">
            <h3 id="experience-title">Certifications</h3>
            <ul className="timeline">
              {EXPERIENCE.map(({ title, detail }) => (
                <li key={title}><strong>{title}</strong><span>{detail}</span></li>
              ))}
            </ul>
          </section>
          <section id="education" className="education" aria-labelledby="education-title">
            <h3 id="education-title">Education</h3>
            <ul className="timeline">
              {EDUCATION.map(({ title, detail }) => (
                <li key={title}><strong>{title}</strong><span>{detail}</span></li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}
