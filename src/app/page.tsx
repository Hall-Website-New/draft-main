"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  Trophy,
  Award,
  Medal,
  Users,
  Quote,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Pause,
  Play,
} from "lucide-react";
import {
  hallConfig,
  achievementsData,
  officialsData,
  testimonials,
} from "@/data/hallData";
import {
  FadeIn,
  StaggerGrid,
  StaggerItem,
  MagneticButton,
} from "@/components/MotionPrimitives";
import { Showcase3DCarousel } from "@/components/Showcase3DCarousel";
import { HallCube3D } from "@/components/HallCube3D";
import { SectionBackdrop } from "@/components/SectionBackdrop";

export default function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [alumPaused, setAlumPaused] = useState(false);
  const [flippedCard, setFlippedCard] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || alumPaused) return;
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [shouldReduceMotion, alumPaused]);

  const kineticRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroBgScale = useTransform(heroScroll, [0, 1], [1.04, 1.18]);
  const heroBgY = useTransform(heroScroll, [0, 1], ["0%", "14%"]);

  const { scrollYProgress: kineticScroll } = useScroll({
    target: kineticRef,
    offset: ["start end", "end start"],
  });
  const xLeft = useTransform(kineticScroll, [0, 1], ["-8%", "8%"]);
  const xRight = useTransform(kineticScroll, [0, 1], ["8%", "-8%"]);

  const featuredOfficials = officialsData.slice(0, 4);
  const featuredAchievements = achievementsData.slice(0, 3);

  const nextTestimonial = () =>
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () =>
    setActiveTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );

  return (
    <div className="overflow-hidden">
      {/* FULL-BLEED HALL BACKGROUND IMAGE HERO */}
      <section
        ref={heroRef}
        className="relative flex min-h-[86vh] items-center overflow-hidden border-b border-border-warm"
      >
        {/* Bottom-Layer Hall Image with Scroll Parallax & Subtle Zoom */}
        <motion.div
          style={{ scale: heroBgScale, y: heroBgY }}
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1.04, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        >
          <img
            src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1800&q=85"
            alt="Acharya Jagadish Chandra Bose Hall of Residence"
            className="h-full w-full object-cover"
          />
          {/* Warm Pastel-Beige & Ceramic Scrim for crisp text contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-canvas/95 via-canvas/85 to-canvas/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-canvas/30" />
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 20, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full border border-ochre/35 bg-surface/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-ochre-dark backdrop-blur-md elevation-1"
            >
              <Sparkles className="h-3.5 w-3.5 text-ochre" />
              {hallConfig.fullName}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 34, rotateX: 8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-serif text-3xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-7xl"
            >
              Where Heritage Meets{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-sage">Curiosity</span>
                <span className="absolute bottom-1.5 left-0 -z-0 h-3.5 w-full bg-ceramic/90" />
              </span>{" "}
              &amp; Brotherhood.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-ink/85 sm:text-lg"
            >
              Welcome to the digital home of{" "}
              <strong className="font-semibold text-ink">
                {hallConfig.fullName}
              </strong>
              —exploring our heritage, events, magazine, gallery, hall council,
              and boarder services.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.48 }}
              className="mt-8 flex flex-wrap items-center gap-5"
            >
              <MagneticButton>
                <Link
                  href="/portal"
                  className="elevation-3 inline-flex items-center gap-2 rounded-2xl bg-ink px-7 py-4 text-sm font-semibold text-surface transition-colors hover:bg-sage"
                >
                  <ShieldCheck className="h-4 w-4 text-ceramic" />
                  Enter Boarder Portal
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/events"
                  className="elevation-1 inline-flex items-center gap-2 rounded-2xl border border-border-warm bg-surface/90 px-7 py-4 text-sm font-semibold text-ink backdrop-blur-md transition-colors hover:border-ochre hover:bg-ceramic-soft"
                >
                  Explore Events
                </Link>
              </MagneticButton>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SCROLL-LINKED KINETIC TYPOGRAPHY BAND */}
      <section
        id="hero-kinetic-band"
        ref={kineticRef}
        className="overflow-hidden border-b border-border-warm bg-ink py-8 text-canvas select-none"
      >
        <motion.div
          style={{ x: xLeft }}
          className="flex whitespace-nowrap font-serif text-3xl font-bold tracking-tight text-ceramic sm:text-5xl"
        >
          HERITAGE • INNOVATION • ILLUMINATION • BROTHERHOOD • HERITAGE •
          INNOVATION • ILLUMINATION •
        </motion.div>
        <motion.div
          style={{ x: xRight }}
          className="mt-2 flex whitespace-nowrap font-serif text-2xl font-medium tracking-widest text-canvas/55 uppercase sm:text-3xl"
        >
          ACHARYA JAGADISH CHANDRA BOSE HALL OF RESIDENCE • EST. LEGACY •
          RESIDENCE PORTAL •
        </motion.div>
      </section>

      {/* HERITAGE CARD + FULL-SPACE PILLAR DECK (Merged Section) */}
      <section className="relative overflow-hidden border-b border-border-warm bg-ceramic-aurora py-16">
        <SectionBackdrop variant="aurora-waves" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-ochre-dark">
                  Life &amp; Legacy
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-ink sm:text-3xl">
                  Everything Inside {hallConfig.shortName}
                </h2>
              </div>
              <p className="text-xs text-umber">
                Click the Heritage card to flip • Click the showcase card to cycle
              </p>
            </div>
          </FadeIn>

          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left: 180° Flip Heritage Card */}
            <FadeIn className="lg:col-span-4">
              <div
                className="h-full min-h-[380px] cursor-pointer"
                style={{ perspective: 1200 }}
                onClick={() => setFlippedCard((f) => !f)}
              >
                <motion.div
                  animate={{ rotateY: flippedCard ? 180 : 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative h-full min-h-[380px] w-full"
                >
                  <div
                    style={{ backfaceVisibility: "hidden" }}
                    className="elevation-3 absolute inset-0 flex flex-col justify-between rounded-3xl border border-ochre/35 bg-gradient-to-br from-ceramic-soft via-surface to-sage-soft/50 p-6"
                  >
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-[11px] font-bold text-ceramic">
                        <Sparkles className="h-3 w-3" /> Heritage Card
                      </span>
                      <h3 className="mt-4 font-serif text-2xl font-bold text-ink">
                        Acharya J.C. Bose Legacy
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-umber">
                        Named after India&apos;s pioneer of radio science &amp;
                        plant biophysics—our hall carries forward his spirit of
                        fearless experimentation.
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-ochre/20 pt-4 text-xs font-semibold text-ochre-dark">
                      <span>Click to flip 180°</span>
                      <span>1858 – 1937 →</span>
                    </div>
                  </div>

                  <div
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                    className="elevation-4 absolute inset-0 flex flex-col justify-between rounded-3xl border border-ochre/40 bg-ink p-6 text-canvas"
                  >
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-ceramic px-3 py-1 text-[11px] font-bold text-ink">
                        1895 • 1901 Milestones
                      </span>
                      <h3 className="mt-4 font-serif text-xl font-bold text-surface">
                        Millimeter Waves &amp; Crescograph
                      </h3>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-canvas/80">
                        <li>
                          • 1895: Demonstrated wireless radio waves at Town
                          Hall, Calcutta.
                        </li>
                        <li>
                          • 1901: Invented the Crescograph to measure plant
                          growth at 10,000x.
                        </li>
                        <li>
                          • Legacy: Inspires our Open IIT &amp; Illumination
                          teams.
                        </li>
                      </ul>
                    </div>
                    <p className="border-t border-canvas/15 pt-3 text-xs font-semibold text-ceramic">
                      Click again to flip back ↺
                    </p>
                  </div>
                </motion.div>
              </div>
            </FadeIn>

            {/* Right: Full-Space Pillar Card Stack */}
            <FadeIn delay={0.1} className="lg:col-span-8">
              <HallCube3D />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 3D COVERFLOW PERSPECTIVE CAROUSEL (Topographic Contours + Warm Diagonal Weave) */}
      <section className="relative overflow-hidden bg-subtle/50 bg-diagonal-weave py-16">
        <SectionBackdrop variant="topography" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col items-center text-center">
              <span className="rounded-full border border-ochre/30 bg-ceramic-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-ochre-dark">
                Hall Spotlight
              </span>
              <h2 className="mt-3 font-serif text-3xl font-bold text-ink sm:text-4xl">
                Upcoming Events &amp; Hall Moments
              </h2>
              <p className="mt-2 max-w-xl text-sm text-umber">
                Highlights from our upcoming festivals, competitions, and campus life.
              </p>
            </div>
          </FadeIn>

          <Showcase3DCarousel />
        </div>
      </section>

      {/* HALL ACHIEVEMENTS (Animated Sunburst + Hover Cards) */}
      <section className="relative overflow-hidden border-y border-border-warm bg-subtle/60 py-16">
        <SectionBackdrop variant="sunburst-rays" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-ochre-dark">
                  <Trophy className="h-3.5 w-3.5" /> Pride of {hallConfig.shortName}
                </span>
                <h2 className="mt-1 font-serif text-2xl font-bold text-ink sm:text-3xl">
                  Hall Achievements
                </h2>
              </div>
              <Link
                href="/achievements"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ochre-dark hover:underline"
              >
                Explore All Honours <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeIn>

          <StaggerGrid className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredAchievements.map((ach) => (
              <StaggerItem key={ach.id}>
                  <div className="elevation-2 flex h-full flex-col overflow-hidden rounded-3xl border border-border-warm bg-surface transition-all duration-300 hover:border-ochre/60 hover:bg-ceramic-soft/65 hover:shadow-xl">
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={ach.image}
                        alt={ach.title}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-surface/90 px-3 py-1 text-xs font-semibold text-ink">
                        {ach.category}
                      </span>
                      {ach.medal && (
                        <span
                          className={`absolute top-3 right-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                            ach.medal === "Gold"
                              ? "bg-ceramic text-ink"
                              : ach.medal === "Silver"
                              ? "bg-subtle text-ink"
                              : "bg-sage text-surface"
                          }`}
                        >
                          {ach.medal === "Gold" ? (
                            <Trophy className="h-3.5 w-3.5" />
                          ) : ach.medal === "Silver" ? (
                            <Medal className="h-3.5 w-3.5" />
                          ) : (
                            <Award className="h-3.5 w-3.5" />
                          )}
                          {ach.medal}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-xs font-semibold text-ochre-dark">
                          {ach.year}
                        </p>
                        <h3 className="mt-1 font-serif text-xl font-bold text-ink">
                          {ach.title}
                        </h3>
                        <p className="mt-2 text-sm text-umber">
                          {ach.description}
                        </p>
                      </div>
                      <p className="mt-4 border-t border-border-warm pt-3 text-xs font-semibold text-ink">
                        {ach.recipients}
                      </p>
                    </div>
                  </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* HALL OFFICIALS & COUNCIL (Architectural Colonnade Arches) */}
      <section className="relative overflow-hidden bg-ceramic-aurora py-16">
        <SectionBackdrop variant="colonnade-arches" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-ochre-dark">
                <Users className="h-3.5 w-3.5" /> Leadership
              </span>
              <h2 className="mt-1 font-serif text-2xl font-bold text-ink sm:text-3xl">
                Hall Officials &amp; Elected Council
              </h2>
            </div>
            <Link
              href="/officials"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ochre-dark hover:underline"
            >
              Full Directory &amp; Archive <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeIn>

        <StaggerGrid className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredOfficials.map((person) => (
            <StaggerItem key={person.id}>
                <div className="elevation-2 overflow-hidden rounded-3xl border border-border-warm bg-surface p-5 text-center h-full transition-colors duration-300 hover:border-ochre/60 hover:bg-ceramic-soft/65">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="mx-auto h-24 w-24 rounded-2xl object-cover border border-ochre/25"
                  />
                  <h3 className="mt-4 font-serif text-lg font-bold text-ink">
                    {person.name}
                  </h3>
                  <p className="text-xs font-semibold text-ochre-dark">
                    {person.role}
                  </p>
                  <p className="mt-2 text-xs text-umber line-clamp-2">
                    {person.bio}
                  </p>
                </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
        </div>
      </section>

      {/* TESTIMONIALS / ALUMNI TALK (Topography + Ceramic Wash) */}
      <section className="relative overflow-hidden border-t border-border-warm bg-subtle/40 py-16">
        <SectionBackdrop variant="dot-lattice" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div
            onMouseEnter={() => setAlumPaused(true)}
            onMouseLeave={() => setAlumPaused(false)}
            onFocus={() => setAlumPaused(true)}
            onBlur={() => setAlumPaused(false)}
            className="elevation-3 relative overflow-hidden rounded-3xl border border-ochre/30 bg-ceramic-soft/60 p-8 sm:p-12"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Quote className="h-9 w-9 text-ochre/60" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-ochre-dark">
                    Testimonials &amp; Alumni Talk
                  </p>
                  <p className="text-[11px] text-umber">
                    {alumPaused ? "Paused on interaction" : "Auto-rotating every 5s"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setAlumPaused((p) => !p)}
                aria-label={alumPaused ? "Play carousel" : "Pause carousel"}
                className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-surface/90 px-3 py-1.5 text-xs font-semibold text-ink hover:bg-ceramic cursor-pointer"
              >
                {alumPaused ? (
                  <>
                    <Play className="h-3.5 w-3.5" /> Play
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5" /> Pause
                  </>
                )}
              </button>
            </div>

            <div className="mt-6 flex min-h-[155px] items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonials[activeTestimonial].id}
                  initial={{ opacity: 0, x: 24, rotateY: 6 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  exit={{ opacity: 0, x: -24, rotateY: -6 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full"
                >
                  <blockquote className="max-w-4xl font-serif text-xl leading-relaxed text-ink sm:text-2xl">
                    “{testimonials[activeTestimonial].quote}”
                  </blockquote>
                  <div className="mt-6 flex items-center gap-3.5">
                    <img
                      src={testimonials[activeTestimonial].avatar}
                      alt={testimonials[activeTestimonial].name}
                      className="h-12 w-12 rounded-full object-cover border border-ochre/40"
                    />
                    <div>
                      <p className="text-sm font-bold text-ink">
                        {testimonials[activeTestimonial].name}
                      </p>
                      <p className="text-xs text-umber">
                        {testimonials[activeTestimonial].batch}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-ochre/20 pt-4">
              <div className="flex items-center gap-2">
                {testimonials.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTestimonial(i)}
                    aria-label={`Show testimonial from ${t.name}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      i === activeTestimonial
                        ? "w-8 bg-ochre"
                        : "w-2 bg-border-warm hover:bg-ochre/50"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevTestimonial}
                  aria-label="Previous testimonial"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-warm bg-surface text-ink hover:bg-ceramic cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextTestimonial}
                  aria-label="Next testimonial"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-warm bg-surface text-ink hover:bg-ceramic cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </FadeIn>
        </div>
      </section>
    </div>
  );
}
