import { CONTACT } from "../constants";

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="contact-copy">
        <h2 id="contact-title">Let’s talk.</h2>
        <p>I’m open to full-time roles, internships, and freelance projects.</p>
        <a className="button button-primary" href={`mailto:${CONTACT.email}`}>Email me</a>
      </div>
      <address className="contact-links">
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        <a href={`tel:${CONTACT.phoneNo.replace(/\s/g, "")}`}>{CONTACT.phoneNo}</a>
        <div>
          <a href={CONTACT.linkedin}>LinkedIn</a>
          <a href={CONTACT.github}>GitHub</a>
        </div>
      </address>
    </section>
  );
}
