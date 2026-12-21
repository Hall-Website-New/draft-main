"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  Trophy,
  CheckCircle2,
  X,
  Info,
  ShieldCheck,
} from "lucide-react";
import { eventsData, EventItem } from "@/data/hallData";
import { PageHeader, FadeIn } from "@/components/MotionPrimitives";
import { SectionBackdrop } from "@/components/SectionBackdrop";

interface SessionUser {
  id: string;
  name: string;
  rollNumber: string;
  room: string;
  role: "resident" | "admin";
}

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
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [detailsEvent, setDetailsEvent] = useState<EventItem | null>(null);
  const [registerEvent, setRegisterEvent] = useState<EventItem | null>(null);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.user) setUser(data.user);
      })
      .catch(() => {});
  }, []);

  const filteredEvents =
    selectedCategory === "All"
      ? eventsData
      : eventsData.filter((e) => e.category === selectedCategory);

  const handleRegisterClick = (ev: EventItem) => {
    if (!user) {
      router.push("/portal?redirect=/events");
      return;
    }
    setErrorMsg(null);
    setRegisterEvent(ev);
  };

  const handleRegisterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!registerEvent) return;
    setErrorMsg(null);
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/events/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventId: registerEvent.id,
        eventTitle: registerEvent.title,
        fullName: fd.get("fullName"),
        rollNumber: fd.get("rollNumber"),
        roomNumber: fd.get("roomNumber"),
        roleTeam: fd.get("roleTeam"),
      }),
    });
    if (res.status === 401) {
      router.push("/portal?redirect=/events");
      return;
    }
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setErrorMsg(data.error || "Could not complete registration.");
      return;
    }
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
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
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
                          <p className="mt-2 text-sm leading-relaxed text-umber line-clamp-2">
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

                        {/* Stacked Action Boxes: 1) Event Details, 2) Register (Login gated) */}
                        <div className="mt-6 space-y-2.5 border-t border-border-warm pt-4">
                          <button
                            type="button"
                            onClick={() => setDetailsEvent(ev)}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border-warm bg-canvas px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ochre hover:bg-ceramic-soft cursor-pointer"
                          >
                            <Info className="h-4 w-4 text-ochre-dark" />
                            Event Details
                          </button>

                          {ev.result ? (
                            <div className="flex items-center gap-2 rounded-xl bg-sage-soft px-3 py-2.5 text-xs font-semibold text-sage">
                              <Trophy className="h-4 w-4 shrink-0" />
                              {ev.result}
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleRegisterClick(ev)}
                              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-sage cursor-pointer"
                            >
                              <ShieldCheck className="h-4 w-4 text-ceramic" />
                              Register for Event
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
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
                    <em>&ldquo;Signals in the Dark&rdquo;</em> at Kalidas
                    Auditorium.
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 rounded-2xl border border-sage/20 bg-surface px-4 py-2.5 text-sm font-bold text-sage">
                  <Trophy className="h-4 w-4 text-ochre" /> Season 2026–27
                </span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Full Event Details Modal */}
      <AnimatePresence>
        {detailsEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailsEvent(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-border-warm bg-surface shadow-2xl"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={detailsEvent.image}
                  alt={detailsEvent.title}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-4 left-4 rounded-full bg-ceramic px-3 py-1 text-xs font-bold text-ink">
                  {detailsEvent.category}
                </span>
                <button
                  type="button"
                  onClick={() => setDetailsEvent(null)}
                  className="absolute top-4 right-4 rounded-full bg-surface/90 p-2 text-ink hover:bg-ceramic cursor-pointer"
                  aria-label="Close details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-ochre-dark">
                  Complete Event Details
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-ink">
                  {detailsEvent.title}
                </h3>

                <div className="mt-4 grid gap-2.5 rounded-2xl border border-border-warm bg-canvas p-4 text-xs text-ink sm:grid-cols-3">
                  <p className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-ochre-dark shrink-0" />
                    <span>{detailsEvent.date}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-ochre-dark shrink-0" />
                    <span>{detailsEvent.time}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-ochre-dark shrink-0" />
                    <span>{detailsEvent.venue}</span>
                  </p>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-umber">
                  {detailsEvent.description}
                </p>

                {detailsEvent.result ? (
                  <div className="mt-6 flex items-center gap-2 rounded-2xl bg-sage-soft p-4 text-xs font-semibold text-sage">
                    <Trophy className="h-4 w-4 shrink-0" />
                    {detailsEvent.result}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      const ev = detailsEvent;
                      setDetailsEvent(null);
                      handleRegisterClick(ev);
                    }}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink py-3 text-sm font-semibold text-surface transition-colors hover:bg-sage cursor-pointer"
                  >
                    <ShieldCheck className="h-4 w-4 text-ceramic" />
                    Register for Event
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Registration Modal (Logged-In Boarders Only) */}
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
                  className="rounded-lg p-1.5 text-umber hover:bg-canvas cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {errorMsg && (
                <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                  {errorMsg}
                </p>
              )}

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
                <form
                  onSubmit={handleRegisterSubmit}
                  className="mt-5 space-y-4"
                >
                  <div>
                    <label className="block text-xs font-semibold text-ink">
                      Full Name
                    </label>
                    <input
                      required
                      name="fullName"
                      type="text"
                      defaultValue={user?.name || ""}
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
                        name="rollNumber"
                        type="text"
                        defaultValue={user?.rollNumber || ""}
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
                        name="roomNumber"
                        type="text"
                        defaultValue={user?.room || ""}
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
                      name="roleTeam"
                      type="text"
                      placeholder="Participant / Volunteer"
                      className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-ink py-3 text-sm font-semibold text-surface transition-colors hover:bg-sage cursor-pointer"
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
