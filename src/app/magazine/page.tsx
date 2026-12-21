"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Feather,
  Send,
  CheckCircle2,
  X,
  ArrowRight,
  Sparkles,
  Upload,
  Download,
} from "lucide-react";
import {
  magazineData,
  pastMagazineEditions,
  MagazinePiece,
} from "@/data/hallData";
import { downloadPieceAsPdf, downloadVolumeAsPdf } from "@/lib/pdfExport";
import { PageHeader, FadeIn } from "@/components/MotionPrimitives";
import { SectionBackdrop } from "@/components/SectionBackdrop";

function volumeToSlug(volume: string): string {
  return volume.toLowerCase().replace(/\.\s*/g, "-");
}

export default function MagazinePage() {
  const [activePiece, setActivePiece] = useState<MagazinePiece | null>(null);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [submitOpen, setSubmitOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const featuredStories = magazineData.slice(0, 3);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = setInterval(() => {
      setFeaturedIndex((prev) => (prev + 1) % featuredStories.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [shouldReduceMotion, featuredStories.length]);

  const currentFeatured = featuredStories[featuredIndex];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitting(true);
    try {
      const form = e.currentTarget;
      const fd = new FormData(form);
      if (selectedFile) {
        fd.set("mediaFile", selectedFile);
      } else {
        fd.delete("mediaFile");
      }

      const res = await fetch("/api/magazine/submit", {
        method: "POST",
        body: fd,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setSubmitError(
          data.error ||
            (res.status === 401
              ? "Please sign in via the Boarder Portal before submitting."
              : "Could not submit your piece. Please try again.")
        );
        return;
      }

      form.reset();
      setSelectedFile(null);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setSubmitOpen(false);
      }, 1800);
    } catch {
      setSubmitError("Network error while uploading submission.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader
        badge="Magazine Services"
        title="The Crescograph — Digital Hall Magazine"
        subtitle="A literary, artistic, and photographic chronicle where JCB residents and alumni publish stories, poems, artwork, and revisit past editions."
        backdrop="colonnade-arches"
      />

      {/* 1. Full-Row Featured Story (Separate Animated Background) */}
      <section className="relative overflow-hidden border-b border-border-warm bg-ceramic-aurora py-12">
        <SectionBackdrop variant="dot-lattice" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="elevation-4 relative overflow-hidden rounded-3xl border border-ochre/35 bg-surface">
              <div className="relative h-[410px] w-full sm:h-[420px]">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={currentFeatured.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.0, ease: "easeInOut" }}
                    onClick={() => setActivePiece(currentFeatured)}
                    className="absolute inset-0 cursor-pointer"
                  >
                    <img
                      src={currentFeatured.coverImage}
                      alt={currentFeatured.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/10" />

                    <div className="absolute top-4 right-4 left-4 flex flex-wrap items-center justify-between gap-2 sm:top-5 sm:right-5 sm:left-5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-ceramic px-3.5 py-1 text-xs font-bold text-ink shadow-sm">
                        <Sparkles className="h-3.5 w-3.5" /> Featured{" "}
                        {currentFeatured.type}
                      </span>
                      <span className="rounded-full bg-surface/90 px-3 py-1 text-xs font-bold text-ink backdrop-blur-xs">
                        {currentFeatured.readTime}
                      </span>
                    </div>

                    <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-surface/20 bg-ink/70 p-4 text-surface backdrop-blur-md sm:right-5 sm:bottom-5 sm:left-5 sm:p-6">
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-ceramic">
                        {currentFeatured.edition} • {currentFeatured.author} (
                        {currentFeatured.batch})
                      </p>
                      <h2 className="mt-1 font-serif text-2xl font-bold sm:text-3xl">
                        {currentFeatured.title}
                      </h2>
                      <div className="mt-1.5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                        <p className="max-w-3xl text-xs leading-relaxed text-canvas/85 sm:text-sm line-clamp-2">
                          {currentFeatured.excerpt}
                        </p>
                        <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-ceramic">
                          Read Featured Story{" "}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-1.5">
              {featuredStories.map((fs, i) => (
                <button
                  key={fs.id}
                  type="button"
                  onClick={() => setFeaturedIndex(i)}
                  aria-label={`Show featured story ${fs.title}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    i === featuredIndex ? "w-7 bg-ochre" : "w-2 bg-border-warm"
                  }`}
                />
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. Volumes Grid (Links to /magazine/[volume]) */}
      <section className="relative overflow-hidden bg-diagonal-weave py-12">
        <SectionBackdrop variant="aurora-waves" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-ochre-dark">
                Magazine Editions
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-ink sm:text-3xl">
                Select a Volume to Read
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setSubmitOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-ceramic px-4 py-2 text-sm font-semibold text-ink hover:bg-ochre hover:text-surface transition-colors cursor-pointer"
            >
              <Feather className="h-4 w-4" /> Submit Your Work
            </button>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pastMagazineEditions.map((ed) => {
              const count = magazineData.filter((m) =>
                m.edition.startsWith(ed.volume)
              ).length;
              return (
                <Link
                  key={ed.volume}
                  href={`/magazine/${volumeToSlug(ed.volume)}`}
                  className="elevation-2 group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-border-warm bg-surface text-left transition-all duration-300 hover:border-ochre/60 hover:bg-ceramic-soft/75"
                >
                  <div className="relative h-44 w-full overflow-hidden">
                    <img
                      src={ed.coverImage}
                      alt={`${ed.volume} Cover`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-ink px-3 py-1 text-xs font-bold text-ceramic">
                      {ed.volume}
                    </span>
                    <span className="absolute top-3 right-3 rounded-full bg-surface/90 px-2.5 py-1 text-[11px] font-semibold text-ink">
                      {ed.pages} Pages
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs font-semibold text-ochre-dark">
                        Academic Year {ed.year}
                      </p>
                      <h3 className="mt-1 font-serif text-xl font-bold text-ink">
                        {ed.theme}
                      </h3>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-border-warm pt-3 text-xs font-semibold text-ochre-dark">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          downloadVolumeAsPdf(
                            ed.volume,
                            ed.theme,
                            ed.year,
                            magazineData.filter((m) =>
                              m.edition.startsWith(ed.volume)
                            )
                          );
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#181512] px-2.5 py-1 text-[#F3D27A] hover:bg-sage hover:text-surface transition-colors cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download PDF
                      </button>
                      <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-1">
                        Open ({count}) <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Submit Work Popup Modal */}
      <AnimatePresence>
        {submitOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSubmitOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border-warm bg-surface p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-ochre-dark">
                    The Crescograph
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-ink">
                    Submit to the Next Edition
                  </h3>
                  <p className="mt-1 text-xs text-umber">
                    Open to current boarders and alumni. Share articles, poems,
                    stories, artwork, or photography.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitOpen(false)}
                  className="rounded-lg p-1.5 text-umber hover:bg-canvas cursor-pointer"
                  aria-label="Close submission modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {submitted ? (
                <div className="my-8 flex items-center gap-3 rounded-2xl bg-sage-soft p-5 text-sage">
                  <CheckCircle2 className="h-6 w-6 shrink-0" />
                  <div>
                    <p className="font-semibold">Submission Received!</p>
                    <p className="text-xs">
                      The Editorial Board will review your piece shortly.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                    >
                      {submitError}{" "}
                      {submitError.toLowerCase().includes("sign in") && (
                        <Link
                          href="/portal?redirect=/magazine"
                          className="font-bold underline"
                        >
                          Sign In →
                        </Link>
                      )}
                    </div>
                  )}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Your Name
                      </label>
                      <input
                        required
                        name="authorName"
                        type="text"
                        placeholder="Name"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Batch / Department
                      </label>
                      <input
                        required
                        name="batch"
                        type="text"
                        placeholder="e.g., 3rd Year ECE / Alumnus '18"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Email ID
                      </label>
                      <input
                        required
                        name="email"
                        type="email"
                        placeholder="e.g., name@institute.ac.in"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Phone Number
                      </label>
                      <input
                        required
                        name="phone"
                        type="tel"
                        placeholder="e.g., +91 98765 43210"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Category
                      </label>
                      <select
                        name="category"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      >
                        <option>Article</option>
                        <option>Poem</option>
                        <option>Story</option>
                        <option>Artwork</option>
                        <option>Photograph</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Title of Piece
                      </label>
                      <input
                        required
                        name="title"
                        type="text"
                        placeholder="Enter title"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink">
                      Upload Media (Image, Artwork, or Document)
                    </label>
                    <label className="mt-1 flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-ochre/50 bg-canvas px-4 py-3 text-sm transition-colors hover:border-ochre hover:bg-ceramic-soft/50">
                      <span className="flex items-center gap-2.5 text-umber">
                        <Upload className="h-4 w-4 shrink-0 text-ochre-dark" />
                        {selectedFile ? (
                          <span className="font-semibold text-ink">
                            {selectedFile.name} (
                            {Math.max(1, Math.round(selectedFile.size / 1024))}{" "}
                            KB)
                          </span>
                        ) : (
                          <span>
                            Choose file from File Manager (JPG, PNG, PDF, DOCX)
                          </span>
                        )}
                      </span>
                      <span className="rounded-lg bg-ink px-3 py-1 text-xs font-semibold text-surface">
                        Browse
                      </span>
                      <input
                        type="file"
                        name="mediaFile"
                        accept="image/*,.pdf,.doc,.docx"
                        onChange={(e) =>
                          setSelectedFile(e.target.files?.[0] ?? null)
                        }
                        className="hidden"
                      />
                    </label>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink">
                      Content / Notes
                    </label>
                    <textarea
                      required
                      name="content"
                      rows={4}
                      placeholder="Write your article/poem or add notes about your uploaded artwork/photos..."
                      className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-surface transition-colors hover:bg-sage disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />{" "}
                    {submitting
                      ? "Uploading & Submitting..."
                      : "Submit to Editorial Board"}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Featured Story Reader Modal */}
      <AnimatePresence>
        {activePiece && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4 backdrop-blur-xs"
            onClick={() => setActivePiece(null)}
          >
            <motion.div
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border-warm bg-surface p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-full bg-ceramic-soft px-3 py-1 text-xs font-semibold text-ochre-dark">
                  {activePiece.type} • {activePiece.edition}
                </span>
                <button
                  onClick={() => setActivePiece(null)}
                  className="rounded-lg p-1.5 text-umber hover:bg-canvas cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <h2 className="mt-4 font-serif text-2xl font-bold text-ink sm:text-3xl">
                {activePiece.title}
              </h2>
              <p className="mt-2 text-xs font-medium text-umber">
                By {activePiece.author} ({activePiece.batch}) •{" "}
                {activePiece.readTime}
              </p>
              <img
                src={activePiece.coverImage}
                alt={activePiece.title}
                className="mt-5 h-56 w-full rounded-2xl object-cover"
              />
              <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-ink/90">
                {activePiece.content}
              </p>
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-border-warm pt-4">
                <span className="text-xs text-umber">
                  Save this piece for offline reading
                </span>
                <button
                  type="button"
                  onClick={() => downloadPieceAsPdf(activePiece)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#181512] px-4 py-2 text-xs font-semibold text-[#F3D27A] transition-colors hover:bg-sage hover:text-surface cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" /> Download as PDF
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
