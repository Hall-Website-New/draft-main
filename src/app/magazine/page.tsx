"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Feather, Archive, Send, CheckCircle2, X } from "lucide-react";
import {
  magazineData,
  pastMagazineEditions,
  MagazinePiece,
} from "@/data/hallData";
import { PageHeader, FadeIn, TiltCard3D } from "@/components/MotionPrimitives";
import { SectionBackdrop } from "@/components/SectionBackdrop";

const pieceTypes = [
  "All",
  "Article",
  "Poem",
  "Story",
  "Artwork",
  "Photograph",
] as const;

export default function MagazinePage() {
  const [filter, setFilter] = useState<string>("All");
  const [activePiece, setActivePiece] = useState<MagazinePiece | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const pieces =
    filter === "All"
      ? magazineData
      : magazineData.filter((m) => m.type === filter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div>
      <PageHeader
        badge="Magazine Services"
        title="The Crescograph — Digital Hall Magazine"
        subtitle="A literary, artistic, and photographic chronicle where JCB residents and alumni publish stories, poems, artwork, and revisit past editions."
        backdrop="colonnade-arches"
      />

      <section className="relative overflow-hidden bg-diagonal-weave py-12">
        <SectionBackdrop variant="aurora-waves" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Filter */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {pieceTypes.map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  filter === type
                    ? "bg-ink text-surface"
                    : "border border-border-warm bg-surface text-umber hover:text-ink"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
          <a
            href="#submit-piece"
            className="inline-flex items-center gap-2 rounded-xl bg-ceramic px-4 py-2 text-sm font-semibold text-ink hover:bg-ochre hover:text-surface transition-colors"
          >
            <Feather className="h-4 w-4" /> Submit Your Work
          </a>
        </div>

        {/* Articles Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pieces.map((item) => (
            <TiltCard3D key={item.id} intensity={8}>
              <motion.article
                layout
                onClick={() => setActivePiece(item)}
                className="flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-border-warm bg-surface transition-all duration-300 hover:border-ochre/60 hover:bg-ceramic-soft/65 hover:shadow-xl"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-surface/90 px-3 py-1 text-xs font-bold text-ink">
                    {item.type}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-semibold text-ochre-dark">
                      {item.edition} • {item.readTime}
                    </p>
                    <h2 className="mt-2 font-serif text-xl font-bold text-ink">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm text-umber line-clamp-3">
                      {item.excerpt}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-border-warm pt-3 text-xs">
                    <span className="font-semibold text-ink">{item.author}</span>
                    <span className="text-umber">{item.batch}</span>
                  </div>
                </div>
              </motion.article>
            </TiltCard3D>
          ))}
        </div>

        {/* Past Editions Archive + Submission Form */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          {/* Archive */}
          <FadeIn className="lg:col-span-5">
            <div className="rounded-3xl border border-border-warm bg-surface p-6 sm:p-8">
              <div className="flex items-center gap-2 text-sage">
                <Archive className="h-5 w-5" />
                <h3 className="font-serif text-2xl font-bold text-ink">
                  Past Magazine Editions
                </h3>
              </div>
              <p className="mt-2 text-sm text-umber">
                Preserving the literary and creative heritage of JCB Hall across
                batches.
              </p>

              <div className="mt-6 space-y-3">
                {pastMagazineEditions.map((ed) => (
                  <div
                    key={ed.volume}
                    className="flex items-center justify-between rounded-2xl border border-border-warm bg-canvas p-4 transition-colors duration-300 hover:border-ochre/60 hover:bg-ceramic-soft/80 cursor-pointer"
                  >
                    <div>
                      <p className="font-serif text-base font-bold text-ink">
                        {ed.volume}: {ed.theme}
                      </p>
                      <p className="text-xs text-umber">
                        Academic Year {ed.year} • {ed.pages} Pages
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-xl bg-ceramic-soft px-3 py-1.5 text-xs font-semibold text-ochre-dark">
                      <BookOpen className="h-3.5 w-3.5" /> Read PDF
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Submit Work Form */}
          <FadeIn delay={0.1} className="lg:col-span-7" >
            <div
              id="submit-piece"
              className="rounded-3xl border border-ochre/30 bg-ceramic-soft/60 p-6 sm:p-8"
            >
              <h3 className="font-serif text-2xl font-bold text-ink">
                Submit to the Next Edition
              </h3>
              <p className="mt-1 text-sm text-umber">
                Open to current boarders and JCB alumni. Share articles, poems,
                stories, artwork, or photography.
              </p>

              {submitted ? (
                <div className="mt-6 flex items-center gap-3 rounded-2xl bg-sage-soft p-5 text-sage">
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
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Your Name
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Name"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Batch / Department
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g., 3rd Year ECE / Alumnus '18"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Category
                      </label>
                      <select className="mt-1 w-full rounded-xl border border-border-warm bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-ochre">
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
                        type="text"
                        placeholder="Enter title"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink">
                      Content / Drive Link for Artwork
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Write your article/poem or paste a link to high-res artwork/photos..."
                      className="mt-1 w-full rounded-xl border border-border-warm bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-surface transition-colors hover:bg-sage"
                  >
                    <Send className="h-4 w-4" /> Submit to Editorial Board
                  </button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
        </div>
      </section>

      {/* Reader Modal */}
      <AnimatePresence>
        {activePiece && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs"
            onClick={() => setActivePiece(null)}
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border-warm bg-surface p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-full bg-ceramic-soft px-3 py-1 text-xs font-semibold text-ochre-dark">
                  {activePiece.type} • {activePiece.edition}
                </span>
                <button
                  onClick={() => setActivePiece(null)}
                  className="rounded-lg p-1.5 text-umber hover:bg-canvas"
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
