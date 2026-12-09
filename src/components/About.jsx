import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Asterisk } from "lucide-react";
import { site } from "../config/site";
import { education, processSteps, skills } from "../data/experience";
import { MaskReveal, Reveal, ScrollWords } from "../hooks/motion";
import { useMotionPref } from "../hooks/motionCore";

const { identity } = site;
const toolkit = skills.flatMap((g) => g.items);

function Steps() {
  const ref = useRef(null);
  const { enabled } = useMotionPref();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <div className="steps-wrap" ref={ref}>
      {enabled && <motion.span className="steps-progress" style={{ scaleY }} aria-hidden="true" />}
      <ol className="steps">
        {processSteps.map((s, i) => (
          <Reveal as="li" key={s.step} delay={i * 0.08} className="step">
            <span className="step-num">{s.step}</span>
            <span className="step-dot" aria-hidden="true" />
            <div>
              <h4 className="step-title">{s.title}</h4>
              <p className="step-text">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <div className="about-top">
          <Reveal>
            <span className="eyebrow">02 / Behind the code</span>
            <h2 id="about-title" className="block-title">
              <MaskReveal>More than code</MaskReveal>
              <br />
              <MaskReveal delay={0.1}>
                Building <span className="accent">products</span>
              </MaskReveal>
            </h2>
          </Reveal>
          <div className="about-copy">
            <ScrollWords text={identity.about[0]} className="about-lead" />
            {identity.about.slice(1).map((para) => (
              <Reveal key={para}>
                <p className="about-para">{para}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="about-cols">
          <Reveal className="about-col">
            <h3 className="col-title">Expertise &amp; skills</h3>
            {education.length > 0 && (
              <>
                <p className="col-label">Education &amp; learning</p>
                <ul className="edu-list">
                  {education.map((e) => (
                    <li key={e.title} className="edu-item">
                      <span className="edu-head">
                        <span className="edu-title">{e.title}</span>
                        <span className="edu-period">{e.period}</span>
                      </span>
                      <span className="edu-org">
                        {e.org}
                        {e.result ? `, ${e.result}` : ""}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p className="col-label">Tech toolkit</p>
            <ul className="tool-chips">
              {toolkit.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {identity.hobbies?.length > 0 && (
              <p className="about-hobbies">
                <span className="handwritten">off the keyboard</span> {identity.hobbies.join(", ")}
              </p>
            )}
          </Reveal>

          {processSteps.length > 0 && (
            <Reveal className="about-col" delay={0.1}>
              <h3 className="col-title">From idea to launch</h3>
              <Steps />
            </Reveal>
          )}

          <Reveal className="quote-card" delay={0.2}>
            <span className="quote-mark" aria-hidden="true">
              “
            </span>
            <blockquote className="quote-text">
              From the first <span>schema</span> to a product people <span>actually use</span>
            </blockquote>
            <p className="quote-sign">{identity.firstName}</p>
            <a href="#contact" className="quote-cta">
              Let’s build
              <br />
              something real
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <Asterisk className="quote-star" size={26} aria-hidden="true" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
