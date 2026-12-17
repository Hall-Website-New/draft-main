"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { eventsData } from "@/data/hallData";

export function Showcase3DCarousel() {
  const [active, setActive] = useState(0);
  const items = eventsData.slice(0, 5);

  const prev = () => setActive((p) => (p - 1 + items.length) % items.length);
  const next = () => setActive((p) => (p + 1) % items.length);

  return (
    <div className="relative py-6">
      {/* 3D Perspective Stage */}
      <div
        style={{ perspective: 1400 }}
        className="relative mx-auto flex h-[430px] max-w-5xl items-center justify-center overflow-visible"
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
                x: offset * 240,
                z: isCenter ? 80 : -abs * 130,
                rotateY: offset * -24,
                scale: isCenter ? 1 : 0.84 - abs * 0.06,
                opacity: isCenter ? 1 : 0.68 - abs * 0.16,
              }}
              transition={{ type: "spring", stiffness: 210, damping: 24 }}
              style={{
                transformStyle: "preserve-3d",
                zIndex: 20 - abs,
              }}
              className="absolute w-[290px] cursor-pointer overflow-hidden rounded-3xl border border-ochre/30 bg-surface shadow-2xl sm:w-[340px]"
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
                  {ev.date} • {ev.venue}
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

      {/* Controls */}
      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous 3D card"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-surface text-ink shadow-xs transition-colors hover:bg-ceramic cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-1.5">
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
        <button
          type="button"
          onClick={next}
          aria-label="Next 3D card"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-surface text-ink shadow-xs transition-colors hover:bg-ceramic cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
