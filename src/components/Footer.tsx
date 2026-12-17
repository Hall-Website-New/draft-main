import Link from "next/link";
import { PhoneCall, Mail, MapPin, Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border-warm bg-ink text-canvas">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ceramic text-ink">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="font-serif text-lg font-bold text-surface">
                  JCB Hall of Residence
                </p>
                <p className="text-xs text-ceramic">
                  Acharya Jagadish Chandra Bose Hall
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-canvas/75">
              A centralized digital home preserving our heritage, celebrating
              achievements, and empowering residents & alumni across generations.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-ceramic">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-canvas/80">
              <li>
                <Link href="/events" className="hover:text-ceramic transition-colors">
                  Events & Activities
                </Link>
              </li>
              <li>
                <Link href="/magazine" className="hover:text-ceramic transition-colors">
                  Crescograph Magazine
                </Link>
              </li>
              <li>
                <Link href="/achievements" className="hover:text-ceramic transition-colors">
                  Hall Achievements
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-ceramic transition-colors">
                  Visual Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Governance & Services */}
          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-ceramic">
              Services & Council
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-canvas/80">
              <li>
                <Link href="/officials" className="hover:text-ceramic transition-colors">
                  Hall Officials & Council
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-ceramic transition-colors">
                  Room Booking & Guest Register
                </Link>
              </li>
              <li>
                <Link href="/portal" className="hover:text-ceramic transition-colors">
                  Boarder Login & Complaints
                </Link>
              </li>
              <li>
                <Link href="/services#emergency" className="hover:text-ceramic transition-colors">
                  24x7 Emergency Contacts
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-ceramic">
              Hall Office
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-canvas/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ceramic" />
                <span>
                  Acharya J.C. Bose Hall of Residence, Institute Campus
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 shrink-0 text-ceramic" />
                <span>+91 3222 281 400 (24x7 Desk)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-ceramic" />
                <span>office.jcb@institute.ac.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-canvas/15 pt-6 text-xs text-canvas/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Acharya Jagadish Chandra Bose Hall of
            Residence. All rights reserved.
          </p>
          <p>Crafted with Warm Pastel Beige & Ceramic Yellow</p>
        </div>
      </div>
    </footer>
  );
}
