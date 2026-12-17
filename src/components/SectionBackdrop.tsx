"use client";

import { motion, useReducedMotion } from "framer-motion";

export type BackdropVariant =
  | "aurora-waves"
  | "topography"
  | "orbital-rings"
  | "dot-lattice"
  | "sunburst-rays"
  | "colonnade-arches";

export function SectionBackdrop({ variant }: { variant: BackdropVariant }) {
  const shouldReduceMotion = useReducedMotion();

  if (variant === "aurora-waves") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="animate-aurora-slow absolute -top-28 -left-20 h-96 w-96 rounded-full bg-ceramic/40 blur-3xl" />
        <div className="animate-aurora-reverse absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full bg-sage/14 blur-3xl" />

        <svg
          className="absolute inset-0 h-full w-full opacity-40"
          preserveAspectRatio="none"
          viewBox="0 0 1440 500"
        >
          <motion.path
            d="M0,260 C240,140 480,380 720,250 C960,120 1200,360 1440,220"
            fill="none"
            stroke="#C48A1A"
            strokeWidth="1.4"
            strokeDasharray="10 8"
            animate={
              shouldReduceMotion ? undefined : { strokeDashoffset: [0, -72] }
            }
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
          <motion.path
            d="M0,310 C280,200 540,410 820,290 C1080,180 1280,390 1440,280"
            fill="none"
            stroke="#2E5240"
            strokeWidth="1.2"
            strokeDasharray="6 6"
            opacity="0.65"
            animate={
              shouldReduceMotion ? undefined : { strokeDashoffset: [0, 48] }
            }
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />
        </svg>
      </div>
    );
  }

  if (variant === "topography") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="animate-aurora-slow absolute top-1/4 left-1/3 h-80 w-80 rounded-full bg-ceramic/35 blur-3xl" />
        <motion.svg
          animate={
            shouldReduceMotion
              ? undefined
              : { scale: [1, 1.045, 1], x: [0, 14, 0], y: [0, -10, 0] }
          }
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 h-full w-full opacity-35"
          preserveAspectRatio="none"
          viewBox="0 0 1200 600"
        >
          {[0, 1, 2, 3, 4].map((ring) => (
            <ellipse
              key={ring}
              cx="180"
              cy="300"
              rx={160 + ring * 110}
              ry={90 + ring * 65}
              fill="none"
              stroke={ring % 2 === 0 ? "#C48A1A" : "#2E5240"}
              strokeWidth="1.1"
            />
          ))}
          {[0, 1, 2, 3].map((ring) => (
            <ellipse
              key={`r-${ring}`}
              cx="1060"
              cy="120"
              rx={120 + ring * 95}
              ry={75 + ring * 55}
              fill="none"
              stroke="#C48A1A"
              strokeWidth="1"
              strokeDasharray="4 5"
            />
          ))}
        </motion.svg>
      </div>
    );
  }

  if (variant === "orbital-rings") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="animate-aurora-reverse absolute -top-20 right-1/4 h-96 w-96 rounded-full bg-ceramic/30 blur-3xl" />
        <motion.svg
          animate={shouldReduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
          className="absolute -right-28 top-1/2 h-[540px] w-[540px] -translate-y-1/2 opacity-35"
          viewBox="0 0 400 400"
        >
          <circle
            cx="200"
            cy="200"
            r="175"
            fill="none"
            stroke="#C48A1A"
            strokeWidth="1.2"
            strokeDasharray="8 6"
          />
          <circle
            cx="200"
            cy="200"
            r="135"
            fill="none"
            stroke="#2E5240"
            strokeWidth="1.3"
          />
          <circle
            cx="200"
            cy="200"
            r="92"
            fill="none"
            stroke="#C48A1A"
            strokeWidth="1"
            strokeDasharray="3 7"
          />
          <circle cx="200" cy="25" r="4.5" fill="#C48A1A" />
          <circle cx="335" cy="200" r="4.5" fill="#2E5240" />
        </motion.svg>
      </div>
    );
  }

  if (variant === "dot-lattice") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : { backgroundPosition: ["0px 0px", "44px 44px"] }
          }
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          className="bg-dot-matrix absolute inset-0 opacity-80"
        />
        <div className="animate-aurora-slow absolute -bottom-24 left-12 h-80 w-80 rounded-full bg-ceramic/35 blur-3xl" />
        <div className="animate-aurora-reverse absolute -top-20 right-10 h-72 w-72 rounded-full bg-sage/14 blur-3xl" />
      </div>
    );
  }

  if (variant === "sunburst-rays") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={shouldReduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="bg-sunburst-warm absolute -top-1/2 -left-1/4 h-[200%] w-[150%] opacity-65"
        />
        <div className="animate-aurora-slow absolute right-10 bottom-0 h-80 w-80 rounded-full bg-ceramic/30 blur-3xl" />
      </div>
    );
  }

  // colonnade-arches
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="animate-aurora-slow absolute top-0 left-1/2 h-72 w-[520px] -translate-x-1/2 rounded-full bg-ceramic/35 blur-3xl" />
      <motion.svg
        animate={
          shouldReduceMotion ? undefined : { x: [0, -28, 0], opacity: [0.22, 0.36, 0.22] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-0 right-0 h-56 w-[108%]"
        preserveAspectRatio="none"
        viewBox="0 0 1200 220"
      >
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M ${i * 200 + 20} 220 L ${i * 200 + 20} 100 A 80 80 0 0 1 ${
              i * 200 + 180
            } 100 L ${i * 200 + 180} 220`}
            fill="none"
            stroke="#9D6B0E"
            strokeWidth="1.3"
          />
        ))}
      </motion.svg>
    </div>
  );
}
