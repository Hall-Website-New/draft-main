"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, History, Search } from "lucide-react";
import { officialsData, formerCouncilArchive } from "@/data/hallData";
import {
  PageHeader,
  FadeIn,
  StaggerGrid,
  StaggerItem,
  TiltCard3D,
} from "@/components/MotionPrimitives";
import { SectionBackdrop } from "@/components/SectionBackdrop";

export default function OfficialsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const officials = officialsData.filter((m) => m.group === "Hall Official");
  const council = officialsData.filter((m) => m.group === "Hall Council");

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
        backdrop="colonnade-arches"
      />

      <section className="relative overflow-hidden bg-ceramic-aurora py-12">
        <SectionBackdrop variant="colonnade-arches" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Hall Officials */}
        <div>
          <FadeIn>
            <h2 className="font-serif text-2xl font-bold text-ink sm:text-3xl">
              Hall Officials &amp; Administration
            </h2>
            <p className="mt-1 text-sm text-umber">
              Faculty wardens and administrative staff overseeing hall welfare.
            </p>
          </FadeIn>

          <StaggerGrid className="mt-6 grid gap-6 md:grid-cols-3">
            {officials.map((member) => (
              <StaggerItem key={member.id}>
                <TiltCard3D intensity={8}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-border-warm bg-surface p-6 transition-all duration-300 hover:border-sage/50 hover:bg-sage-soft/45 hover:shadow-lg">
                  <div>
                    <div className="flex items-center gap-4">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="h-16 w-16 rounded-2xl object-cover border border-ochre/25"
                      />
                      <div>
                        <span className="rounded-full bg-sage-soft px-2.5 py-0.5 text-[11px] font-semibold text-sage">
                          {member.role}
                        </span>
                        <h3 className="mt-1 font-serif text-lg font-bold text-ink">
                          {member.name}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-umber">{member.bio}</p>
                  </div>

                  <div className="mt-5 space-y-2 border-t border-border-warm pt-4 text-xs text-ink">
                    <p className="flex items-center gap-2">
                      <Mail className="h-3.5 w-3.5 text-ochre-dark" />
                      {member.email}
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5 text-ochre-dark" />
                      {member.phone}
                    </p>
                    {member.room && (
                      <p className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-ochre-dark" />
                        {member.room}
                      </p>
                    )}
                  </div>
                </div>
                </TiltCard3D>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* Elected Hall Council */}
        <div>
          <FadeIn>
            <h2 className="font-serif text-2xl font-bold text-ink sm:text-3xl">
              Elected Hall Council (2026–27)
            </h2>
            <p className="mt-1 text-sm text-umber">
              Student representatives leading cultural, sports, tech, and
              maintenance initiatives.
            </p>
          </FadeIn>

          <StaggerGrid className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {council.map((member) => (
              <StaggerItem key={member.id}>
                <TiltCard3D intensity={8}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-border-warm bg-surface p-6 transition-all duration-300 hover:border-ochre/60 hover:bg-ceramic-soft/65 hover:shadow-lg">
                  <div>
                    <div className="flex items-center gap-4">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="h-16 w-16 rounded-2xl object-cover border border-ochre/30"
                      />
                      <div>
                        <span className="rounded-full bg-ceramic-soft px-2.5 py-0.5 text-[11px] font-semibold text-ochre-dark">
                          {member.role}
                        </span>
                        <h3 className="mt-1 font-serif text-lg font-bold text-ink">
                          {member.name}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-umber">{member.bio}</p>
                  </div>

                  <div className="mt-5 space-y-2 border-t border-border-warm pt-4 text-xs text-ink">
                    <p className="flex items-center gap-2">
                      <Mail className="h-3.5 w-3.5 text-ochre-dark" />
                      {member.email}
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5 text-ochre-dark" />
                      {member.phone}
                    </p>
                    {member.room && (
                      <p className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-ochre-dark" />
                        Room {member.room}
                      </p>
                    )}
                  </div>
                </div>
                </TiltCard3D>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* Dedicated Archive of Former Hall Council Members */}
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
