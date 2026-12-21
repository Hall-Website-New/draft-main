"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ShieldCheck,
  Wrench,
  BedDouble,
  BellRing,
  LogOut,
  PlusCircle,
  UserCog,
  CheckCircle2,
  AlertCircle,
  User,
  Mail,
  Phone,
  HeartPulse,
  Pencil,
  Save,
  Utensils,
  CalendarCheck,
  Activity,
  ArrowRight,
  X,
  Paperclip,
  FileText,
  Image as ImageIcon,
  Download,
} from "lucide-react";
import { MaintenanceTicket, NoticeItem } from "@/data/hallData";
import { PageHeader } from "@/components/MotionPrimitives";
import { SectionBackdrop } from "@/components/SectionBackdrop";

interface AuthUser {
  id: string;
  name: string;
  rollNumber: string;
  room: string;
  wing: string;
  role: "resident" | "admin";
}

const weeklyMessMenu: Record<
  string,
  { breakfast: string; lunch: string; snacks: string; dinner: string }
> = {
  Mon: {
    breakfast: "Aloo Paratha, Curd, Boiled Eggs / Banana, Tea & Coffee",
    lunch: "Rice, Dal Tadka, Aloo Gobi, Seasonal Salad, Curd",
    snacks: "Samosa, Green Chutney, Ginger Tea",
    dinner: "Chapati, Paneer Butter Masala, Jeera Rice, Gulab Jamun",
  },
  Tue: {
    breakfast: "Poha, Jalebi, Sprouts, Bread Butter, Milk / Tea",
    lunch: "Steamed Rice, Rajma Masala, Bhindi Fry, Boondi Raita",
    snacks: "Veg Sandwich, Tomato Ketchup, Coffee",
    dinner: "Chapati, Egg Curry / Malai Kofta, Dal Fry, Rice",
  },
  Wed: {
    breakfast: "Idli Sambar, Coconut Chutney, Omelette / Fruit, Tea",
    lunch: "Rice, Chana Dal, Mix Veg, Papad, Pickle",
    snacks: "Aloo Tikki Chaat, Masala Chai",
    dinner: "Chapati, Chicken Curry / Kadhai Paneer, Pulao, Rasgulla",
  },
  Thu: {
    breakfast: "Chole Bhature, Boiled Eggs / Milk, Tea & Coffee",
    lunch: "Rice, Arhar Dal, Kaddu Sabzi, Curd, Fryums",
    snacks: "Bread Pakora, Mint Chutney, Tea",
    dinner: "Chapati, Matar Paneer, Dal Makhani, Jeera Rice",
  },
  Fri: {
    breakfast: "Masala Dosa, Sambar, Chutney, Cornflakes & Milk, Tea",
    lunch: "Rice, Moong Dal, Aloo Matar, Raita, Salad",
    snacks: "Maggi / Pasta, Iced Tea or Coffee",
    dinner: "Chapati, Fish Curry / Shahi Paneer, Steamed Rice, Kheer",
  },
  Sat: {
    breakfast: "Puri Bhaji, Halwa, Boiled Eggs / Banana, Tea",
    lunch: "Khichdi, Begun Bhaja, Papad, Curd, Chokha",
    snacks: "Veg Cutlet, Chutney, Ginger Tea",
    dinner: "Chapati, Chole Masala, Veg Pulao, Ice Cream",
  },
  Sun: {
    breakfast: "Paneer / Onion Paratha, Curd, Jam Toast, Coffee",
    lunch: "Veg Biryani / Chicken Biryani, Mirchi Ka Salan, Raita",
    snacks: "Patties / Biscuits, Masala Chai",
    dinner: "Chapati, Dal Tadka, Seasonal Sabzi, Rice, Fruit Custard",
  },
};

export default function PortalPage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loadingSession, setLoadingSession] = useState(true);
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [tickets, setTickets] = useState<MaintenanceTicket[]>([]);
  const [portalNotices, setPortalNotices] = useState<NoticeItem[]>([]);
  const [digestEnabled, setDigestEnabled] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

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

  // Resident profile fields
  const [editingProfile, setEditingProfile] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);
  const [profilePhone, setProfilePhone] = useState("");
  const [profileEmergency, setProfileEmergency] = useState("");
  const [profileBloodGroup, setProfileBloodGroup] = useState("");
  const [showMessModal, setShowMessModal] = useState(false);
  const [selectedMessDay, setSelectedMessDay] = useState("Mon");
  const [activeNotice, setActiveNotice] = useState<NoticeItem | null>(null);

  useEffect(() => {
    if (!activeNotice) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveNotice(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeNotice]);

  const resetProfileState = () => {
    setEditingProfile(false);
    setProfileSaved(false);
    setProfilePhone("");
    setProfileEmergency("");
    setProfileBloodGroup("");
  };

  const loadPortalData = async () => {
    const [tRes, nRes, pRes] = await Promise.all([
      fetch("/api/tickets"),
      fetch("/api/notices"),
      fetch("/api/profile"),
    ]);
    if (tRes.ok) {
      const tJson = await tRes.json();
      setTickets(tJson.tickets || []);
    }
    if (nRes.ok) {
      const nJson = await nRes.json();
      setPortalNotices(nJson.notices || []);
    }
    if (pRes.ok) {
      const pJson = await pRes.json();
      if (pJson.profile) {
        setProfilePhone(pJson.profile.phone || "");
        setProfileEmergency(pJson.profile.emergencyContact || "");
        setProfileBloodGroup(pJson.profile.bloodGroup || "");
      }
    }
  };

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          if (data.user) {
            setUser(data.user);
            setTicketRoom(data.user.room);
            await loadPortalData();
          }
        }
      } finally {
        setLoadingSession(false);
      }
    })();
  }, []);

  const signIn = async (identifier: string, password: string) => {
    setErrorMsg(null);
    setSubmitting(true);
    resetProfileState();
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Sign in failed.");
        return;
      }
      setUser(data.user);
      setTicketRoom(data.user.room);
      setPasswordInput("");
      const params = new URLSearchParams(window.location.search);
      const redirectTo = params.get("redirect");
      if (redirectTo && redirectTo.startsWith("/")) {
        router.push(redirectTo);
        return;
      }
      await loadPortalData();
    } catch {
      setErrorMsg("Network error while signing in.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setTickets([]);
    resetProfileState();
  };

  const handleSaveProfile = async () => {
    setErrorMsg(null);
    setSavingProfile(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: profilePhone,
          emergencyContact: profileEmergency,
          bloodGroup: profileBloodGroup,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error || "Could not save profile details.");
        return;
      }
      if (data.profile) {
        setProfilePhone(data.profile.phone);
        setProfileEmergency(data.profile.emergencyContact);
        setProfileBloodGroup(data.profile.bloodGroup);
      }
      setEditingProfile(false);
      setProfileSaved(true);
      setTimeout(() => setProfileSaved(false), 2200);
    } catch {
      setErrorMsg("Network error while saving profile details.");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketDesc.trim()) return;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: ticketCategory,
          room: ticketRoom,
          description: ticketDesc,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Could not create ticket.");
        return;
      }
      setTickets((prev) => [data.ticket, ...prev]);
      setTicketDesc("");
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (
    id: string,
    nextStatus: MaintenanceTicket["status"]
  ) => {
    const res = await fetch(`/api/tickets/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setTickets((prev) =>
        prev.map((t) => (t.id === id ? { ...t, status: nextStatus } : t))
      );
    }
  };

  const handlePublishNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeTitle.trim() || !noticeSummary.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/notices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: noticeTitle,
          category: noticeCategory,
          summary: noticeSummary,
        }),
      });
      const data = await res.json();
      if (res.ok && data.notice) {
        setPortalNotices((prev) => [data.notice, ...prev]);
        setNoticeTitle("");
        setNoticeSummary("");
      } else {
        setErrorMsg(data.error || "Failed to publish notice.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {user && (
        <PageHeader
          badge={
            user.role === "admin"
              ? "Hall Council Admin"
              : "Resident Boarder"
          }
          title={
            user.role === "admin"
              ? "Welcome, Council Admin"
              : `Welcome, ${user.name}`
          }
          subtitle={
            user.role === "admin"
              ? "Manage official hall announcements, urgent notices, and resident maintenance SLAs."
              : `Room ${user.room} • ${user.wing} • Roll ${user.rollNumber}`
          }
          backdrop="orbital-rings"
          rightSlot={
            <>
              <button
                type="button"
                onClick={() => setDigestEnabled((d) => !d)}
                title="Receive instant push alerts & evening email digests for urgent hall notices"
                className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold shadow-xs transition-colors cursor-pointer ${
                  digestEnabled
                    ? "border-sage/30 bg-sage text-surface hover:bg-sage/90"
                    : "border-border-warm bg-surface text-umber hover:bg-ceramic-soft hover:text-ink"
                }`}
              >
                <BellRing className="h-3.5 w-3.5" />
                Notifications: {digestEnabled ? "Enabled" : "Muted"}
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-surface shadow-xs transition-colors hover:bg-ochre-dark cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" /> Sign Out
              </button>
            </>
          }
        />
      )}

      <section
        className={`relative overflow-hidden ${
          !user
            ? "flex min-h-[calc(100dvh-4rem)] items-center py-12 lg:py-16"
            : "bg-ceramic-aurora py-12"
        }`}
      >
        {!user ? (
          <div className="pointer-events-none absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1800&q=85"
              alt="Hall of Residence"
              className="h-full w-full scale-105 object-cover blur-[3px]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1F1B16]/80 via-[#1F1B16]/45 to-[#1F1B16]/20" />
          </div>
        ) : (
          <SectionBackdrop variant="dot-lattice" />
        )}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          {errorMsg && (
            <div
              role="alert"
              className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              <span className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {errorMsg}
              </span>
              <button
                type="button"
                onClick={() => setErrorMsg(null)}
                className="text-xs font-semibold underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {loadingSession ? (
            <div className="mx-auto max-w-lg rounded-3xl border border-border-warm bg-surface p-8 text-center text-sm text-umber shadow-xl">
              Checking session...
            </div>
          ) : !user ? (
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left: Stylish Portal Heading over Full Hall Backdrop */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-6 xl:col-span-7"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-ceramic/40 bg-ink/55 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-ceramic backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-ceramic" />
                  Boarder Login Services
                </span>
                <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-surface drop-shadow-sm sm:text-5xl lg:text-6xl">
                  Resident &amp;{" "}
                  <span className="italic text-ceramic">Council Admin</span>{" "}
                  Portal
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-canvas/90 sm:text-lg">
                  Institute-authenticated access for boarders to track
                  maintenance complaints, view room allocations, manage
                  notifications, and empower Council Admins.
                </p>
              </motion.div>

              {/* Right: Boarder Sign In Box */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-lg rounded-3xl border border-border-warm bg-surface p-6 shadow-2xl sm:p-8 lg:col-span-6 lg:ml-auto xl:col-span-5"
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
                    Restricted to Hall residents &amp; council members
                  </p>
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  signIn(emailInput, passwordInput);
                }}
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
                    placeholder="e.g., 23EC10042 or name@institute.ac.in"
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
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Enter institute password or portal passcode"
                    className="mt-1 w-full rounded-xl border border-border-warm bg-canvas px-4 py-3 text-sm outline-none focus:border-ochre"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl bg-ink py-3 text-sm font-semibold text-surface transition-colors hover:bg-sage disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? "Signing In..." : "Sign In"}
                </button>
              </form>

              <div className="mt-6 border-t border-border-warm pt-5">
                <p className="text-center text-xs text-umber">
                  Prefill Verified Portal ID (Enter passcode above to sign in)
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => {
                      setEmailInput("23EC10042");
                      setErrorMsg(null);
                    }}
                    className="rounded-xl border border-border-warm bg-canvas px-3 py-2.5 text-xs font-semibold text-ink hover:bg-ceramic-soft cursor-pointer"
                  >
                    Resident ID (23EC10042)
                  </button>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => {
                      setEmailInput("hp.jcb@institute.ac.in");
                      setErrorMsg(null);
                    }}
                    className="rounded-xl border border-ochre/40 bg-ceramic-soft px-3 py-2.5 text-xs font-semibold text-ochre-dark hover:bg-ceramic cursor-pointer"
                  >
                    Council Admin ID
                  </button>
                </div>
              </div>
              </motion.div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Boarder Profile Overview */}
              <div className="rounded-3xl border border-[#F3D27A]/35 bg-gradient-to-br from-[#3B3229] via-[#453B30] to-[#504437] p-6 text-[#FFFDF8] shadow-md sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#F3D27A]/20 pb-5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F3D27A] text-[#181512] shadow-xs">
                      {user.role === "admin" ? (
                        <UserCog className="h-6 w-6" />
                      ) : (
                        <User className="h-6 w-6" />
                      )}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-serif text-2xl font-bold text-[#FFFDF8]">
                          {user.role === "admin"
                            ? "Hall Council Profile"
                            : "Boarder Profile"}
                        </h2>
                        <span className="rounded-full border border-[#F3D27A]/30 bg-[#F3D27A]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#F3D27A]">
                          Active • 2026–27
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#E5DCCB]/85">
                        {user.name} • Roll {user.rollNumber} •{" "}
                        {user.rollNumber.toLowerCase()}@institute.ac.in
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {profileSaved && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-sage/40 bg-sage/25 px-3 py-1 text-xs font-semibold text-[#A7F3D0]">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Saved
                      </span>
                    )}
                    <button
                      type="button"
                      disabled={savingProfile}
                      onClick={() => {
                        if (editingProfile) {
                          handleSaveProfile();
                        } else {
                          setEditingProfile(true);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#F3D27A]/35 bg-surface/10 px-3.5 py-2 text-xs font-semibold text-[#F3D27A] transition-colors hover:bg-[#F3D27A] hover:text-[#1F1B16] disabled:opacity-60 cursor-pointer"
                    >
                      {editingProfile ? (
                        <>
                          <Save className="h-3.5 w-3.5" />{" "}
                          {savingProfile ? "Saving..." : "Save Details"}
                        </>
                      ) : (
                        <>
                          <Pencil className="h-3.5 w-3.5" /> Edit Profile
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Profile Details (Single 4-Column Row) */}
                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="flex items-center gap-2.5 rounded-2xl border border-[#F3D27A]/20 bg-surface/10 px-3.5 py-3 text-xs">
                    <BedDouble className="h-4 w-4 shrink-0 text-[#F3D27A]" />
                    <div className="min-w-0">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#F7F3EA]/75">
                        Allotted Room
                      </span>
                      <span className="block truncate font-semibold text-[#FFFDF8]">
                        Room {user.room} • {user.wing}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-2xl border border-[#F3D27A]/20 bg-surface/10 px-3.5 py-3 text-xs">
                    <Mail className="h-4 w-4 shrink-0 text-[#F3D27A]" />
                    <div className="min-w-0">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#F7F3EA]/75">
                        Institute Email
                      </span>
                      <span className="block truncate font-semibold text-[#FFFDF8]">
                        {user.rollNumber.toLowerCase()}@institute.ac.in
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-2xl border border-[#F3D27A]/20 bg-surface/10 px-3.5 py-3 text-xs">
                    <Phone className="h-4 w-4 shrink-0 text-[#F3D27A]" />
                    <div className="min-w-0 flex-1">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#F7F3EA]/75">
                        Boarder Contact
                      </span>
                      {editingProfile ? (
                        <input
                          type="text"
                          value={profilePhone}
                          onChange={(e) => setProfilePhone(e.target.value)}
                          className="mt-0.5 w-full rounded-md border border-[#F3D27A]/40 bg-[#2C251E] px-2 py-0.5 text-xs font-semibold text-[#FFFDF8] outline-none focus:border-[#F3D27A]"
                        />
                      ) : (
                        <span className="block truncate font-semibold text-[#FFFDF8]">
                          {profilePhone}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-2xl border border-[#F3D27A]/20 bg-surface/10 px-3.5 py-3 text-xs">
                    <HeartPulse className="h-4 w-4 shrink-0 text-[#F3D27A]" />
                    <div className="min-w-0 flex-1">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#F7F3EA]/75">
                        Emergency ({profileBloodGroup})
                      </span>
                      {editingProfile ? (
                        <div className="mt-0.5 flex gap-1.5">
                          <input
                            type="text"
                            value={profileEmergency}
                            onChange={(e) =>
                              setProfileEmergency(e.target.value)
                            }
                            className="w-full rounded-md border border-[#F3D27A]/40 bg-[#2C251E] px-2 py-0.5 text-xs font-semibold text-[#FFFDF8] outline-none focus:border-[#F3D27A]"
                          />
                          <input
                            type="text"
                            value={profileBloodGroup}
                            onChange={(e) =>
                              setProfileBloodGroup(e.target.value)
                            }
                            aria-label="Blood Group"
                            className="w-12 rounded-md border border-[#F3D27A]/40 bg-[#2C251E] px-1.5 py-0.5 text-center text-xs font-semibold text-[#FFFDF8] outline-none focus:border-[#F3D27A]"
                          />
                        </div>
                      ) : (
                        <span className="block truncate font-semibold text-[#FFFDF8]">
                          {profileEmergency}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {user.role === "resident" ? (
                <>
                  {/* 3 Quick Action Options Side by Side */}
                  <div className="grid gap-4 sm:grid-cols-3">
                    <button
                      type="button"
                      onClick={() => setShowMessModal(true)}
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-ochre/30 bg-surface p-5 text-left shadow-xs transition-all hover:border-ochre/65 hover:bg-ceramic-soft/45 cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ceramic-soft text-ochre-dark transition-colors group-hover:bg-ceramic group-hover:text-ink">
                          <Utensils className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-serif text-lg font-bold text-ink">
                            Mess Menu
                          </p>
                          <p className="text-xs text-umber">
                            Daily breakfast, lunch, snacks &amp; dinner
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-ochre-dark transition-transform group-hover:translate-x-1 group-hover:text-ink" />
                    </button>

                    <Link
                      href="/events"
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-sage/25 bg-surface p-5 text-left shadow-xs transition-all hover:border-sage/55 hover:bg-sage-soft/45 cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-sage transition-colors group-hover:bg-sage group-hover:text-surface">
                          <CalendarCheck className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-serif text-lg font-bold text-ink">
                            Register for Event
                          </p>
                          <p className="text-xs text-umber">
                            Browse hall events &amp; register online
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-sage transition-transform group-hover:translate-x-1" />
                    </Link>

                    <Link
                      href="/portal/activity"
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-border-warm bg-surface p-5 text-left shadow-xs transition-all hover:border-ink/35 hover:bg-canvas cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-ceramic transition-colors group-hover:bg-ochre-dark group-hover:text-surface">
                          <Activity className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-serif text-lg font-bold text-ink">
                            My Activity
                          </p>
                          <p className="text-xs text-umber">
                            Events, magazine works &amp; hall log
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-umber transition-transform group-hover:translate-x-1 group-hover:text-ink" />
                    </Link>
                  </div>

                  <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
                  {/* Left: Announcements & Notices (wider column) */}
                  <div className="lg:col-span-7">
                    <div className="flex h-full flex-col rounded-3xl border border-ochre/25 bg-[#FBF8F1] p-6 shadow-xs">
                      <div className="flex items-center gap-2">
                        <BellRing className="h-5 w-5 text-ochre-dark" />
                        <h3 className="font-serif text-xl font-bold text-ink">
                          Hall Announcements &amp; Notices
                        </h3>
                      </div>
                      <div className="mt-4 h-[460px] space-y-2.5 overflow-y-auto px-1.5 sm:px-3 lg:h-[520px]">
                        {portalNotices.map((notice) => {
                          const isNewNotice =
                            notice.isNew ||
                            !["n1", "n2", "n3", "n4", "n5"].includes(notice.id);
                          return (
                            <button
                              key={notice.id}
                              type="button"
                              onClick={() => setActiveNotice(notice)}
                              className={`group mx-auto block w-[95%] rounded-2xl border p-3.5 text-left transition-all duration-300 hover:border-ochre/65 hover:bg-ceramic-soft/60 cursor-pointer ${
                                isNewNotice
                                  ? "border-ochre/45 bg-surface shadow-xs"
                                  : "border-border-warm bg-canvas"
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {isNewNotice && (
                                    <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#D97706] to-[#B45309] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-xs">
                                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FDE68A]" />
                                      New
                                    </span>
                                  )}
                                  <span
                                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                                      notice.category === "Urgent"
                                        ? "bg-ochre text-surface"
                                        : "bg-ceramic-soft text-ochre-dark"
                                    }`}
                                  >
                                    {notice.category}
                                  </span>
                                </div>
                                <span className="text-[11px] text-umber">
                                  {notice.date}
                                </span>
                              </div>
                              <p className="mt-1.5 text-sm font-bold text-ink transition-colors group-hover:text-ochre-dark">
                                {notice.title}
                              </p>
                              <p className="mt-1 text-xs text-umber line-clamp-2">
                                {notice.summary}
                              </p>
                              <div className="mt-2 flex items-center justify-between gap-2 pt-1 text-[11px]">
                                {notice.attachments &&
                                notice.attachments.length > 0 ? (
                                  <span className="inline-flex items-center gap-1 font-semibold text-ochre-dark">
                                    <Paperclip className="h-3 w-3" />
                                    {notice.attachments.length}{" "}
                                    {notice.attachments.length === 1
                                      ? "Attachment"
                                      : "Attachments"}
                                  </span>
                                ) : (
                                  <span className="text-umber/70">
                                    Official Notice
                                  </span>
                                )}
                                <span className="font-semibold text-umber group-hover:text-ink">
                                  Open notice →
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Right: Raised Tickets first (fixed scrollable box), then Raise Maintenance Request */}
                  <div className="space-y-4 lg:col-span-5">
                    <div className="rounded-3xl border border-sage/25 bg-[#F6FAF7] p-6 shadow-xs">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-serif text-xl font-bold text-ink">
                          Your Maintenance Tickets
                        </h3>
                        <span className="rounded-full border border-sage/25 bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-sage">
                          {tickets.length} Total
                        </span>
                      </div>
                      <div className="mt-4 h-[250px] space-y-3 overflow-y-auto pr-1">
                        {tickets.map((t) => (
                          <div
                            key={t.id}
                            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border-warm bg-surface p-4 transition-colors duration-300 hover:border-sage/45 hover:bg-sage-soft/30"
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

                    <div className="rounded-3xl border border-ochre/30 bg-[#F8F3E8] p-6 shadow-xs">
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
                            className="rounded-xl border border-border-warm bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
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
                            className="rounded-xl border border-border-warm bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                          />
                        </div>
                        <textarea
                          required
                          rows={2}
                          value={ticketDesc}
                          onChange={(e) => setTicketDesc(e.target.value)}
                          placeholder="Describe the issue (e.g., Tube light flickering)..."
                          className="w-full rounded-xl border border-border-warm bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-ochre"
                        />
                        <button
                          type="submit"
                          disabled={submitting}
                          className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-surface hover:bg-sage disabled:opacity-60 cursor-pointer"
                        >
                          <PlusCircle className="h-4 w-4" />{" "}
                          {submitting ? "Submitting..." : "Submit Ticket"}
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
                </>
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
                        disabled={submitting}
                        className="w-full rounded-xl bg-ink py-2.5 text-sm font-semibold text-surface hover:bg-sage disabled:opacity-60 cursor-pointer"
                      >
                        {submitting ? "Publishing..." : "Publish Notice"}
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
                          <span className="font-semibold text-ink">
                            {n.title}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-3xl border border-border-warm bg-surface p-6 lg:col-span-7">
                    <h3 className="font-serif text-xl font-bold text-ink">
                      Manage Maintenance Complaints
                    </h3>
                    <p className="mt-1 text-xs text-umber">
                      Update ticket statuses directly from the Council
                      dashboard.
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

      {/* Mess Menu Modal */}
      <AnimatePresence>
        {showMessModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowMessModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border-warm bg-surface p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ceramic text-ink">
                    <Utensils className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-ink">
                      Hall Mess Menu
                    </h3>
                    <p className="text-xs text-umber">
                      Weekly dining timetable for JCB Hall Boarders
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowMessModal(false)}
                  aria-label="Close Mess Menu"
                  className="rounded-lg p-1.5 text-umber hover:bg-canvas cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {Object.keys(weeklyMessMenu).map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelectedMessDay(day)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      selectedMessDay === day
                        ? "bg-ink text-surface"
                        : "border border-border-warm bg-canvas text-umber hover:text-ink"
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-border-warm bg-canvas p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ochre-dark">
                    Breakfast • 7:30 – 9:30 AM
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink">
                    {weeklyMessMenu[selectedMessDay].breakfast}
                  </p>
                </div>
                <div className="rounded-2xl border border-border-warm bg-canvas p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ochre-dark">
                    Lunch • 12:15 – 2:15 PM
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink">
                    {weeklyMessMenu[selectedMessDay].lunch}
                  </p>
                </div>
                <div className="rounded-2xl border border-border-warm bg-canvas p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ochre-dark">
                    Evening Snacks • 5:00 – 6:15 PM
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink">
                    {weeklyMessMenu[selectedMessDay].snacks}
                  </p>
                </div>
                <div className="rounded-2xl border border-border-warm bg-canvas p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ochre-dark">
                    Dinner • 8:00 – 10:00 PM
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink">
                    {weeklyMessMenu[selectedMessDay].dinner}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Announcement Detail Modal (No transition arrows, includes Attachments space) */}
      <AnimatePresence>
        {activeNotice && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveNotice(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border-warm bg-surface p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${
                      activeNotice.category === "Urgent"
                        ? "bg-ochre text-surface"
                        : "bg-ceramic-soft text-ochre-dark"
                    }`}
                  >
                    {activeNotice.category}
                  </span>
                  <span className="text-xs font-medium text-umber">
                    {activeNotice.date}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveNotice(null)}
                  aria-label="Close announcement"
                  className="rounded-full bg-canvas p-2 text-umber transition-colors hover:bg-ceramic-soft hover:text-ink cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h3 className="mt-4 font-serif text-2xl font-bold leading-snug text-ink sm:text-3xl">
                {activeNotice.title}
              </h3>

              <div className="mt-4 rounded-2xl border border-border-warm bg-canvas/70 p-4 sm:p-5">
                <p className="whitespace-pre-line text-sm leading-relaxed text-ink/90 sm:text-base">
                  {activeNotice.summary}
                </p>
              </div>

              {/* Attachments Section */}
              <div className="mt-6 border-t border-border-warm pt-5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-umber">
                    <Paperclip className="h-3.5 w-3.5 text-ochre-dark" />
                    Attachments
                  </h4>
                  <span className="text-[11px] text-umber">
                    {activeNotice.attachments?.length || 0} file(s)
                  </span>
                </div>

                {activeNotice.attachments &&
                activeNotice.attachments.length > 0 ? (
                  <div className="mt-3 space-y-2.5">
                    {activeNotice.attachments.map((att, idx) => (
                      <div
                        key={`${att.name}-${idx}`}
                        className="overflow-hidden rounded-2xl border border-border-warm bg-canvas"
                      >
                        {att.type === "Image" && att.url && (
                          <img
                            src={att.url}
                            alt={att.name}
                            className="max-h-56 w-full object-cover border-b border-border-warm"
                          />
                        )}
                        <div className="flex items-center justify-between gap-3 px-4 py-3">
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ceramic-soft text-ochre-dark">
                              {att.type === "Image" ? (
                                <ImageIcon className="h-4 w-4" />
                              ) : (
                                <FileText className="h-4 w-4" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-xs font-bold text-ink">
                                {att.name}
                              </p>
                              <p className="text-[11px] text-umber">
                                {att.type} • {att.size}
                              </p>
                            </div>
                          </div>
                          {att.url ? (
                            <a
                              href={att.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-ink px-3 py-1.5 text-xs font-semibold text-surface transition-colors hover:bg-sage"
                            >
                              <Download className="h-3.5 w-3.5" /> View
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                const blob = new Blob(
                                  [
                                    `${activeNotice.title}\n${activeNotice.date}\n\n${activeNotice.summary}\n\nAttachment: ${att.name}`,
                                  ],
                                  { type: "text/plain;charset=utf-8" }
                                );
                                const href = URL.createObjectURL(blob);
                                const a = document.createElement("a");
                                a.href = href;
                                a.download = att.name;
                                a.click();
                                URL.revokeObjectURL(href);
                              }}
                              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-ink px-3 py-1.5 text-xs font-semibold text-surface transition-colors hover:bg-sage cursor-pointer"
                            >
                              <Download className="h-3.5 w-3.5" /> Download
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-3 rounded-2xl border border-dashed border-border-warm bg-canvas/55 px-4 py-4 text-center text-xs text-umber">
                    No attachments provided with this notice.
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
