"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, X, ChevronLeft, ChevronRight } from "lucide-react";
import { galleryData, GalleryPhoto } from "@/data/hallData";
import { PageHeader, TiltCard3D } from "@/components/MotionPrimitives";
import { SectionBackdrop } from "@/components/SectionBackdrop";

const galleryCategories = [
  "All",
  "Illumination",
  "GC Events",
  "Social & Cultural",
  "Memories",
  "Randoms",
] as const;

export default function GalleryPage() {
  const [selected, setSelected] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const photos: GalleryPhoto[] =
    selected === "All"
      ? galleryData
      : galleryData.filter((g) => g.category === selected);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const prevPhoto = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + photos.length) % photos.length);
  };
  const nextPhoto = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % photos.length);
  };

  return (
    <div>
      <PageHeader
        badge="Visual Archive"
        title="Gallery of Hall Life"
        subtitle="Captured moments from Illumination nights, GC victories, cultural stages, hostel corridors, and everyday camaraderie."
        backdrop="topography"
      />

      <section className="relative overflow-hidden bg-ceramic-aurora py-12">
        <SectionBackdrop variant="dot-lattice" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelected(cat);
                setLightboxIndex(null);
              }}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                selected === cat
                  ? "bg-ink text-surface shadow-xs"
                  : "border border-border-warm bg-surface text-umber hover:text-ink"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence>
            {photos.map((photo, index) => (
              <motion.div
                layout
                key={photo.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={() => openLightbox(index)}
                className="cursor-pointer"
              >
                <TiltCard3D intensity={9}>
                <div className="group relative overflow-hidden rounded-3xl border border-border-warm bg-surface shadow-xs transition-colors duration-300 hover:border-ochre/70">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/85 via-ink/20 to-transparent p-5 opacity-95 transition-opacity">
                  <span className="w-fit rounded-full bg-ceramic px-2.5 py-0.5 text-[11px] font-bold text-ink">
                    {photo.category} • {photo.year}
                  </span>
                  <h3 className="mt-2 font-serif text-lg font-bold text-surface">
                    {photo.title}
                  </h3>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-canvas/80">
                    <Camera className="h-3.5 w-3.5" /> {photo.photographer}
                  </p>
                </div>
                </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && photos[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-5 right-5 rounded-full bg-surface/15 p-2 text-surface hover:bg-surface/25"
              aria-label="Close lightbox"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                prevPhoto();
              }}
              className="absolute left-4 rounded-full bg-surface/15 p-3 text-surface hover:bg-surface/25"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.div
              key={photos[lightboxIndex].id}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl overflow-hidden rounded-3xl border border-surface/20 bg-surface shadow-2xl"
            >
              <img
                src={photos[lightboxIndex].image}
                alt={photos[lightboxIndex].title}
                className="max-h-[70vh] w-full object-cover"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 p-5">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-ochre-dark">
                    {photos[lightboxIndex].category} • {photos[lightboxIndex].year}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-ink">
                    {photos[lightboxIndex].title}
                  </h3>
                </div>
                <p className="text-xs text-umber">
                  Photo by {photos[lightboxIndex].photographer}
                </p>
              </div>
            </motion.div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              className="absolute right-4 rounded-full bg-surface/15 p-3 text-surface hover:bg-surface/25"
              aria-label="Next image"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
