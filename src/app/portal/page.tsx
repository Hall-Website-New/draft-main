"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Wrench,
  BedDouble,
  BellRing,
  LogOut,
  PlusCircle,
  UserCog,
  CheckCircle2,
} from "lucide-react";
import {
  initialTickets,
  notices as initialNotices,
  MaintenanceTicket,
  NoticeItem,
} from "@/data/hallData";
import { PageHeader } from "@/components/MotionPrimitives";
import { SectionBackdrop } from "@/components/SectionBackdrop";

type Role = "guest" | "resident" | "admin";

export default function PortalPage() {
  const [role, setRole] = useState<Role>("guest");
  const [emailInput, setEmailInput] = useState("");
  const [tickets, setTickets] = useState<MaintenanceTicket[]>(initialTickets);
  const [portalNotices, setPortalNotices] =
    useState<NoticeItem[]>(initialNotices);
  const [digestEnabled, setDigestEnabled] = useState(true);
  const [roomChangeSent, setRoomChangeSent] = useState(false);

  // New ticket form
  const [ticketCategory, setTicketCategory] =
    useState<MaintenanceTicket["category"]>("Electrical");
  const [ticketRoom, setTicketRoom] = useState("C-214");
  const [ticketDesc, setTicketDesc] = useState("");

  // Admin new notice form
  const [noticeTitle, setNoticeTitle] = useState("");
  const [noticeCategory, setNoticeCategory] =
    useState<NoticeItem["category"]>("Urgent");
  const [noticeSummary, setNoticeSummary] = useState("");

  const handleLogin = (e: React.FormEvent, targetRole: Role) => {
    e.preventDefault();
    setRole(targetRole);
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketDesc.trim()) return;
    const newTicket: MaintenanceTicket = {
      id: `JCB-${410 + tickets.length}`,
      category: ticketCategory,
      room: ticketRoom,
      description: ticketDesc,
      status: "Pending",
      createdAt: "Just now",
    };
    setTickets([newTicket, ...tickets]);
    setTicketDesc("");
  };

  const handleStatusChange = (
    id: string,
    nextStatus: MaintenanceTicket["status"]
  ) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: nextStatus } : t))
    );
  };

  const handlePublishNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeTitle.trim() || !noticeSummary.trim()) return;
    const newNotice: NoticeItem = {
      id: `n-${Date.now()}`,
      title: noticeTitle,
      category: noticeCategory,
      summary: noticeSummary,
      date: "Dec 13, 2026",
      pinned: true,
    };
    setPortalNotices([newNotice, ...portalNotices]);
    setNoticeTitle("");
    setNoticeSummary("");
  };

  return (
    <div>
      <PageHeader
        badge="Boarder Login Services"
        title="Resident & Council Admin Portal"
        subtitle="Institute-authenticated access for boarders to track maintenance complaints, view room allocations, manage notifications, and empower Council Admins."
        backdrop="orbital-rings"
      />

      <section className="relative overflow-hidden bg-ceramic-aurora py-12">
        <SectionBackdrop variant="dot-lattice" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {role === "guest" ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-lg rounded-3xl border border-border-warm bg-surface p-8 shadow-lg"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ceramic text-ink">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-ink">
                  Boarder Sign In
                </h2>
                <p className="text-xs text-umber">
                  Restricted to JCB Hall residents &amp; council members
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => handleLogin(e, "resident")}
              className="mt-6 space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-ink">
                  Institute Email or Roll Number
                </label>
                <input
                  required
                  type="text"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="e.g., 23EC10042 or name@iitkgp.ac.in"
                  className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-4 py-3 text-sm outline-none focus:border-ochre"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink">
                  Password / OTP
                </label>
                <input
                  required
                  type="password"
                  defaultValue="••••••••"
                  className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-4 py-3 text-sm outline-none focus:border-ochre"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-ink py-3 text-sm font-semibold text-surface transition-colors hover:bg-sage"
              >
                Sign In as Resident
              </button>
            </form>

            <div className="mt-6 border-t border-border-warm pt-5">
              <p className="text-center text-xs text-umber">
                Quick Demo Access (Frontend Preview)
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <button
                  onClick={() => setRole("resident")}
                  className="rounded-xl border border-border-warm bg-canvas px-3 py-2.5 text-xs font-semibold text-ink hover:bg-ceramic-soft"
                >
                  Demo Resident View
                </button>
                <button
                  onClick={() => setRole("admin")}
                  className="rounded-xl border border-ochre/40 bg-ceramic-soft px-3 py-2.5 text-xs font-semibold text-ochre-dark hover:bg-ceramic"
                >
                  Demo Council Admin
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="space-y-8">
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border-warm bg-surface p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage text-surface">
                  {role === "admin" ? (
                    <UserCog className="h-5 w-5" />
                  ) : (
                    <ShieldCheck className="h-5 w-5" />
                  )}
                </div>
                <div>
                  <p className="font-serif text-lg font-bold text-ink">
                    {role === "admin"
                      ? "Hall Council Admin Dashboard"
                      : `Welcome, ${emailInput || "Arjun Mukherjee (23EC10042)"}`}
                  </p>
                  <p className="text-xs text-umber">
                    {role === "admin"
                      ? "Manage notices & maintenance SLAs without developer intervention"
                      : "Room C-214 • East Wing • Meal Plan: Active"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setRole(role === "admin" ? "resident" : "admin")
                  }
                  className="rounded-xl border border-border-warm bg-canvas px-3.5 py-2 text-xs font-semibold text-ink hover:bg-ceramic-soft"
                >
                  Switch to {role === "admin" ? "Resident" : "Admin"} View
                </button>
                <button
                  onClick={() => setRole("guest")}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-3.5 py-2 text-xs font-semibold text-surface hover:bg-ochre-dark"
                >
                  <LogOut className="h-3.5 w-3.5" /> Sign Out
                </button>
              </div>
            </div>

            {role === "resident" ? (
              <div className="grid gap-8 lg:grid-cols-12">
                {/* Left: Maintenance & Complaint System */}
                <div className="space-y-6 lg:col-span-7">
                  <div className="rounded-3xl border border-border-warm bg-surface p-6">
                    <div className="flex items-center gap-2">
                      <Wrench className="h-5 w-5 text-ochre-dark" />
                      <h3 className="font-serif text-xl font-bold text-ink">
                        Raise Maintenance Request
                      </h3>
                    </div>

                    <form
                      onSubmit={handleCreateTicket}
                      className="mt-4 space-y-3"
                    >
                      <div className="grid gap-3 sm:grid-cols-2">
                        <select
                          value={ticketCategory}
                          onChange={(e) =>
                            setTicketCategory(
                              e.target.value as MaintenanceTicket["category"]
                            )
                          }
                          className="rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                        >
                          <option value="Electrical">Electrical</option>
                          <option value="Plumbing">Plumbing</option>
                          <option value="Carpentry">Carpentry</option>
                          <option value="Network">LAN / Wi-Fi</option>
                        </select>
                        <input
                          type="text"
                          value={ticketRoom}
                          onChange={(e) => setTicketRoom(e.target.value)}
                          placeholder="Room No."
                          className="rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                        />
                      </div>
                      <textarea
                        required
                        rows={2}
                        value={ticketDesc}
                        onChange={(e) => setTicketDesc(e.target.value)}
                        placeholder="Describe the issue (e.g., Tube light flickering)..."
                        className="w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-surface hover:bg-sage"
                      >
                        <PlusCircle className="h-4 w-4" /> Submit Ticket
                      </button>
                    </form>
                  </div>

                  {/* Ticket Status Tracker */}
                  <div className="rounded-3xl border border-border-warm bg-surface p-6">
                    <h3 className="font-serif text-xl font-bold text-ink">
                      Your Maintenance Tickets
                    </h3>
                    <div className="mt-4 space-y-3">
                      {tickets.map((t) => (
                        <div
                          key={t.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border-warm bg-canvas p-4 transition-colors duration-300 hover:border-ochre/55 hover:bg-ceramic-soft/60"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-ochre-dark">
                                {t.id}
                              </span>
                              <span className="text-xs font-semibold text-ink">
                                • {t.category} ({t.room})
                              </span>
                            </div>
                            <p className="mt-1 text-sm text-umber">
                              {t.description}
                            </p>
                          </div>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-bold ${
                              t.status === "Resolved"
                                ? "bg-sage-soft text-sage"
                                : t.status === "In Progress"
                                ? "bg-ceramic text-ink"
                                : "bg-surface text-ochre-dark border border-ochre/30"
                            }`}
                          >
                            {t.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Room Allocation & Notifications */}
                <div className="space-y-6 lg:col-span-5">
                  <div className="rounded-3xl border border-border-warm bg-surface p-6">
                    <div className="flex items-center gap-2">
                      <BedDouble className="h-5 w-5 text-ochre-dark" />
                      <h3 className="font-serif text-xl font-bold text-ink">
                        Room Allocation Details
                      </h3>
                    </div>
                    <dl className="mt-4 space-y-2 text-sm">
                      <div className="flex justify-between border-b border-border-warm pb-2">
                        <dt className="text-umber">Room Number</dt>
                        <dd className="font-semibold text-ink">C-214 (Single)</dd>
                      </div>
                      <div className="flex justify-between border-b border-border-warm pb-2">
                        <dt className="text-umber">Wing / Floor</dt>
                        <dd className="font-semibold text-ink">
                          C-Wing • 2nd Floor
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-umber">Allotment Session</dt>
                        <dd className="font-semibold text-ink">2026–2027</dd>
                      </div>
                    </dl>

                    {roomChangeSent ? (
                      <div className="mt-4 flex items-center gap-2 rounded-xl bg-sage-soft p-3 text-xs font-semibold text-sage">
                        <CheckCircle2 className="h-4 w-4" /> Room-change
                        request sent to Hall Supervisor.
                      </div>
                    ) : (
                      <button
                        onClick={() => setRoomChangeSent(true)}
                        className="mt-5 w-full rounded-xl border border-border-warm bg-canvas py-2.5 text-xs font-semibold text-ink hover:bg-ceramic-soft"
                      >
                        Request Room Change
                      </button>
                    )}
                  </div>

                  {/* Push / Email Digest */}
                  <div className="rounded-3xl border border-ochre/30 bg-ceramic-soft/60 p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <BellRing className="h-5 w-5 text-ochre-dark" />
                        <h3 className="font-serif text-lg font-bold text-ink">
                          Urgent Notice Alerts
                        </h3>
                      </div>
                      <button
                        onClick={() => setDigestEnabled((d) => !d)}
                        className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                          digestEnabled
                            ? "bg-sage text-surface"
                            : "bg-surface text-umber border border-border-warm"
                        }`}
                      >
                        {digestEnabled ? "Enabled" : "Muted"}
                      </button>
                    </div>
                    <p className="mt-2 text-xs text-umber">
                      Receive instant push alerts &amp; evening email digests for
                      urgent hall notices and mess updates.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              /* Admin Dashboard */
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="rounded-3xl border border-border-warm bg-surface p-6 lg:col-span-5">
                  <h3 className="font-serif text-xl font-bold text-ink">
                    Post Official Notice
                  </h3>
                  <form
                    onSubmit={handlePublishNotice}
                    className="mt-4 space-y-3"
                  >
                    <input
                      required
                      type="text"
                      value={noticeTitle}
                      onChange={(e) => setNoticeTitle(e.target.value)}
                      placeholder="Notice headline"
                      className="w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                    />
                    <select
                      value={noticeCategory}
                      onChange={(e) =>
                        setNoticeCategory(
                          e.target.value as NoticeItem["category"]
                        )
                      }
                      className="w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                    >
                      <option value="Urgent">Urgent</option>
                      <option value="General">General</option>
                      <option value="Mess">Mess</option>
                      <option value="Maintenance">Maintenance</option>
                      <option value="Events">Events</option>
                    </select>
                    <textarea
                      required
                      rows={3}
                      value={noticeSummary}
                      onChange={(e) => setNoticeSummary(e.target.value)}
                      placeholder="Notice details..."
                      className="w-full rounded-xl border border-border-warm bg-canvas px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                    />
                    <button
                      type="submit"
                      className="w-full rounded-xl bg-ink py-2.5 text-sm font-semibold text-surface hover:bg-sage"
                    >
                      Publish Notice
                    </button>
                  </form>

                  <div className="mt-6 space-y-2 border-t border-border-warm pt-4">
                    <p className="text-xs font-semibold uppercase text-umber">
                      Active Notices ({portalNotices.length})
                    </p>
                    {portalNotices.slice(0, 3).map((n) => (
                      <div
                        key={n.id}
                        className="rounded-xl bg-canvas p-3 text-xs"
                      >
                        <span className="font-bold text-ochre-dark">
                          [{n.category}]
                        </span>{" "}
                        <span className="font-semibold text-ink">{n.title}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Admin Complaint Queue */}
                <div className="rounded-3xl border border-border-warm bg-surface p-6 lg:col-span-7">
                  <h3 className="font-serif text-xl font-bold text-ink">
                    Manage Maintenance Complaints
                  </h3>
                  <p className="mt-1 text-xs text-umber">
                    Update ticket statuses directly from the Council dashboard.
                  </p>
                  <div className="mt-4 space-y-3">
                    {tickets.map((t) => (
                      <div
                        key={t.id}
                        className="flex flex-col justify-between gap-3 rounded-2xl border border-border-warm bg-canvas p-4 transition-colors duration-300 hover:border-ochre/55 hover:bg-ceramic-soft/60 sm:flex-row sm:items-center"
                      >
                        <div>
                          <p className="text-xs font-bold text-ochre-dark">
                            {t.id} • {t.category} • Room {t.room}
                          </p>
                          <p className="mt-1 text-sm text-ink">
                            {t.description}
                          </p>
                        </div>
                        <select
                          value={t.status}
                          onChange={(e) =>
                            handleStatusChange(
                              t.id,
                              e.target.value as MaintenanceTicket["status"]
                            )
                          }
                          className="rounded-xl border border-border-warm bg-surface px-3 py-1.5 text-xs font-semibold text-ink outline-none focus:border-ochre"
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Resolved">Resolved</option>
                        </select>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        </div>
      </section>
    </div>
  );
}
