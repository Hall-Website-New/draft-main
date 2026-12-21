"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarCheck,
  UserCheck,
  PlaneTakeoff,
  MessageSquareHeart,
  PhoneCall,
  CheckCircle2,
} from "lucide-react";
import { emergencyContacts } from "@/data/hallData";
import { PageHeader, FadeIn } from "@/components/MotionPrimitives";
import { SectionBackdrop } from "@/components/SectionBackdrop";

type ServiceTab = "booking" | "guest" | "leave" | "feedback";

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState<ServiceTab>("booking");
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const triggerSuccess = async (
    e: React.FormEvent<HTMLFormElement>,
    message: string
  ) => {
    e.preventDefault();
    const form = e.currentTarget;
    const payload: Record<string, string> = {};
    Array.from(form.elements).forEach((el, idx) => {
      if (
        el instanceof HTMLInputElement ||
        el instanceof HTMLSelectElement ||
        el instanceof HTMLTextAreaElement
      ) {
        if (el.type !== "submit") {
          payload[el.name || `field_${idx}`] = el.value;
        }
      }
    });

    const res = await fetch("/api/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        serviceType: activeTab,
        payload,
      }),
    });

    if (res.ok) {
      form.reset();
      setSuccessMsg(message);
      setTimeout(() => setSuccessMsg(null), 3500);
    }
  };

  return (
    <div>
      <PageHeader
        badge="Resident Services"
        title="Everyday Hall Facilities & Registers"
        subtitle="Book the Common or Interaction Room, register campus guests, log your leave/outing details, submit hall feedback, or reach 24x7 emergency contacts."
        backdrop="dot-lattice"
      />

      <section className="relative overflow-hidden bg-diagonal-weave py-12">
        <SectionBackdrop variant="topography" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Interactive Service Tabs */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap gap-2">
              {[
                { id: "booking", label: "Room Booking", icon: CalendarCheck },
                { id: "guest", label: "Guest Register", icon: UserCheck },
                { id: "leave", label: "Leave / Outing", icon: PlaneTakeoff },
                {
                  id: "feedback",
                  label: "Hall Feedback",
                  icon: MessageSquareHeart,
                },
              ].map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id as ServiceTab);
                      setSuccessMsg(null);
                    }}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-all ${
                      active
                        ? "bg-ink text-surface shadow-sm"
                        : "border border-border-warm bg-surface text-umber hover:text-ink"
                    }`}
                  >
                    <tab.icon className="h-4 w-4 text-ochre" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-6 rounded-3xl border border-border-warm bg-surface p-6 sm:p-8"
            >
              {successMsg && (
                <div className="mb-6 flex items-center gap-3 rounded-2xl bg-sage-soft p-4 text-sm font-semibold text-sage">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  {successMsg}
                </div>
              )}

              {activeTab === "booking" && (
                <form
                  onSubmit={(e) =>
                    triggerSuccess(
                      e,
                      "Room booking request submitted! Confirmation sent to your institute email."
                    )
                  }
                  className="space-y-4"
                >
                  <h2 className="font-serif text-2xl font-bold text-ink">
                    Common Room / Interaction Room Booking
                  </h2>
                  <p className="text-sm text-umber">
                    Reserve hall spaces for club meetings, workshops, or group
                    study sessions.
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Select Space
                      </label>
                      <select
                        name="Space"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      >
                        <option>Main Common Room (Capacity: 80)</option>
                        <option>Interaction Room (Capacity: 25)</option>
                        <option>Music &amp; Dramatics Room</option>
                        <option>TV &amp; Indoor Games Lounge</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Date
                      </label>
                      <input
                        required
                        name="Date"
                        type="date"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Time Slot
                      </label>
                      <select
                        name="Time Slot"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      >
                        <option>6:00 PM — 8:00 PM</option>
                        <option>8:00 PM — 10:00 PM</option>
                        <option>10:00 PM — 12:00 AM</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Boarder Roll Number
                      </label>
                      <input
                        required
                        name="Roll Number"
                        type="text"
                        placeholder="e.g., 23CS10018"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink">
                      Purpose / Event Name
                    </label>
                    <input
                      required
                      name="Purpose"
                      type="text"
                      placeholder="e.g., Illumination Design Brainstorming"
                      className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-surface hover:bg-sage transition-colors"
                  >
                    Request Slot
                  </button>
                </form>
              )}

              {activeTab === "guest" && (
                <form
                  onSubmit={(e) =>
                    triggerSuccess(
                      e,
                      "Guest entry logged! Please show your Hall ID at the security desk upon arrival."
                    )
                  }
                  className="space-y-4"
                >
                  <h2 className="font-serif text-2xl font-bold text-ink">
                    Guest / Visitor Registration
                  </h2>
                  <p className="text-sm text-umber">
                    Pre-register parents, alumni, or visiting students for smooth
                    gate clearance.
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Visitor Full Name
                      </label>
                      <input
                        required
                        name="Visitor Name"
                        type="text"
                        placeholder="Visitor name"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Relation / Purpose
                      </label>
                      <input
                        required
                        name="Relation / Purpose"
                        type="text"
                        placeholder="Parent / Alumnus / Guest"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Host Resident &amp; Room
                      </label>
                      <input
                        required
                        name="Host Resident & Room"
                        type="text"
                        placeholder="Arjun M. • C-214"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Arrival Date
                      </label>
                      <input
                        required
                        name="Arrival Date"
                        type="date"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-surface hover:bg-sage transition-colors"
                  >
                    Register Visitor
                  </button>
                </form>
              )}

              {activeTab === "leave" && (
                <form
                  onSubmit={(e) =>
                    triggerSuccess(
                      e,
                      "Leave / Outing entry recorded in the Hall Register."
                    )
                  }
                  className="space-y-4"
                >
                  <h2 className="font-serif text-2xl font-bold text-ink">
                    Leave / Outing Register
                  </h2>
                  <p className="text-sm text-umber">
                    Log overnight or out-of-station leave for safety and mess
                    rebate tracking.
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Roll Number &amp; Room
                      </label>
                      <input
                        required
                        name="Roll & Room"
                        type="text"
                        placeholder="23EC10042 • C-214"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Destination
                      </label>
                      <input
                        required
                        name="Destination"
                        type="text"
                        placeholder="City / Home"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Departure Date
                      </label>
                      <input
                        required
                        name="Departure Date"
                        type="date"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink">
                        Expected Return Date
                      </label>
                      <input
                        required
                        name="Return Date"
                        type="date"
                        className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-surface hover:bg-sage transition-colors"
                  >
                    Submit Leave Entry
                  </button>
                </form>
              )}

              {activeTab === "feedback" && (
                <form
                  onSubmit={(e) =>
                    triggerSuccess(
                      e,
                      "Thank you! Your feedback has been routed to the Hall Council."
                    )
                  }
                  className="space-y-4"
                >
                  <h2 className="font-serif text-2xl font-bold text-ink">
                    Hall Feedback &amp; Suggestions
                  </h2>
                  <p className="text-sm text-umber">
                    Share constructive ideas on mess menu, sports facilities,
                    Wi-Fi, or hall cleanliness.
                  </p>
                  <div>
                    <label className="block text-xs font-semibold text-ink">
                      Category
                    </label>
                    <select
                      name="Category"
                      className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                    >
                      <option>Mess &amp; Dining</option>
                      <option>Cleanliness &amp; Housekeeping</option>
                      <option>Sports &amp; Gym</option>
                      <option>LAN / Wi-Fi Network</option>
                      <option>General Welfare</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink">
                      Your Feedback
                    </label>
                    <textarea
                      required
                      name="Feedback"
                      rows={4}
                      placeholder="Write your suggestion..."
                      className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-surface hover:bg-sage transition-colors"
                  >
                    Send Feedback
                  </button>
                </form>
              )}
            </motion.div>
          </div>

          {/* Emergency Contacts */}
          <FadeIn className="lg:col-span-4">
            <div
              id="emergency"
              className="rounded-3xl border border-ochre/30 bg-ceramic-soft/70 p-6 sm:p-7"
            >
              <div className="flex items-center gap-2 text-ink">
                <PhoneCall className="h-5 w-5 text-ochre-dark" />
                <h2 className="font-serif text-2xl font-bold">
                  Emergency Contacts
                </h2>
              </div>
              <p className="mt-1 text-xs text-umber">
                Available 24x7 for medical, security, or urgent utility issues.
              </p>

              <div className="mt-5 space-y-3">
                {emergencyContacts.map((c) => (
                  <div
                    key={c.label}
                    className="rounded-2xl border border-border-warm bg-surface p-4 transition-colors duration-300 hover:border-ochre/55 hover:bg-ceramic-soft/65"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-sage-soft px-2.5 py-0.5 text-[10px] font-bold uppercase text-sage">
                        {c.tag}
                      </span>
                      <a
                        href={`tel:${c.number.replace(/\s+/g, "")}`}
                        className="text-sm font-bold text-ochre-dark hover:underline"
                      >
                        {c.number}
                      </a>
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-ink">
                      {c.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
        </div>
      </section>
    </div>
  );
}
