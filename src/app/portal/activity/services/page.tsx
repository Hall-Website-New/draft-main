"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Activity, ArrowLeft, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/MotionPrimitives";
import { SectionBackdrop } from "@/components/SectionBackdrop";

interface ActivityServiceRecord {
  id: string;
  serviceType: "booking" | "guest" | "leave" | "feedback";
  payload: Record<string, string>;
  createdAt: string;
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

export default function ServiceLogsAllPage() {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [records, setRecords] = useState<ActivityServiceRecord[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/activity");
        if (res.ok) {
          const data = await res.json();
          setAuthorized(Boolean(data.user));
          setRecords(data.serviceRecords || []);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div>
      <PageHeader
        badge="My Activity • Services"
        title="All Hall Service & Leave Records"
        subtitle="Your submitted common room bookings, guest room passes, outstation leave intimations, and hall feedback."
        backdrop="dot-lattice"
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
              Loading service records...
            </div>
          ) : !authorized ? (
            <div className="mx-auto max-w-lg rounded-3xl border border-border-warm bg-surface p-8 text-center shadow-sm">
              <ShieldCheck className="mx-auto h-8 w-8 text-ochre-dark" />
              <h2 className="mt-3 font-serif text-2xl font-bold text-ink">
                Boarder Sign In Required
              </h2>
              <Link
                href="/portal?redirect=/portal/activity/services"
                className="mt-5 inline-flex items-center rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-surface hover:bg-sage"
              >
                Sign In to Continue
              </Link>
            </div>
          ) : records.length === 0 ? (
            <div className="rounded-3xl border border-border-warm bg-surface p-10 text-center text-sm text-umber">
              No room bookings, guest passes, or leave notices submitted yet.{" "}
              <Link
                href="/services"
                className="font-semibold text-sage underline"
              >
                Open Hall Services
              </Link>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {records.map((srv) => (
                <motion.div
                  key={srv.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-3xl border border-border-warm bg-surface p-6 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-soft px-3 py-1 text-xs font-bold text-sage">
                      <Activity className="h-3.5 w-3.5" />
                      {formatServiceTitle(srv.serviceType)}
                    </span>
                    <span className="text-xs text-umber">
                      {new Date(srv.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "2-digit",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <dl className="mt-4 space-y-2 text-xs">
                    {Object.entries(srv.payload)
                      .filter(([, v]) => Boolean(v))
                      .map(([k, v]) => (
                        <div
                          key={k}
                          className="flex justify-between gap-3 border-b border-border-warm/60 pb-1.5"
                        >
                          <dt className="capitalize text-umber">{k}</dt>
                          <dd className="font-semibold text-ink text-right">
                            {v}
                          </dd>
                        </div>
                      ))}
                  </dl>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
