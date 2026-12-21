"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera } from "lucide-react";
import { galleryData, GalleryPhoto } from "@/data/hallData";
import { PageHeader } from "@/components/MotionPrimitives";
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

  const photos: GalleryPhoto[] =
    selected === "All"
      ? galleryData
      : galleryData.filter((g) => g.category === selected);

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
                onClick={() => setSelected(cat)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                  selected === cat
                    ? "bg-ink text-surface shadow-xs"
                    : "border border-border-warm bg-surface text-umber hover:text-ink"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Album Containers (Click to open /gallery/[id]) */}
          <motion.div
            layout
            className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence>
              {photos.map((photo) => (
                <motion.div
                  layout
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <Link
                    href={`/gallery/${photo.id}`}
                    className="group relative block overflow-hidden rounded-3xl border border-border-warm bg-surface shadow-xs transition-colors duration-300 hover:border-ochre/70"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={photo.image}
                        alt={photo.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/85 via-ink/20 to-transparent p-5 opacity-95 transition-opacity">
                      <span className="w-fit rounded-full bg-ceramic px-2.5 py-0.5 text-[11px] font-bold text-ink">
                        {photo.category} • {photo.albumImages.length} Photos
                      </span>
                      <h3 className="mt-2 font-serif text-lg font-bold text-surface">
                        {photo.title}
                      </h3>
                      <p className="mt-0.5 flex items-center gap-1.5 text-xs text-canvas/80">
                        <Camera className="h-3.5 w-3.5" /> {photo.photographer}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
