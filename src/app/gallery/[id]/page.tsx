"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryData } from "@/data/hallData";
import { SectionBackdrop } from "@/components/SectionBackdrop";

export default function GalleryAlbumPage() {
  const params = useParams<{ id: string }>();
  const album = galleryData.find((g) => g.id === params?.id);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [dir, setDir] = useState<1 | -1>(1);
  const shouldReduceMotion = useReducedMotion();

  const images = album?.albumImages ?? [];
  const hasPrev = activeIdx !== null && activeIdx > 0;
  const hasNext = activeIdx !== null && activeIdx < images.length - 1;

  const goPrev = () => {
    if (!hasPrev || activeIdx === null) return;
    setDir(-1);
    setActiveIdx(activeIdx - 1);
  };

  const goNext = () => {
    if (!hasNext || activeIdx === null) return;
    setDir(1);
    setActiveIdx(activeIdx + 1);
  };

  useEffect(() => {
    if (activeIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "Escape") {
        setActiveIdx(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (!album) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-16 text-center">
        <p className="font-serif text-2xl font-bold text-ink">
          Gallery album not found
        </p>
        <Link
          href="/gallery"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-surface hover:bg-sage"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Gallery
        </Link>
      </div>
    );
  }

  return (
    <section className="relative min-h-[85vh] overflow-hidden bg-ceramic-aurora py-10">
      <SectionBackdrop variant="dot-lattice" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 rounded-xl border border-border-warm bg-surface/90 px-4 py-2 text-sm font-semibold text-ink shadow-xs transition-colors hover:border-ochre hover:bg-ceramic-soft"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Gallery
          </Link>
        </div>

        {/* Images Only Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((imgUrl, idx) => (
            <motion.button
              key={`${album.id}-${idx}`}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              onClick={() => setActiveIdx(idx)}
              aria-label={`Open ${album.title} image ${idx + 1}`}
              className="group block w-full cursor-pointer overflow-hidden rounded-xl border border-border-warm bg-surface text-left shadow-sm transition-colors hover:border-ochre/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={imgUrl}
                  alt={`${album.title} ${idx + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Image Viewer Modal (Arrows beside box + Keyboard & Page-Turn Transition) */}
      <AnimatePresence>
        {activeIdx !== null && images[activeIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-4 backdrop-blur-xs"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex w-full max-w-4xl flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
            >
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={!hasPrev}
                  aria-label="Previous image"
                  className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-surface/30 bg-surface/95 text-ink shadow-lg transition-all enabled:hover:bg-ceramic enabled:cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed sm:flex"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={activeIdx}
                  custom={dir}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: dir > 0 ? 28 : -28 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: dir > 0 ? -28 : 28 }
                  }
                  transition={{ duration: 0.24, ease: "easeOut" }}
                  className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-border-warm bg-surface shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIdx(null)}
                    aria-label="Close image viewer"
                    className="absolute top-3 right-3 z-10 rounded-full bg-surface/90 p-2 text-ink shadow-md hover:bg-ceramic cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <img
                    src={images[activeIdx]}
                    alt={`${album.title} ${activeIdx + 1}`}
                    className="max-h-[80vh] w-full object-contain bg-ink/5"
                  />
                </motion.div>
              </AnimatePresence>

              {images.length > 1 && (
                <button
                  type="button"
                  onClick={goNext}
                  disabled={!hasNext}
                  aria-label="Next image"
                  className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-surface/30 bg-surface/95 text-ink shadow-lg transition-all enabled:hover:bg-ceramic enabled:cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed sm:flex"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}

              {images.length > 1 && (
                <div className="flex items-center justify-center gap-4 sm:hidden">
                  <button
                    type="button"
                    onClick={goPrev}
                    disabled={!hasPrev}
                    aria-label="Previous image"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-surface/30 bg-surface/95 text-ink shadow-lg transition-all enabled:hover:bg-ceramic enabled:cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <span className="text-xs font-medium text-surface/90">
                    {activeIdx + 1} / {images.length}
                  </span>
                  <button
                    type="button"
                    onClick={goNext}
                    disabled={!hasNext}
                    aria-label="Next image"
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
    </section>
  );
}
