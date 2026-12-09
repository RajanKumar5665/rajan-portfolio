import { createContext, useContext } from "react";

export const EASE = [0.22, 1, 0.36, 1];
export const MotionCtx = createContext({ enabled: true });
export const useMotionPref = () => useContext(MotionCtx);
