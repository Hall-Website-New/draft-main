"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShieldCheck, Sparkles } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/magazine", label: "Magazine" },
  { href: "/officials", label: "Officials" },
  { href: "/achievements", label: "Achievements" },
  { href: "/gallery", label: "Gallery" },
  { href: "/services", label: "Services" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDarkHeader, setIsDarkHeader] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      const band =
        document.getElementById("hero-kinetic-band") ||
        document.getElementById("page-hero-header");
      if (band) {
        const rect = band.getBoundingClientRect();
        // Transform header to Black & Gold once past the kinetic banner (Home) or PageHeader (subpages)
        setIsDarkHeader(rect.bottom <= 68);
        return;
      }
      setIsDarkHeader(window.scrollY > 180);
    };

    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [pathname]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-500 ${
          isDarkHeader
            ? "border-[#F3D27A]/25 bg-[#181512]/95 text-[#FFFDF8]"
            : "border-border-warm bg-surface/85 text-ink"
        }`}
      >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl border shadow-xs transition-all duration-300 group-hover:scale-105 ${
              isDarkHeader
                ? "border-[#F3D27A] bg-[#F3D27A] text-[#181512]"
                : "border-ochre/30 bg-ceramic text-ink"
            }`}
          >
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span
              className={`block font-serif text-base font-bold tracking-tight transition-colors duration-500 sm:text-lg ${
                isDarkHeader ? "text-[#FFFDF8]" : "text-ink"
              }`}
            >
              JCB Hall
            </span>
            <span
              className={`block text-[10px] font-medium uppercase tracking-widest transition-colors duration-500 ${
                isDarkHeader ? "text-[#F3D27A]" : "text-umber"
              }`}
            >
              Hall of Residence
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300 ${
                  isDarkHeader
                    ? active
                      ? "text-[#F3D27A]"
                      : "text-[#E5DCCB] hover:text-[#F3D27A]"
                    : active
                    ? "text-ink"
                    : "text-umber hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className={`absolute inset-0 -z-10 rounded-lg border transition-colors duration-500 ${
                      isDarkHeader
                        ? "border-[#F3D27A]/40 bg-[#F3D27A]/15"
                        : "border-ochre/25 bg-ceramic-soft"
                    }`}
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <Link
            href="/portal"
            className={`hidden sm:inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold shadow-xs transition-all duration-300 hover:shadow-md ${
              isDarkHeader
                ? "bg-[#F3D27A] text-[#181512] hover:bg-[#FFFDF8]"
                : "bg-ink text-surface hover:bg-sage"
            }`}
          >
            <ShieldCheck
              className={`h-4 w-4 ${
                isDarkHeader ? "text-[#181512]" : "text-ceramic"
              }`}
            />
            Boarder Portal
          </Link>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border transition-colors duration-300 lg:hidden ${
              isDarkHeader
                ? "border-[#F3D27A]/30 bg-[#24201B] text-[#F3D27A]"
                : "border-border-warm bg-canvas text-ink"
            }`}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Floating Overlay — does not push page down) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`absolute top-full right-0 left-0 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-b shadow-2xl lg:hidden ${
              isDarkHeader
                ? "border-[#F3D27A]/20 bg-[#181512]"
                : "border-border-warm bg-surface"
            }`}
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isDarkHeader
                        ? active
                          ? "border border-[#F3D27A]/40 bg-[#F3D27A]/15 font-semibold text-[#F3D27A]"
                          : "text-[#E5DCCB] hover:bg-[#24201B] hover:text-[#F3D27A]"
                        : active
                        ? "border border-ochre/25 bg-ceramic-soft font-semibold text-ink"
                        : "text-umber hover:bg-canvas hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/portal"
                onClick={() => setMobileOpen(false)}
                className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold ${
                  isDarkHeader
                    ? "bg-[#F3D27A] text-[#181512]"
                    : "bg-ink text-surface"
                }`}
              >
                <ShieldCheck
                  className={`h-4 w-4 ${
                    isDarkHeader ? "text-[#181512]" : "text-ceramic"
                  }`}
                />
                Boarder Login &amp; Admin Portal
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 top-16 z-40 bg-ink/35 backdrop-blur-[1px] lg:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
