"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, Trophy, Cpu, Landmark, Layers, ArrowRight } from "lucide-react";

const pillars = [
  {
    id: 0,
    num: "01",
    label: "Heritage",
    title: "Architectural Heritage",
    subtitle: "Colonnaded Wings & Main Quad",
    desc: "Designed around a sunlit central courtyard where generations of boarders gather for evening tea, debates, and lifelong friendships.",
    stat: "Est. Legacy • 4 Wings",
    icon: Landmark,
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 1,
    num: "02",
    label: "Illumination",
    title: "Illumination & Culture",
    subtitle: "12,000+ Earthen Diyas",
    desc: "Every autumn, residents hand-craft towering bamboo chatai structures and intricate courtyard rangoli to celebrate our flagship festival.",
    stat: "GC Soc-Cult Champions",
    icon: Sparkles,
    image:
      "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    num: "03",
    label: "Sports & GC",
    title: "Athletics & Floodlit Arena",
    subtitle: "Inter-Hall Championship Spirit",
    desc: "From midnight futsal knockouts to breaking 9-year track records, our contingents train together with unmatched hall pride.",
    stat: "28+ GC & Open IIT Cups",
    icon: Trophy,
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    num: "04",
    label: "Tech & Alumni",
    title: "Maker Bay & Global Alumni",
    subtitle: "Innovation Across Batches",
    desc: "Equipped with a 24x7 interaction room, robotics sprints, and a vibrant alumni mentorship network spanning research and industry.",
    stat: "450+ Active Boarders",
    icon: Cpu,
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80",
  },
];

export function HallCube3D() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="elevation-3 relative overflow-hidden rounded-3xl border border-border-warm bg-gradient-to-br from-surface via-canvas/70 to-ceramic-soft/45 p-6 sm:p-10">
      {/* Subtle decorative radial glow */}
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-ceramic/30 blur-3xl" />

      <div className="relative grid items-center gap-10 lg:grid-cols-12">
        {/* Left: Numbered Architectural Selector */}
        <div className="space-y-5 lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-ochre/30 bg-ceramic-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-ochre-dark">
            <Layers className="h-3.5 w-3.5" /> Interactive 3D Hall Tour
          </div>
          <h2 className="font-serif text-2xl font-bold text-ink sm:text-3xl">
            Four Pillars of Residence Life
          </h2>
          <p className="text-sm leading-relaxed text-umber">
            Select any pillar—or click the 3D stacked cards—to shuffle through
            life inside Acharya J.C. Bose Hall.
          </p>

          <div className="space-y-2.5 pt-1">
            {pillars.map((pillar, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-ochre bg-ink text-surface elevation-2"
                      : "border-border-warm bg-surface/80 text-ink hover:border-ochre/50 hover:bg-ceramic-soft/60"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`font-serif text-sm font-bold ${
                        isSelected ? "text-ceramic" : "text-ochre-dark"
                      }`}
                    >
                      {pillar.num}
                    </span>
                    <pillar.icon
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? "text-ceramic" : "text-umber"
                      }`}
                    />
                    <div>
                      <p className="text-sm font-semibold">{pillar.label}</p>
                      <p
                        className={`text-[11px] ${
                          isSelected ? "text-canvas/70" : "text-umber"
                        }`}
                      >
                        {pillar.subtitle}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 transition-transform ${
                      isSelected
                        ? "translate-x-0 text-ceramic"
                        : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 text-ochre-dark"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: 3D Fanned Photo & Glassmorphic Depth Stack */}
        <div className="flex items-center justify-center py-6 lg:col-span-7">
          <div
            style={{ perspective: 1300 }}
            className="relative h-[380px] w-full max-w-[460px] sm:h-[410px]"
          >
            {pillars.map((pillar, idx) => {
              const order =
                (idx - activeIndex + pillars.length) % pillars.length;
              const isFront = order === 0;

              return (
                <motion.div
                  key={pillar.id}
                  onClick={() =>
                    setActiveIndex((prev) =>
                      isFront ? (prev + 1) % pillars.length : idx
                    )
                  }
                  animate={
                    shouldReduceMotion
                      ? {
                          opacity: isFront ? 1 : 0,
                          zIndex: pillars.length - order,
                        }
                      : {
                          x: order * 24,
                          y: order * -12,
                          z: -order * 70,
                          rotateY: order === 0 ? -4 : -10 - order * 2,
                          rotateZ: order * 2.2,
                          scale: 1 - order * 0.055,
                          opacity: 1 - order * 0.16,
                        }
                  }
                  whileHover={
                    isFront && !shouldReduceMotion
                      ? { rotateY: 0, y: -4, scale: 1.015 }
                      : undefined
                  }
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 22,
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                    zIndex: pillars.length - order,
                  }}
                  className="elevation-4 absolute inset-0 cursor-pointer overflow-hidden rounded-3xl border border-ochre/35 bg-surface"
                >
                  {/* Background Photo */}
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/10" />

                  {/* Top Floating Badges */}
                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-ceramic px-3 py-1 text-xs font-bold text-ink shadow-sm">
                      <pillar.icon className="h-3.5 w-3.5" />
                      {pillar.stat}
                    </span>
                    <span className="rounded-full bg-surface/90 px-3 py-1 text-xs font-bold text-ink backdrop-blur-xs">
                      {pillar.num} / 04
                    </span>
                  </div>

                  {/* Bottom Floating 3D Content Plaque */}
                  <div
                    style={{ transform: "translateZ(28px)" }}
                    className="absolute right-5 bottom-5 left-5 rounded-2xl border border-surface/20 bg-ink/70 p-5 text-surface backdrop-blur-md"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-ceramic">
                      {pillar.subtitle}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-bold sm:text-2xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-canvas/85 sm:text-sm">
                      {pillar.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
