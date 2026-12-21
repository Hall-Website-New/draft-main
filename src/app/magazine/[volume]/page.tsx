"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  X,
} from "lucide-react";
import {
  magazineData,
  pastMagazineEditions,
  MagazinePiece,
} from "@/data/hallData";
import { downloadPieceAsPdf, downloadVolumeAsPdf } from "@/lib/pdfExport";
import { PageHeader } from "@/components/MotionPrimitives";
import { SectionBackdrop } from "@/components/SectionBackdrop";

const pieceTypes = [
  "All",
  "Article",
  "Poem",
  "Story",
  "Artwork",
  "Photograph",
] as const;

function slugToVolume(slug: string): string {
  // "vol-14" -> "Vol. 14"
  const match = slug.match(/^vol-(\d+)$/i);
  if (match) return `Vol. ${match[1]}`;
  return decodeURIComponent(slug);
}

export default function MagazineVolumePage() {
  const params = useParams<{ volume: string }>();
  const volumeLabel = slugToVolume(params?.volume || "");
  const edition = pastMagazineEditions.find(
    (e) => e.volume.toLowerCase() === volumeLabel.toLowerCase()
  );

  const [filter, setFilter] = useState<string>("All");
  const [activePiece, setActivePiece] = useState<MagazinePiece | null>(null);
  const [pageDir, setPageDir] = useState<1 | -1>(1);
  const shouldReduceMotion = useReducedMotion();

  const volumePieces = edition
    ? magazineData.filter((m) => m.edition.startsWith(edition.volume))
    : [];

  const filteredPieces =
    filter === "All"
      ? volumePieces
      : volumePieces.filter((m) => m.type === filter);

  const currentPieceIndex = activePiece
    ? volumePieces.findIndex((p) => p.id === activePiece.id)
    : -1;
  const hasPrevPiece = currentPieceIndex > 0;
  const hasNextPiece =
    currentPieceIndex !== -1 && currentPieceIndex < volumePieces.length - 1;

  const goPrevPiece = () => {
    if (!hasPrevPiece) return;
    setPageDir(-1);
    setActivePiece(volumePieces[currentPieceIndex - 1]);
  };

  const goNextPiece = () => {
    if (!hasNextPiece) return;
    setPageDir(1);
    setActivePiece(volumePieces[currentPieceIndex + 1]);
  };

  useEffect(() => {
    if (!activePiece) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrevPiece();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNextPiece();
      } else if (e.key === "Escape") {
        setActivePiece(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (!edition) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-16 text-center">
        <p className="font-serif text-2xl font-bold text-ink">
          Magazine volume not found
        </p>
        <Link
          href="/magazine"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-surface hover:bg-sage"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Magazine
        </Link>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        badge={`The Crescograph • ${edition.year}`}
        title={`${edition.volume} — ${edition.theme}`}
        subtitle={`${volumePieces.length} published pieces • ${edition.pages} pages in this edition.`}
        backdrop="colonnade-arches"
      />

      <section className="relative min-h-[65vh] overflow-hidden bg-diagonal-weave py-12">
        <SectionBackdrop variant="aurora-waves" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/magazine"
                className="inline-flex items-center gap-1.5 rounded-xl border border-border-warm bg-surface px-4 py-2 text-xs font-semibold text-ink hover:bg-ceramic-soft"
              >
                <ArrowLeft className="h-4 w-4" /> All Volumes
              </Link>
              <button
                type="button"
                onClick={() =>
                  downloadVolumeAsPdf(
                    edition.volume,
                    edition.theme,
                    edition.year,
                    volumePieces
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#181512] px-4 py-2 text-xs font-semibold text-[#F3D27A] transition-colors hover:bg-sage hover:text-surface cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" /> Download Full Volume PDF
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {pieceTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    filter === type
                      ? "bg-ink text-surface"
                      : "border border-border-warm bg-surface text-umber hover:text-ink"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPieces.map((item) => (
              <motion.article
                key={item.id}
                layout
                className="flex h-full flex-col overflow-hidden rounded-3xl border border-border-warm bg-surface transition-all duration-300 hover:border-ochre/60 hover:bg-ceramic-soft/65 hover:shadow-xl"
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
                      <button
                        type="button"
                        onClick={() => setActivePiece(item)}
                        className="rounded-md text-left transition-colors hover:text-ochre-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre cursor-pointer"
                      >
                        {item.title}
                      </button>
                    </h2>
                    <p className="mt-2 text-sm text-umber line-clamp-3">
                      {item.excerpt}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border-warm pt-3 text-xs">
                    <div>
                      <span className="font-semibold text-ink">
                        {item.author}
                      </span>
                      <span className="block text-[11px] text-umber">
                        {item.batch}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setActivePiece(item)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border-warm bg-canvas px-2.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-ochre hover:bg-ceramic-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre cursor-pointer"
                      >
                        Read
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadPieceAsPdf(item)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#181512] px-2.5 py-1.5 text-xs font-semibold text-[#F3D27A] transition-colors hover:bg-sage hover:text-surface cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" /> Download PDF
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Reader Modal (Arrows beside box + Page-Turn Animation) */}
      <AnimatePresence>
        {activePiece && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4 backdrop-blur-xs"
            onClick={() => setActivePiece(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{ perspective: 1400 }}
              className="flex w-full max-w-3xl flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
            >
              {volumePieces.length > 1 && currentPieceIndex !== -1 && (
                <button
                  type="button"
                  onClick={goPrevPiece}
                  disabled={!hasPrevPiece}
                  aria-label="Previous piece in volume"
                  className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-surface/30 bg-surface/95 text-ink shadow-lg transition-all enabled:hover:bg-ceramic enabled:cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed sm:flex"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <AnimatePresence mode="wait" custom={pageDir}>
                <motion.div
                  key={activePiece.id}
                  custom={pageDir}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          rotateY: pageDir > 0 ? 38 : -38,
                          x: pageDir > 0 ? 36 : -36,
                          scale: 0.96,
                        }
                  }
                  animate={{ opacity: 1, rotateY: 0, x: 0, scale: 1 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          rotateY: pageDir > 0 ? -38 : 38,
                          x: pageDir > 0 ? -36 : 36,
                          scale: 0.96,
                        }
                  }
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    transformStyle: "preserve-3d",
                    transformOrigin:
                      pageDir > 0 ? "left center" : "right center",
                  }}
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
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-warm pt-4">
                    <span className="text-xs text-umber">
                      {volumePieces.length > 1 && currentPieceIndex !== -1
                        ? `Piece ${currentPieceIndex + 1} of ${volumePieces.length} in ${edition.volume}`
                        : "Save this piece for offline reading"}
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
              </AnimatePresence>

              {volumePieces.length > 1 && currentPieceIndex !== -1 && (
                <button
                  type="button"
                  onClick={goNextPiece}
                  disabled={!hasNextPiece}
                  aria-label="Next piece in volume"
                  className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-surface/30 bg-surface/95 text-ink shadow-lg transition-all enabled:hover:bg-ceramic enabled:cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed sm:flex"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}

              {volumePieces.length > 1 && currentPieceIndex !== -1 && (
                <div className="flex items-center justify-center gap-4 sm:hidden">
                  <button
                    type="button"
                    onClick={goPrevPiece}
                    disabled={!hasPrevPiece}
                    aria-label="Previous piece in volume"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-surface/30 bg-surface/95 text-ink shadow-lg transition-all enabled:hover:bg-ceramic enabled:cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <span className="text-xs font-medium text-surface/90">
                    {currentPieceIndex + 1} / {volumePieces.length}
                  </span>
                  <button
                    type="button"
                    onClick={goNextPiece}
                    disabled={!hasNextPiece}
                    aria-label="Next piece in volume"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-surface/30 bg-surface/95 text-ink shadow-lg transition-all enabled:hover:bg-ceramic enabled:cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
