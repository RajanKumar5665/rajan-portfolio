import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { useMotionPref } from "../hooks/motionCore";

const wrap = (min, max, v) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/** Endless ticker that speeds up — and flips direction — with the visitor's scroll. */
export default function Marquee({ items, baseVelocity = 2 }) {
  const { enabled } = useMotionPref();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 4], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(-1);

  useAnimationFrame((_, delta) => {
    if (!enabled) return;
    let move = dir.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = 1;
    else if (f > 0) dir.current = -1;
    move += dir.current * Math.abs(move) * Math.abs(f);
    baseX.set(baseX.get() + move);
  });

  const row = items.map((item) => (
    <span key={item} className="marquee-item">
      {item}
      <span className="marquee-star" aria-hidden="true">
        ✦
      </span>
    </span>
  ));

  return (
    <div className="marquee" aria-label={items.join(", ")} role="marquee">
      <motion.div className="marquee-track" style={{ x }} aria-hidden="true">
        <div className="marquee-group">{row}</div>
        <div className="marquee-group">{row}</div>
      </motion.div>
    </div>
  );
}
