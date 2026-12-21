"use client";

import { useState } from "react";
import { Mail, Phone, History, Search } from "lucide-react";
import { officialsData, formerCouncilArchive } from "@/data/hallData";
import {
  PageHeader,
  FadeIn,
  StaggerGrid,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { SectionBackdrop } from "@/components/SectionBackdrop";

export default function OfficialsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const officials = officialsData.filter((m) => m.group === "Hall Official");
  const council = officialsData.filter((m) => m.group === "Hall Council");
  const topCouncil = council.slice(0, 2);
  const otherCouncil = council.slice(2);

  const filteredArchive = formerCouncilArchive.filter((term) =>
    Object.values(term).some((val) =>
      val.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div>
      <PageHeader
        badge="Hall Governance"
        title="Hall Officials & Elected Council"
        subtitle="Meet the Wardens, Hall Supervisor, and elected student council serving Acharya Jagadish Chandra Bose Hall—plus our historical council archive."
        backdrop="aurora-waves"
      />

      {/* 1. Hall Officials / Wardens Section (Swapped with Former Council bg) */}
      <section className="relative overflow-hidden bg-canvas py-14">
        <SectionBackdrop variant="dot-lattice" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-serif text-2xl font-bold text-ink sm:text-3xl">
              Hall Officials &amp; Administration
            </h2>
            <p className="mt-1 text-sm text-umber">
              Faculty wardens overseeing hall governance, mess, maintenance, and welfare.
            </p>
          </FadeIn>

          <StaggerGrid className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {officials.map((member) => (
              <StaggerItem key={member.id}>
                <div className="flex h-full flex-col items-center rounded-2xl border border-border-warm bg-surface p-4 text-center transition-all duration-300 hover:border-sage/50 hover:bg-sage-soft/45 hover:shadow-lg">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-ochre/20">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-bold text-ink">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-sage">
                    {member.role}
                  </p>
                  <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-umber">
                    <Mail className="h-3.5 w-3.5 text-ochre-dark shrink-0" />
                    <span className="truncate">{member.email}</span>
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-umber">
                    <Phone className="h-3.5 w-3.5 text-ochre-dark shrink-0" />
                    {member.phone}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 2. Elected Hall Council Section (Distinct Topographic + Arch Grid Background) */}
      <section className="relative overflow-hidden border-y border-border-warm bg-subtle/60 bg-arch-grid py-14">
        <SectionBackdrop variant="topography" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-serif text-2xl font-bold text-ink sm:text-3xl">
              Elected Hall Council (2026–27)
            </h2>
            <p className="mt-1 text-sm text-umber">
              Student representatives leading cultural, sports, tech, mess, and
              maintenance initiatives.
            </p>
          </FadeIn>

          {/* Top 2: Hall President & Second Senate Member */}
          <StaggerGrid className="mx-auto mt-6 grid max-w-xl gap-5 sm:grid-cols-2">
            {topCouncil.map((member) => (
              <StaggerItem key={member.id}>
                <div className="flex h-full flex-col items-center rounded-2xl border border-ochre/35 bg-surface p-4 text-center transition-all duration-300 hover:border-ochre/70 hover:bg-ceramic-soft/65 hover:shadow-lg">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-ochre/25">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-bold text-ink">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-ochre-dark">
                    {member.role}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-umber">
                    <Phone className="h-3.5 w-3.5 text-ochre-dark" />
                    {member.phone}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Remaining General Secretaries (4 per row below) */}
          <StaggerGrid className="mt-6 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {otherCouncil.map((member) => (
              <StaggerItem key={member.id}>
                <div className="flex h-full flex-col items-center rounded-2xl border border-border-warm bg-surface p-4 text-center transition-all duration-300 hover:border-ochre/60 hover:bg-ceramic-soft/65 hover:shadow-lg">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-ochre/25">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-bold text-ink">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-umber">
                    {member.role}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-ochre-dark">
                    <Phone className="h-3.5 w-3.5" />
                    {member.phone}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Dedicated Archive of Former Hall Council Members (Swapped with Warden bg) */}
      <section className="relative overflow-hidden bg-ceramic-aurora py-14">
        <SectionBackdrop variant="colonnade-arches" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
          <div className="rounded-3xl border border-border-warm bg-surface p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 text-ochre-dark">
                  <History className="h-5 w-5" />
                  <span className="text-xs font-semibold uppercase tracking-widest">
                    Legacy Archive
                  </span>
                </div>
                <h2 className="mt-1 font-serif text-2xl font-bold text-ink">
                  Former Hall Council Members
                </h2>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-umber" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search year or name..."
                  className="w-full rounded-xl border border-border-warm bg-canvas py-2 pr-3 pl-9 text-sm outline-none focus:border-ochre"
                />
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead>
                  <tr className="border-b border-border-warm text-xs uppercase tracking-wider text-umber">
                    <th className="py-3 pr-4">Term</th>
                    <th className="py-3 pr-4">Hall President</th>
                    <th className="py-3 pr-4">General Sec.</th>
                    <th className="py-3 pr-4">Soc-Cult Sec.</th>
                    <th className="py-3 pr-4">Sports Sec.</th>
                    <th className="py-3 pr-4">Tech Sec.</th>
                    <th className="py-3">Maintenance Sec.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-warm/70">
                  {filteredArchive.map((row) => (
                    <tr
                      key={row.year}
                      className="transition-colors duration-200 hover:bg-ceramic-soft/50"
                    >
                      <td className="py-3.5 pr-4 font-bold text-ochre-dark">
                        {row.year}
                      </td>
                      <td className="py-3.5 pr-4 font-semibold text-ink">
                        {row.hallPresident}
                      </td>
                      <td className="py-3.5 pr-4 text-umber">
                        {row.generalSecretary}
                      </td>
                      <td className="py-3.5 pr-4 text-umber">
                        {row.socialCulturalSec}
                      </td>
                      <td className="py-3.5 pr-4 text-umber">{row.sportsSec}</td>
                      <td className="py-3.5 pr-4 text-umber">{row.techSec}</td>
                      <td className="py-3.5 text-umber">
                        {row.maintenanceSec}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
