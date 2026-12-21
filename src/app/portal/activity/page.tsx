"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarCheck,
  ShieldCheck,
} from "lucide-react";
import { PageHeader } from "@/components/MotionPrimitives";
import { SectionBackdrop } from "@/components/SectionBackdrop";

interface AuthUser {
  id: string;
  name: string;
  rollNumber: string;
  room: string;
  wing: string;
  role: "resident" | "admin";
}

interface ActivityRegistration {
  id: string;
  eventId: string;
  eventTitle: string;
  fullName: string;
  rollNumber: string;
  roomNumber: string;
  roleTeam?: string;
  createdAt: string;
  image: string;
  category: string;
  date: string;
  venue: string;
}

interface ActivityMagazineWork {
  id: string;
  title: string;
  category: string;
  edition: string;
  authorName: string;
  excerpt: string;
  coverImage: string;
  status: string;
  createdAt: string;
  mediaFileName?: string;
}

interface ActivityServiceRecord {
  id: string;
  serviceType: "booking" | "guest" | "leave" | "feedback";
  payload: Record<string, string>;
  createdAt: string;
}

type ActivityTab = "All" | "Events" | "Magazine" | "Services";

const filterTabs: ActivityTab[] = ["All", "Events", "Magazine", "Services"];

function formatShortDate(value: string) {
  const parsed = Date.parse(value);
  if (Number.isNaN(parsed)) return value;
  return new Date(parsed).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function formatServiceTitle(type: ActivityServiceRecord["serviceType"]) {
  switch (type) {
    case "booking":
      return "Common Room / Facility Booking";
    case "guest":
      return "Guest Room & Visitor Pass";
    case "leave":
      return "Outstation Leave Intimation";
    case "feedback":
      return "Hall Feedback & Suggestion";
  }
}

export default function MyActivityPage() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<ActivityTab>("All");
  const [registrations, setRegistrations] = useState<ActivityRegistration[]>(
    []
  );
  const [magazineWorks, setMagazineWorks] = useState<ActivityMagazineWork[]>(
    []
  );
  const [serviceRecords, setServiceRecords] = useState<ActivityServiceRecord[]>(
    []
  );

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/activity");
        if (res.ok) {
          const data = await res.json();
          setUser(data.user || null);
          setRegistrations(data.registrations || []);
          setMagazineWorks(data.magazineWorks || []);
          setServiceRecords(data.serviceRecords || []);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const showSection = (tab: Exclude<ActivityTab, "All">) =>
    activeTab === "All" || activeTab === tab;

  return (
    <div>
      <PageHeader
        badge="Resident Activity"
        title="My Hall Activity & Records"
        subtitle={
          user
            ? `Activity log for ${user.name} • Room ${user.room} • Roll ${user.rollNumber}`
            : "View your registered hall events, published Crescograph contributions, and service records."
        }
        backdrop="dot-lattice"
        rightSlot={
          <Link
            href="/portal"
            className="inline-flex items-center gap-2 rounded-xl border border-border-warm bg-surface px-4 py-2 text-xs font-semibold text-ink shadow-xs transition-colors hover:bg-ceramic-soft cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-ochre-dark" /> Back to
            Boarder Portal
          </Link>
        }
      />

      <section className="relative overflow-hidden bg-ceramic-aurora py-12">
        <SectionBackdrop variant="topography" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="rounded-3xl border border-border-warm bg-surface p-10 text-center text-sm text-umber">
              Loading your hall activity...
            </div>
          ) : !user ? (
            <div className="mx-auto max-w-lg rounded-3xl border border-border-warm bg-surface p-8 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-ceramic-soft text-ochre-dark">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-serif text-2xl font-bold text-ink">
                Boarder Sign In Required
              </h2>
              <p className="mt-2 text-sm text-umber">
                Sign in with your institute credentials to view your registered
                events, magazine submissions, and personal hall log.
              </p>
              <Link
                href="/portal?redirect=/portal/activity"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-sage"
              >
                Go to Boarder Login <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Wrapped Filter Chips */}
              <div className="flex flex-wrap gap-2">
                {filterTabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      activeTab === tab
                        ? "bg-ink text-surface shadow-xs"
                        : "border border-border-warm bg-surface text-umber hover:border-ochre/40 hover:text-ink"
                    }`}
                  >
                    {tab === "All" ? "All Activity" : tab}
                  </button>
                ))}
              </div>

              <div className="space-y-6">
                {/* 1. Registered Events */}
                {showSection("Events") && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-3xl border border-sage/25 bg-[#F6FAF7] p-6 shadow-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <CalendarCheck className="h-5 w-5 text-sage" />
                        <h2 className="font-serif text-2xl font-bold text-ink">
                          Registered Events
                        </h2>
                      </div>
                      <Link
                        href="/portal/activity/events"
                        className="inline-flex items-center gap-1.5 rounded-full border border-sage/30 bg-surface px-3.5 py-1.5 text-xs font-semibold text-sage transition-colors hover:bg-sage hover:text-surface"
                      >
                        Show All <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    {registrations.length === 0 ? (
                      <div className="mt-4 rounded-2xl border border-dashed border-border-warm bg-surface p-6 text-center text-sm text-umber">
                        You have not registered for any upcoming hall events
                        yet.
                      </div>
                    ) : (
                      <div className="mt-4 grid gap-4 md:grid-cols-2">
                        {registrations.slice(0, 2).map((reg) => (
                          <Link
                            key={reg.id}
                            href="/portal/activity/events"
                            className="group flex flex-col overflow-hidden rounded-2xl border border-border-warm bg-surface transition-all hover:border-sage/45 hover:shadow-sm sm:flex-row"
                          >
                            <img
                              src={reg.image}
                              alt={reg.eventTitle}
                              className="h-36 w-full shrink-0 object-cover sm:h-auto sm:w-36"
                            />
                            <div className="flex flex-1 flex-col justify-between p-4">
                              <div>
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="rounded-full bg-sage-soft px-2.5 py-0.5 text-[11px] font-bold text-sage">
                                    Confirmed
                                  </span>
                                  <span className="text-[11px] text-umber">
                                    {reg.date}
                                  </span>
                                </div>
                                <h3 className="mt-2 font-serif text-lg font-bold text-ink group-hover:text-sage transition-colors">
                                  {reg.eventTitle}
                                </h3>
                                <p className="mt-1 text-xs text-umber">
                                  {reg.roleTeam
                                    ? `Team / Role: ${reg.roleTeam}`
                                    : `Registered as ${reg.fullName}`}{" "}
                                  • {reg.venue}
                                </p>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* 2. Published & Submitted Magazine Content */}
                {showSection("Magazine") && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-3xl border border-ochre/25 bg-[#FBF8F1] p-6 shadow-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <BookOpen className="h-5 w-5 text-ochre-dark" />
                        <h2 className="font-serif text-2xl font-bold text-ink">
                          Published &amp; Submitted Magazine Works
                        </h2>
                      </div>
                      <Link
                        href="/portal/activity/magazine"
                        className="inline-flex items-center gap-1.5 rounded-full border border-ochre/35 bg-surface px-3.5 py-1.5 text-xs font-semibold text-ochre-dark transition-colors hover:bg-ceramic hover:text-ink"
                      >
                        Show All <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      {magazineWorks.slice(0, 2).map((work) => {
                        const isPublished = work.status === "Published";
                        return (
                          <Link
                            key={work.id}
                            href="/portal/activity/magazine"
                            className="group flex flex-col overflow-hidden rounded-2xl border border-border-warm bg-surface transition-all hover:border-ochre/55 hover:shadow-sm sm:flex-row"
                          >
                            <img
                              src={work.coverImage}
                              alt={work.title}
                              className="h-36 w-full shrink-0 object-cover sm:h-auto sm:w-36"
                            />
                            <div className="flex flex-1 flex-col justify-between p-4">
                              <div>
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span
                                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                      isPublished
                                        ? "bg-sage-soft text-sage"
                                        : "bg-ceramic-soft text-ochre-dark"
                                    }`}
                                  >
                                    {work.status}
                                  </span>
                                  <span className="text-[11px] font-medium text-umber">
                                    {work.category} • {work.edition}
                                  </span>
                                </div>
                                <h3 className="mt-2 font-serif text-lg font-bold text-ink group-hover:text-ochre-dark transition-colors">
                                  {work.title}
                                </h3>
                                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-umber">
                                  {work.excerpt}
                                </p>
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* 3. Hall Service & Leave Log */}
                {showSection("Services") && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-3xl border border-border-warm bg-surface p-6 shadow-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <Activity className="h-5 w-5 text-sage" />
                        <h2 className="font-serif text-2xl font-bold text-ink">
                          Hall Service &amp; Leave Log
                        </h2>
                      </div>
                      <Link
                        href="/portal/activity/services"
                        className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-canvas px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-ceramic-soft"
                      >
                        Show All <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <div className="mt-4 space-y-2.5">
                      {serviceRecords.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-border-warm bg-canvas p-5 text-center text-xs text-umber">
                          No room bookings, guest passes, or leave notices
                          submitted yet. Visit{" "}
                          <Link
                            href="/services"
                            className="font-semibold text-ink underline"
                          >
                            Hall Services
                          </Link>{" "}
                          to submit a request.
                        </div>
                      ) : (
                        serviceRecords.slice(0, 3).map((srv) => (
                          <div
                            key={srv.id}
                            className="rounded-2xl border border-border-warm bg-canvas p-3.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-sage">
                                {formatServiceTitle(srv.serviceType)}
                              </span>
                              <span className="text-[11px] text-umber">
                                {formatShortDate(srv.createdAt)}
                              </span>
                            </div>
                            <p className="mt-1 line-clamp-2 text-xs text-umber">
                              {Object.entries(srv.payload)
                                .filter(([, v]) => Boolean(v))
                                .slice(0, 3)
                                .map(([k, v]) => `${k}: ${v}`)
                                .join(" • ")}
                            </p>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
