"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Sparkles, Trophy, Cpu, Landmark } from "lucide-react";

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

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % pillars.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [shouldReduceMotion]);

  const pillar = pillars[activeIndex];

  return (
    <div
      onClick={() => setActiveIndex((prev) => (prev + 1) % pillars.length)}
      className="elevation-4 relative h-full min-h-[440px] w-full cursor-pointer overflow-hidden rounded-3xl border border-ochre/35 bg-surface sm:min-h-[420px]"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={pillar.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={pillar.image}
            alt={pillar.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/10" />

          <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 sm:top-5 sm:left-5 sm:right-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ceramic px-3 py-1 text-xs font-bold text-ink shadow-sm">
              <pillar.icon className="h-3.5 w-3.5" />
              {pillar.stat}
            </span>
            <span className="rounded-full bg-surface/90 px-3 py-1 text-xs font-bold text-ink backdrop-blur-xs">
              {pillar.num} / 04
            </span>
          </div>

          <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-surface/20 bg-ink/70 p-4 text-surface backdrop-blur-md sm:right-5 sm:bottom-5 sm:left-5 sm:p-5">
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
      </AnimatePresence>
    </div>
  );
}
