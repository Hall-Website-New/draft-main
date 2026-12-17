"use client";

import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Global Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-16 left-0 right-0 z-40 h-[3px] origin-left bg-gradient-to-r from-ceramic via-ochre to-sage"
      />

      {/* 3D Perspective Page Entrance */}
      <div style={{ perspective: 1400 }}>
        <motion.div
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 18, rotateX: 3, scale: 0.99 }
          }
          animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {children}
        </motion.div>
      </div>
    </>
  );
}
