"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/MotionPrimitives";
import { SectionBackdrop } from "@/components/SectionBackdrop";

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
  time: string;
  venue: string;
  description: string;
}

export default function RegisteredEventsAllPage() {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [registrations, setRegistrations] = useState<ActivityRegistration[]>(
    []
  );

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/activity");
        if (res.ok) {
          const data = await res.json();
          setAuthorized(Boolean(data.user));
          setRegistrations(data.registrations || []);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div>
      <PageHeader
        badge="My Activity • Events"
        title="All Registered Events"
        subtitle="Complete list of your confirmed hall event registrations, team assignments, schedules, and venues."
        backdrop="aurora-waves"
        rightSlot={
          <Link
            href="/portal/activity"
            className="inline-flex items-center gap-2 rounded-xl border border-border-warm bg-surface px-4 py-2 text-xs font-semibold text-ink shadow-xs transition-colors hover:bg-ceramic-soft cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-ochre-dark" /> Back to My
            Activity
          </Link>
        }
      />

      <section className="relative overflow-hidden bg-ceramic-aurora py-12">
        <SectionBackdrop variant="topography" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="rounded-3xl border border-border-warm bg-surface p-10 text-center text-sm text-umber">
              Loading your registered events...
            </div>
          ) : !authorized ? (
            <div className="mx-auto max-w-lg rounded-3xl border border-border-warm bg-surface p-8 text-center shadow-sm">
              <ShieldCheck className="mx-auto h-8 w-8 text-ochre-dark" />
              <h2 className="mt-3 font-serif text-2xl font-bold text-ink">
                Boarder Sign In Required
              </h2>
              <Link
                href="/portal?redirect=/portal/activity/events"
                className="mt-5 inline-flex items-center rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-surface hover:bg-sage"
              >
                Sign In to Continue
              </Link>
            </div>
          ) : registrations.length === 0 ? (
            <div className="rounded-3xl border border-border-warm bg-surface p-10 text-center text-sm text-umber">
              You have not registered for any events yet.{" "}
              <Link href="/events" className="font-semibold text-sage underline">
                Browse Hall Events
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {registrations.map((reg) => (
                <motion.div
                  key={reg.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col overflow-hidden rounded-3xl border border-border-warm bg-surface shadow-xs transition-all duration-300 hover:border-ochre/60 hover:bg-ceramic-soft/40 hover:shadow-md"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={reg.image}
                      alt={reg.eventTitle}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-surface/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur-xs">
                      {reg.category}
                    </span>
                    <span className="absolute top-3 right-3 rounded-full bg-sage px-3 py-1 text-xs font-bold text-surface">
                      Registered
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-ink">
                        {reg.eventTitle}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-umber">
                        {reg.description}
                      </p>

                      <div className="mt-4 space-y-1.5 text-xs text-umber">
                        <p className="flex items-center gap-2">
                          <Calendar className="h-3.5 w-3.5 text-ochre-dark" />
                          {reg.date}
                        </p>
                        <p className="flex items-center gap-2">
                          <Clock className="h-3.5 w-3.5 text-ochre-dark" />
                          {reg.time}
                        </p>
                        <p className="flex items-center gap-2">
                          <MapPin className="h-3.5 w-3.5 text-ochre-dark" />
                          {reg.venue}
                        </p>
                        {reg.roleTeam && (
                          <p className="flex items-center gap-2 font-semibold text-ink">
                            <Users className="h-3.5 w-3.5 text-sage" />
                            {reg.roleTeam}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-border-warm pt-3.5 text-xs">
                      <span className="text-umber">
                        Roll {reg.rollNumber} • Room {reg.roomNumber}
                      </span>
                      <Link
                        href="/events"
                        className="font-semibold text-sage hover:underline"
                      >
                        Events Page →
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
