"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { eventsData } from "@/data/hallData";

export function Showcase3DCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const items = eventsData.slice(0, 5);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion || paused) return;
    const timer = setInterval(() => {
      setActive((p) => (p + 1) % items.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [shouldReduceMotion, paused, items.length]);

  const prev = () => setActive((p) => (p - 1 + items.length) % items.length);
  const next = () => setActive((p) => (p + 1) % items.length);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative py-6"
    >
      {/* Left & Right Frame Navigation Arrows */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous event"
        className="absolute top-1/2 left-1 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border-warm bg-surface/90 text-ink shadow-md backdrop-blur-sm transition-colors hover:bg-ceramic sm:left-3 sm:h-11 sm:w-11 cursor-pointer"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={next}
        aria-label="Next event"
        className="absolute top-1/2 right-1 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border-warm bg-surface/90 text-ink shadow-md backdrop-blur-sm transition-colors hover:bg-ceramic sm:right-3 sm:h-11 sm:w-11 cursor-pointer"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Perspective Stage */}
      <div
        style={{ perspective: 1500 }}
        className="relative mx-auto flex h-[410px] max-w-7xl items-center justify-center overflow-hidden px-10 sm:h-[430px] sm:overflow-visible sm:px-12"
      >
        {items.map((ev, idx) => {
          let offset = idx - active;
          if (offset > items.length / 2) offset -= items.length;
          if (offset < -items.length / 2) offset += items.length;

          const isCenter = offset === 0;
          const abs = Math.abs(offset);
          const visible = abs <= 2;

          if (!visible) return null;

          return (
            <motion.div
              key={ev.id}
              onClick={() => setActive(idx)}
              animate={{
                x: offset * (isMobile ? 165 : 305),
                z: isCenter ? 90 : -abs * 115,
                rotateY: offset * -20,
                scale: isCenter ? 1 : 0.86 - abs * 0.06,
                opacity: isCenter ? 1 : 0.78 - abs * 0.16,
              }}
              transition={{ type: "spring", stiffness: 190, damping: 24 }}
              style={{
                transformStyle: "preserve-3d",
                zIndex: 20 - abs,
              }}
              className="absolute w-[246px] cursor-pointer overflow-hidden rounded-3xl border border-ochre/30 bg-surface shadow-2xl sm:w-[340px]"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={ev.image}
                  alt={ev.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 rounded-full bg-ceramic px-3 py-1 text-[11px] font-bold text-ink">
                  {ev.category}
                </span>
              </div>

              <div className="p-5">
                <p className="text-xs font-semibold text-ochre-dark">
                  {ev.venue}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-bold text-ink">
                  {ev.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-umber line-clamp-2">
                  {ev.description}
                </p>

                {isCenter && (
                  <Link
                    href="/events"
                    onClick={(e) => e.stopPropagation()}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-surface transition-colors hover:bg-sage"
                  >
                    Open Event Details <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Indicator Dots */}
      <div className="mt-4 flex items-center justify-center gap-1.5">
        {items.map((it, i) => (
          <button
            key={it.id}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Select ${it.title}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              i === active ? "w-7 bg-ochre" : "w-2 bg-border-warm"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
