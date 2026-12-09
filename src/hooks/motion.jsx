import { useEffect, useRef } from "react";
import { MotionConfig, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { EASE, MotionCtx, useMotionPref } from "./motionCore";

/** Motion is on unless the visitor's OS asks for reduced motion. */
export function MotionProvider({ children }) {
  const enabled = !useReducedMotion();

  useEffect(() => {
    document.documentElement.dataset.motion = enabled ? "on" : "off";
  }, [enabled]);

  return (
    <MotionCtx.Provider value={{ enabled }}>
      <MotionConfig reducedMotion="user" transition={{ ease: EASE }}>
        {children}
      </MotionConfig>
    </MotionCtx.Provider>
  );
}

/** Fade-and-rise on scroll. */
export function Reveal({ children, delay = 0, as = "div", className, y = 32, ...rest }) {
  const { enabled } = useMotionPref();
  const Tag = motion[as];
  if (!enabled) {
    const Plain = as;
    return (
      <Plain className={className} {...rest}>
        {children}
      </Plain>
    );
  }
  return (
    <Tag
      {...rest}
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}

/** Text slides up from behind a mask when it scrolls into view. Use inside headings. */
export function MaskReveal({ children, delay = 0 }) {
  const { enabled } = useMotionPref();
  if (!enabled) return children;
  return (
    // The visible outer mask is what gets observed: the hidden inner text never intersects.
    <motion.span className="mask" initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }}>
      <motion.span
        className="mask-inner"
        variants={{ hidden: { y: "110%", rotate: 2 }, show: { y: "0%", rotate: 0 } }}
        transition={{ duration: 1, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** Paragraph whose words light up one by one as it scrolls through the viewport. */
export function ScrollWords({ text, className }) {
  const ref = useRef(null);
  const { enabled } = useMotionPref();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  if (!enabled) return <p className={className}>{text}</p>;
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
}

/** Moves its child vertically at a different speed from the page. */
export function Parallax({ children, distance = 60, className }) {
  const ref = useRef(null);
  const { enabled } = useMotionPref();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [enabled ? -distance : 0, enabled ? distance : 0]);
  return (
    <motion.div ref={ref} className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}
