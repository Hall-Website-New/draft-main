"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/MotionPrimitives";
import { SectionBackdrop } from "@/components/SectionBackdrop";

interface ActivityMagazineWork {
  id: string;
  title: string;
  category: string;
  edition: string;
  authorName: string;
  batch?: string;
  excerpt: string;
  content: string;
  coverImage: string;
  readTime?: string;
  status: string;
  mediaFileName?: string;
}

export default function MagazineWorksAllPage() {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [works, setWorks] = useState<ActivityMagazineWork[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/activity");
        if (res.ok) {
          const data = await res.json();
          setAuthorized(Boolean(data.user));
          setWorks(data.magazineWorks || []);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div>
      <PageHeader
        badge="My Activity • Magazine"
        title="Published & Submitted Magazine Works"
        subtitle="Your published articles, poetry, artwork, and photo-essays in The Crescograph along with pending editorial submissions."
        backdrop="colonnade-arches"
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

      <section className="relative overflow-hidden bg-diagonal-weave py-12">
        <SectionBackdrop variant="aurora-waves" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="rounded-3xl border border-border-warm bg-surface p-10 text-center text-sm text-umber">
              Loading your magazine contributions...
            </div>
          ) : !authorized ? (
            <div className="mx-auto max-w-lg rounded-3xl border border-border-warm bg-surface p-8 text-center shadow-sm">
              <ShieldCheck className="mx-auto h-8 w-8 text-ochre-dark" />
              <h2 className="mt-3 font-serif text-2xl font-bold text-ink">
                Boarder Sign In Required
              </h2>
              <Link
                href="/portal?redirect=/portal/activity/magazine"
                className="mt-5 inline-flex items-center rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-surface hover:bg-sage"
              >
                Sign In to Continue
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {works.map((work) => {
                const isPublished = work.status === "Published";
                return (
                  <motion.div
                    key={work.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col overflow-hidden rounded-3xl border border-border-warm bg-surface shadow-xs transition-all duration-300 hover:border-ochre/60 hover:bg-ceramic-soft/40 hover:shadow-md"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={work.coverImage}
                        alt={work.title}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-surface/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur-xs">
                        {work.category}
                      </span>
                      <span
                        className={`absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-bold ${
                          isPublished
                            ? "bg-sage text-surface"
                            : "bg-ceramic text-ink"
                        }`}
                      >
                        {work.status}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-ochre-dark">
                          {work.edition}
                          {work.readTime ? ` • ${work.readTime}` : ""}
                        </p>
                        <h3 className="mt-1.5 font-serif text-xl font-bold text-ink">
                          {work.title}
                        </h3>
                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-umber">
                          {work.excerpt}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-border-warm pt-3.5 text-xs">
                        <span className="text-umber">
                          By {work.authorName}
                          {work.batch ? ` (${work.batch})` : ""}
                        </span>
                        <Link
                          href="/magazine"
                          className="inline-flex items-center gap-1 font-semibold text-ochre-dark hover:underline"
                        >
                          <BookOpen className="h-3.5 w-3.5" /> Magazine
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
