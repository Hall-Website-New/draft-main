"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, MapPin, Trophy, CheckCircle2, X } from "lucide-react";
import { eventsData, EventItem } from "@/data/hallData";
import { PageHeader, FadeIn, TiltCard3D } from "@/components/MotionPrimitives";
import { SectionBackdrop } from "@/components/SectionBackdrop";

const categories = [
  "All",
  "Upcoming",
  "Sports",
  "Cultural",
  "Workshops",
  "Competitions",
  "Festivals",
] as const;

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [registerEvent, setRegisterEvent] = useState<EventItem | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const filteredEvents =
    selectedCategory === "All"
      ? eventsData
      : eventsData.filter((e) => e.category === selectedCategory);

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setRegisterEvent(null);
    }, 1500);
  };

  return (
    <div>
      <PageHeader
        badge="Events & Activities"
        title="Hall Calendar, Registrations & Results"
        subtitle="From Illumination and Midnight Futsal to Robotics Hackathons and GC Dramatics—discover, register, and celebrate every JCB Hall milestone."
        backdrop="aurora-waves"
      />

      <section className="relative overflow-hidden bg-ceramic-aurora py-12">
        <SectionBackdrop variant="topography" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  active
                    ? "bg-ink text-surface shadow-xs"
                    : "border border-border-warm bg-surface text-umber hover:border-ochre/40 hover:text-ink"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Event Grid */}
        <motion.div
          layout
          className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence>
            {filteredEvents.map((ev) => (
              <motion.div
                layout
                key={ev.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <TiltCard3D intensity={8}>
                <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border-warm bg-surface transition-all duration-300 hover:border-ochre/60 hover:bg-ceramic-soft/65 hover:shadow-xl">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={ev.image}
                    alt={ev.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-ceramic px-3 py-1 text-xs font-bold text-ink">
                    {ev.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-ink">
                      {ev.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-umber">
                      {ev.description}
                    </p>

                    <div className="mt-4 space-y-1.5 text-xs text-umber">
                      <p className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 text-ochre-dark" />
                        {ev.date}
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-ochre-dark" />
                        {ev.time}
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-ochre-dark" />
                        {ev.venue}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-border-warm pt-4">
                    {ev.result ? (
                      <div className="flex items-center gap-2 rounded-xl bg-sage-soft px-3 py-2 text-xs font-semibold text-sage">
                        <Trophy className="h-4 w-4 shrink-0" />
                        {ev.result}
                      </div>
                    ) : (
                      <button
                        onClick={() => setRegisterEvent(ev)}
                        className="w-full rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-sage cursor-pointer"
                      >
                        Register for Event
                      </button>
                    )}
                  </div>
                </div>
                </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Event Results Archive Banner */}
        <FadeIn className="mt-14">
          <div className="rounded-3xl border border-ochre/30 bg-ceramic-soft/70 p-8 transition-colors duration-300 hover:border-ochre/60 hover:bg-ceramic-soft">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-ochre-dark">
                  Recent Event Results
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-ink">
                  GC Dramatics Prelims — 1st Place (Gold)
                </h3>
                <p className="mt-1 text-sm text-umber">
                  Team JCB Dramatics won Best Script &amp; Direction for{" "}
                  <em>&ldquo;Signals in the Dark&rdquo;</em> at Kalidas Auditorium.
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-surface px-4 py-2.5 text-sm font-bold text-sage border border-sage/20">
                <Trophy className="h-4 w-4 text-ochre" /> Season 2026–27
              </span>
            </div>
          </div>
        </FadeIn>
        </div>
      </section>

      {/* Registration Modal */}
      <AnimatePresence>
        {registerEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="w-full max-w-md rounded-3xl border border-border-warm bg-surface p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ochre-dark">
                    Event Registration
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-bold text-ink">
                    {registerEvent.title}
                  </h3>
                </div>
                <button
                  onClick={() => setRegisterEvent(null)}
                  className="rounded-lg p-1.5 text-umber hover:bg-canvas"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-sage" />
                  <p className="mt-3 font-serif text-lg font-bold text-ink">
                    Registration Confirmed!
                  </p>
                  <p className="mt-1 text-sm text-umber">
                    See you at {registerEvent.venue}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-ink">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g., Arjun Mukherjee"
                      className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Roll Number
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="23EC10042"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Room No.
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="C-214"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink">
                      Role / Wing Team (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="Participant / Volunteer"
                      className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-ink py-3 text-sm font-semibold text-surface transition-colors hover:bg-sage"
                  >
                    Confirm Registration
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
