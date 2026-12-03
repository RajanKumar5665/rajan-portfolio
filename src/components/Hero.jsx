import portrait from "../assets/profileimg.png";
import { CONTACT, HERO_CONTENT, RESUME_URL } from "../constants";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-role">Full-stack developer</p>
        <h1 id="hero-title">Rajan<br /><span>Mandal</span></h1>
        <p className="hero-description">{HERO_CONTENT}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">View my work</a>
          <a className="button button-outline" href={RESUME_URL} download="Rajan_Mandal_Resume.pdf">
            Download résumé
          </a>
        </div>
      </div>
      <figure className="hero-portrait">
        <img src={portrait} alt="Rajan Mandal" width={1254} height={1254} fetchPriority="high" />
        <figcaption>
          <span>Based in</span>
          <span>{CONTACT.address}</span>
        </figcaption>
      </figure>
    </section>
  );
}
