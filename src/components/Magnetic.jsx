import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMotionPref } from "../hooks/motionCore";

const finePointer = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Gently pulls its child toward the cursor on fine-pointer devices. Purely decorative. */
export default function Magnetic({ children, strength = 0.25 }) {
  const ref = useRef(null);
  const { enabled } = useMotionPref();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });

  if (!enabled) return children;

  const onMove = (e) => {
    if (!finePointer() || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span ref={ref} className="magnetic" style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </motion.span>
  );
}
