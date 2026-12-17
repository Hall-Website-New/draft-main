"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Award, Medal } from "lucide-react";
import { achievementsData } from "@/data/hallData";
import { PageHeader, AnimatedCounter, FadeIn, TiltCard3D } from "@/components/MotionPrimitives";
import { SectionBackdrop } from "@/components/SectionBackdrop";

const achievementCategories = [
  "All",
  "GC Achievements",
  "Open IIT",
  "Competition Winners",
  "Awards",
  "Notable Alumni",
  "Hall-Level",
] as const;

export default function AchievementsPage() {
  const [selected, setSelected] = useState<string>("All");

  const items =
    selected === "All"
      ? achievementsData
      : achievementsData.filter((a) => a.category === selected);

  return (
    <div>
      <PageHeader
        badge="Hall Achievements"
        title="Roll of Honour & Milestones"
        subtitle="Celebrating General Championship victories, Open IIT golds, national competition winners, and notable alumni of Acharya Jagadish Chandra Bose Hall."
        backdrop="sunburst-rays"
      />

      <section className="relative overflow-hidden bg-subtle/40 py-12">
        <SectionBackdrop variant="sunburst-rays" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Highlight Metrics */}
        <FadeIn>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "GC Trophies Won", value: 14, suffix: "+" },
              { label: "Open IIT Medals", value: 32, suffix: "" },
              { label: "Notable Alumni Fellows", value: 18, suffix: "+" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-ochre/25 bg-ceramic-soft/60 p-6 text-center transition-colors duration-300 hover:border-ochre/60 hover:bg-ceramic-soft"
              >
                <p className="font-serif text-4xl font-bold text-ink">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-ochre-dark">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Filter */}
        <div className="mt-10 flex flex-wrap gap-2">
          {achievementCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelected(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                selected === cat
                  ? "bg-ink text-surface shadow-xs"
                  : "border border-border-warm bg-surface text-umber hover:text-ink"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 14 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <TiltCard3D intensity={8}>
                <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-border-warm bg-surface transition-all duration-300 hover:border-ochre/60 hover:bg-ceramic-soft/65 hover:shadow-xl">
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-surface/90 px-3 py-1 text-xs font-semibold text-ink">
                    {item.category}
                  </span>
                  {item.medal && (
                    <span
                      className={`absolute top-3 right-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                        item.medal === "Gold"
                          ? "bg-ceramic text-ink"
                          : item.medal === "Silver"
                          ? "bg-subtle text-ink"
                          : "bg-sage text-surface"
                      }`}
                    >
                      {item.medal === "Gold" ? (
                        <Trophy className="h-3.5 w-3.5" />
                      ) : item.medal === "Silver" ? (
                        <Medal className="h-3.5 w-3.5" />
                      ) : (
                        <Award className="h-3.5 w-3.5" />
                      )}
                      {item.medal}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-semibold text-ochre-dark">
                      {item.year}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-umber">{item.description}</p>
                  </div>
                  <p className="mt-4 border-t border-border-warm pt-3 text-xs font-semibold text-ink">
                    {item.recipients}
                  </p>
                </div>
                </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        </div>
      </section>
    </div>
  );
}
