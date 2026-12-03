import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import Lenis from "@studio-freight/lenis";
import App from "./App.jsx";
import "./index.css";

export let lenisInstance = null;

function LenisProvider({ children }) {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frameId;
    let instance;

    function updateScrolling() {
      window.cancelAnimationFrame(frameId);
      instance?.destroy();
      instance = undefined;
      lenisInstance = null;

      if (preference.matches) return;

      instance = new Lenis({ duration: 1.2 });
      lenisInstance = instance;

      function tick(time) {
        instance.raf(time);
        frameId = window.requestAnimationFrame(tick);
      }
      frameId = window.requestAnimationFrame(tick);
    }

    updateScrolling();
    preference.addEventListener("change", updateScrolling);

    return () => {
      preference.removeEventListener("change", updateScrolling);
      window.cancelAnimationFrame(frameId);
      instance?.destroy();
      lenisInstance = null;
    };
  }, []);

  return children;
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <LenisProvider><App /></LenisProvider>
    </MotionConfig>
  </StrictMode>,
);
