import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Asterisk, FileText, MapPin, Play, Sparkles } from "lucide-react";
import { site } from "../config/site";
import { projects } from "../data/projects";
import { EASE, useMotionPref } from "../hooks/motionCore";
import Magnetic from "./Magnetic";
import Marquee from "./Marquee";
import HireLinks from "./HireLinks";

const { identity, metrics, preferences, marquee } = site;
const featured = projects.find((p) => p.featured);
const BG_WORD = "Portfolio";

export default function Hero() {
  const ref = useRef(null);
  const { enabled } = useMotionPref();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const k = enabled ? 1 : 0;

  // Scroll: layers move at different speeds for depth.
  const wordY = useTransform(p, [0, 1], [0, -140 * k]);
  const wordOpacity = useTransform(p, [0, 0.8], [1, 1 - 0.8 * k]);
  const figY = useTransform(p, [0, 1], [0, 120 * k]);
  const figScale = useTransform(p, [0, 1], [1, 1 - 0.08 * k]);
  const leftY = useTransform(p, [0, 1], [0, -90 * k]);
  const rightY = useTransform(p, [0, 1], [0, -170 * k]);
  const fade = useTransform(p, [0.35, 0.85], [1, 1 - k]);

  const rise = (delay, y = 30) =>
    enabled ? { initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease: EASE } } : {};
  const slideIn = (delay) =>
    enabled ? { initial: { opacity: 0, x: 40 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.9, delay, ease: EASE } } : {};

  return (
    <section id="top" ref={ref} className="hero" aria-labelledby="hero-title">
      {/* Giant background word */}
      <motion.div className="hero-bgword" style={{ y: wordY, opacity: wordOpacity }} aria-hidden="true">
        {BG_WORD.split("").map((ch, i) => (
          <span key={i} className="bg-letter-mask">
            <motion.span
              className="bg-letter"
              initial={enabled ? { y: "100%" } : false}
              animate={{ y: "0%" }}
              transition={{ duration: 1.2, delay: 0.1 + i * 0.05, ease: EASE }}
            >
              {ch}
            </motion.span>
          </span>
        ))}
      </motion.div>

      <div className="container hero-grid">
        <motion.div className="hero-meta" {...rise(0.6, 12)}>
          <span className="hero-role">{identity.availability}</span>
          {identity.freelance && (
            <a className="hero-loc" href="#contact">
              <Sparkles size={14} aria-hidden="true" />
              {identity.freelance}
            </a>
          )}
        </motion.div>

        <motion.div className="hero-left" style={{ y: leftY, opacity: fade }}>
          <motion.p className="hero-hello" {...rise(0.5)}>
            Hello, I’m
          </motion.p>
          <h1 id="hero-title" className="hero-name">
            <span className="sr-only">
              {identity.fullName}, {identity.profession}
            </span>
            <motion.span aria-hidden="true" {...rise(0.6)}>
              {identity.firstName}
            </motion.span>
            <motion.span aria-hidden="true" {...rise(0.7)}>
              {identity.lastName}
            </motion.span>
          </h1>
          <motion.p className="hero-tagline" {...rise(0.85)}>
            {identity.headline.lead} <span className="accent">{identity.headline.accent}</span>
          </motion.p>
          <motion.p className="hero-intro" {...rise(0.95)}>
            {identity.intro}
          </motion.p>
          <motion.div className="hero-ctas" {...rise(1.05)}>
            <Magnetic>
              <a className="btn btn-accent btn-square" href="#work">
                See my work <ArrowDown size={17} aria-hidden="true" />
              </a>
            </Magnetic>
            <a className="btn btn-ghost btn-square" href="#contact">
              Contact <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </motion.div>
          {identity.location && (
            <motion.p className="hero-place" {...rise(1.15, 10)}>
              <MapPin size={13} aria-hidden="true" />
              {identity.location}
            </motion.p>
          )}
        </motion.div>

        <motion.figure className="hero-figure" style={{ y: figY, scale: figScale }}>
          <span className="hero-figure-glow" aria-hidden="true" />
          <motion.img
            src={identity.portrait.src}
            srcSet={identity.portrait.srcSet}
            sizes="(max-width: 900px) 85vw, 560px"
            width={identity.portrait.width}
            height={identity.portrait.height}
            alt={identity.portrait.alt}
            fetchPriority="high"
            initial={enabled ? { opacity: 0, y: 80 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 0.25, ease: EASE }}
          />
        </motion.figure>

        <motion.div className="hero-right" style={{ y: rightY, opacity: fade }}>
          {identity.motto && (
            <motion.p className="hero-motto" {...slideIn(0.9)}>
              <span className="hero-motto-icon" aria-hidden="true">
                <Asterisk size={18} />
              </span>
              {identity.motto}
            </motion.p>
          )}
          {metrics.length > 0 && (
            <dl className="hero-stats">
              {metrics.map((m, i) => (
                <motion.div key={m.label} className="hero-stat" {...slideIn(1 + i * 0.1)}>
                  <dd>{m.value}</dd>
                  <dt>{m.label}</dt>
                </motion.div>
              ))}
            </dl>
          )}
          <motion.div {...slideIn(1.35)}>
            <HireLinks />
          </motion.div>
        </motion.div>
      </div>

      <motion.div className="container hero-bar" {...rise(1.3, 10)}>
        {featured ? (
          <a href="#work" className="hero-bar-item">
            <span className="hero-bar-play" aria-hidden="true">
              <Play size={12} fill="currentColor" />
            </span>
            Featured: {featured.title}
          </a>
        ) : (
          <span />
        )}
        <a href="#work" className="hero-bar-item hero-bar-center">
          Scroll to discover <ArrowDown size={14} aria-hidden="true" className="bob" />
        </a>
        {preferences.showDownloadResume && identity.resume ? (
          <a className="hero-bar-item" href={identity.resume} target="_blank" rel="noopener noreferrer">
            <FileText size={14} aria-hidden="true" /> Résumé
          </a>
        ) : (
          <span className="hero-bar-item">
            <MapPin size={14} aria-hidden="true" /> {identity.location}
          </span>
        )}
      </motion.div>

      {marquee?.length > 0 && <Marquee items={marquee} />}
    </section>
  );
}
