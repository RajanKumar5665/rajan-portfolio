import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Plus, Send } from "lucide-react";
import { site } from "../config/site";
import { projects } from "../data/projects";
import { MaskReveal, Reveal } from "../hooks/motion";
import { EASE } from "../hooks/motionCore";
import BrandIcon from "./BrandIcon";
import HireLinks from "./HireLinks";
import Magnetic from "./Magnetic";

const { contact, preferences, identity } = site;
const featured = projects.find((p) => p.featured && p.coverImage);

const handle = (url) => url.replace(/\/+$/, "").split("/").pop();

const rows = [
  contact.email && { label: "Email", value: contact.email, href: `mailto:${contact.email}`, icon: <Mail size={16} /> },
  contact.linkedin && { label: "LinkedIn", value: identity.fullName, href: contact.linkedin, icon: <BrandIcon name="linkedin" size={16} />, external: true },
  contact.github && { label: "GitHub", value: handle(contact.github), href: contact.github, icon: <BrandIcon name="github" size={16} />, external: true },
  contact.upwork && { label: "Upwork", value: "Hire me on Upwork", href: contact.upwork, icon: <BrandIcon name="upwork" size={16} />, external: true },
  contact.fiverr && { label: "Fiverr", value: "Hire me on Fiverr", href: contact.fiverr, icon: <BrandIcon name="fiverr" size={18} />, external: true },
  identity.location && { label: "Based in", value: identity.location, icon: <MapPin size={16} /> },
].filter(Boolean);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [opened, setOpened] = useState(false);

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!values.name.trim()) next.name = "Please add your name.";
    if (!EMAIL_RE.test(values.email)) next.email = "Please enter a valid email.";
    if (values.message.trim().length < 10) next.message = "A few more words, please (10+ characters).";
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`cf-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    const subject = encodeURIComponent(`Portfolio enquiry from ${values.name.trim()}`);
    const body = encodeURIComponent(`${values.message.trim()}\n\n${values.name.trim()} (${values.email.trim()})`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  const field = (key, label, props = {}) => (
    <div className={`field${errors[key] ? " has-error" : ""}${key === "message" ? " field-wide" : ""}`}>
      <label htmlFor={`cf-${key}`}>{label}</label>
      {key === "message" ? (
        <textarea id={`cf-${key}`} rows={4} value={values[key]} onChange={set(key)} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `cf-${key}-err` : undefined} {...props} />
      ) : (
        <input id={`cf-${key}`} value={values[key]} onChange={set(key)} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `cf-${key}-err` : undefined} {...props} />
      )}
      {errors[key] && (
        <p id={`cf-${key}-err`} className="field-error">
          {errors[key]}
        </p>
      )}
    </div>
  );

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      {field("name", "Your name", { type: "text", autoComplete: "name" })}
      {field("email", "Your email", { type: "email", autoComplete: "email" })}
      {field("message", "Message")}
      <div className="form-foot">
        <button type="submit" className="btn btn-accent btn-square">
          Open in email app <Send size={17} aria-hidden="true" />
        </button>
        <p className="form-note" role="status">
          {opened
            ? "Your email app should now have a draft ready, just hit send there. Nothing is sent from this page."
            : "This opens a pre filled draft in your email app. Nothing is sent from this page."}
        </p>
      </div>
    </form>
  );
}

export default function Contact() {
  const [formOpen, setFormOpen] = useState(false);
  const formId = useId();

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-grid">
          <Reveal className="contact-intro">
            <span className="eyebrow">04 / Your next project</span>
            <h2 id="contact-title" className="block-title contact-title">
              <MaskReveal>Let’s build</MaskReveal>
              <br />
              <MaskReveal delay={0.1}>
                <span className="accent">together</span>
              </MaskReveal>
            </h2>
            <p className="contact-lede">
              Available for new projects.
              <br />
              Have an idea or a role in mind? My inbox is open.
            </p>
            <HireLinks />
            <Magnetic strength={0.2}>
              <a className="start-convo" href={`mailto:${contact.email}`}>
                <span className="start-convo-icon" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
                Start a conversation
              </a>
            </Magnetic>
          </Reveal>

          <Reveal as="ul" className="contact-list" delay={0.1}>
            {rows.map((r) => {
              const inner = (
                <>
                  <span className="cl-icon" aria-hidden="true">
                    {r.icon}
                  </span>
                  <span className="cl-text">
                    <span className="cl-label">{r.label}</span>
                    <span className="cl-value">{r.value}</span>
                  </span>
                  {r.href && <ArrowUpRight className="cl-arrow" size={16} aria-hidden="true" />}
                </>
              );
              return (
                <li key={r.label}>
                  {r.href ? (
                    <a className="cl-row" href={r.href} {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      {inner}
                    </a>
                  ) : (
                    <div className="cl-row">{inner}</div>
                  )}
                </li>
              );
            })}
          </Reveal>

          {featured && (
            <Reveal className="contact-reel" delay={0.2}>
              <a href={featured.liveUrl || "#work"} {...(featured.liveUrl ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="reel-card">
                <img src={featured.coverImage} srcSet={featured.coverSrcSet || undefined} sizes="420px" width={1200} height={655} alt={`Screenshot of ${featured.title}`} loading="lazy" decoding="async" />
                <span className="reel-play" aria-hidden="true">
                  <ArrowUpRight size={20} />
                </span>
              </a>
              <p className="reel-caption">
                {featured.title} / {featured.subtitle || featured.category}
              </p>
            </Reveal>
          )}
        </div>

        {preferences.showContactForm && (
          <Reveal className="brief">
            <button type="button" className="brief-toggle" aria-expanded={formOpen} aria-controls={formId} onClick={() => setFormOpen((v) => !v)}>
              Tell me about your project
              <Plus className="brief-icon" size={22} aria-hidden="true" />
            </button>
            <AnimatePresence initial={false}>
              {formOpen && (
                <motion.div
                  id={formId}
                  className="brief-panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <ContactForm />
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>
        )}
      </div>
    </section>
  );
}
