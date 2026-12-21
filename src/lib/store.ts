import fs from "fs/promises";
import os from "os";
import path from "path";
import {
  notices as seedNotices,
  initialTickets as seedTickets,
  NoticeItem,
  MaintenanceTicket,
} from "@/data/hallData";

export interface EventRegistrationRecord {
  id: string;
  eventId: string;
  eventTitle: string;
  fullName: string;
  rollNumber: string;
  roomNumber: string;
  roleTeam?: string;
  createdAt: string;
}

export interface MagazineSubmissionRecord {
  id: string;
  authorName: string;
  batch: string;
  email?: string;
  phone?: string;
  category: "Article" | "Poem" | "Story" | "Artwork" | "Photograph";
  title: string;
  content: string;
  mediaFileName?: string;
  status: string;
  createdAt: string;
}

export interface ServiceRecord {
  id: string;
  serviceType: "booking" | "guest" | "leave" | "feedback";
  payload: Record<string, string>;
  submittedBy?: string;
  createdAt: string;
}

export interface RoomChangeRecord {
  id: string;
  rollNumber: string;
  currentRoom: string;
  reason?: string;
  status: string;
  createdAt: string;
}

interface HallDatabase {
  notices: NoticeItem[];
  tickets: (MaintenanceTicket & { residentRoll?: string })[];
  eventRegistrations: EventRegistrationRecord[];
  magazineSubmissions: MagazineSubmissionRecord[];
  serviceRecords: ServiceRecord[];
  roomChangeRequests: RoomChangeRecord[];
}

const DB_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "hall-portal-data")
  : path.join(process.cwd(), ".data");
const DB_FILE = path.join(DB_DIR, "hall-db.json");

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

async function supabaseFetch(
  table: string,
  options: RequestInit = {}
): Promise<Response> {
  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  return fetch(`${baseUrl}/rest/v1/${table}`, {
    ...options,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
      ...(options.headers || {}),
    },
    cache: "no-store",
  });
}

async function readLocalDb(): Promise<HallDatabase> {
  try {
    const raw = await fs.readFile(DB_FILE, "utf8");
    return JSON.parse(raw) as HallDatabase;
  } catch {
    const initial: HallDatabase = {
      notices: seedNotices,
      tickets: seedTickets.map((t) => ({ ...t, residentRoll: "23EC10042" })),
      eventRegistrations: [],
      magazineSubmissions: [],
      serviceRecords: [],
      roomChangeRequests: [],
    };
    await writeLocalDb(initial);
    return initial;
  }
}

async function writeLocalDb(db: HallDatabase): Promise<void> {
  await fs.mkdir(DB_DIR, { recursive: true });
  await fs.writeFile(DB_FILE, JSON.stringify(db, null, 2), "utf8");
}

// --- Notices ---
export async function listNotices(): Promise<NoticeItem[]> {
  if (isSupabaseConfigured()) {
    const res = await supabaseFetch("notices?select=*&order=created_at.desc");
    if (res.ok) {
      const rows = (await res.json()) as Array<{
        id: string;
        title: string;
        category: NoticeItem["category"];
        summary: string;
        pinned: boolean;
        created_at: string;
      }>;
      if (rows.length > 0) {
        return rows.map((r) => ({
          id: r.id,
          title: r.title,
          category: r.category,
          summary: r.summary,
          pinned: r.pinned,
          date: new Date(r.created_at).toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          }),
        }));
      }
    }
  }
  const db = await readLocalDb();
  return db.notices;
}

export async function createNotice(
  input: Omit<NoticeItem, "id" | "date"> & { createdBy?: string }
): Promise<NoticeItem> {
  const newNotice: NoticeItem = {
    id: `n-${Date.now()}`,
    title: input.title,
    category: input.category,
    summary: input.summary,
    pinned: input.pinned ?? true,
    date: new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    }),
  };

  if (isSupabaseConfigured()) {
    const res = await supabaseFetch("notices", {
      method: "POST",
      body: JSON.stringify({
        title: input.title,
        category: input.category,
        summary: input.summary,
        pinned: input.pinned ?? true,
        created_by: input.createdBy ?? "council",
      }),
    });
    if (res.ok) {
      const [row] = await res.json();
      return { ...newNotice, id: row.id };
    }
  }

  const db = await readLocalDb();
  db.notices = [newNotice, ...db.notices];
  await writeLocalDb(db);
  return newNotice;
}

// --- Maintenance Tickets ---
export async function listTickets(): Promise<MaintenanceTicket[]> {
  if (isSupabaseConfigured()) {
    const res = await supabaseFetch(
      "maintenance_tickets?select=*&order=created_at.desc"
    );
    if (res.ok) {
      const rows = (await res.json()) as Array<{
        id: string;
        category: MaintenanceTicket["category"];
        room: string;
        description: string;
        status: MaintenanceTicket["status"];
        created_at: string;
      }>;
      return rows.map((r) => ({
        id: r.id,
        category: r.category,
        room: r.room,
        description: r.description,
        status: r.status,
        createdAt: new Date(r.created_at).toLocaleDateString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }),
      }));
    }
  }
  const db = await readLocalDb();
  return db.tickets;
}

export async function createTicket(input: {
  category: MaintenanceTicket["category"];
  room: string;
  description: string;
  residentRoll: string;
}): Promise<MaintenanceTicket> {
  const db = await readLocalDb();
  const id = `JCB-${410 + db.tickets.length}`;
  const ticket: MaintenanceTicket & { residentRoll?: string } = {
    id,
    category: input.category,
    room: input.room,
    description: input.description,
    status: "Pending",
    residentRoll: input.residentRoll,
    createdAt: new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    }),
  };

  if (isSupabaseConfigured()) {
    const res = await supabaseFetch("maintenance_tickets", {
      method: "POST",
      body: JSON.stringify({
        id,
        category: input.category,
        room: input.room,
        description: input.description,
        status: "Pending",
        resident_roll: input.residentRoll,
      }),
    });
    if (res.ok) return ticket;
  }

  db.tickets = [ticket, ...db.tickets];
  await writeLocalDb(db);
  return ticket;
}

export async function updateTicketStatus(
  id: string,
  status: MaintenanceTicket["status"]
): Promise<MaintenanceTicket | null> {
  if (isSupabaseConfigured()) {
    const res = await supabaseFetch(
      `maintenance_tickets?id=eq.${encodeURIComponent(id)}`,
      {
        method: "PATCH",
        body: JSON.stringify({ status }),
      }
    );
    if (res.ok) {
      const [row] = await res.json();
      if (!row) return null;
      return {
        id: row.id,
        category: row.category,
        room: row.room,
        description: row.description,
        status: row.status,
        createdAt: row.created_at,
      };
    }
  }

  const db = await readLocalDb();
  const idx = db.tickets.findIndex((t) => t.id === id);
  if (idx === -1) return null;
  db.tickets[idx] = { ...db.tickets[idx], status };
  await writeLocalDb(db);
  return db.tickets[idx];
}

// --- Event Registrations ---
export async function createEventRegistration(
  input: Omit<EventRegistrationRecord, "id" | "createdAt">
): Promise<EventRegistrationRecord> {
  const record: EventRegistrationRecord = {
    ...input,
    id: `evreg-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured()) {
    const res = await supabaseFetch("event_registrations", {
      method: "POST",
      body: JSON.stringify({
        event_id: input.eventId,
        event_title: input.eventTitle,
        full_name: input.fullName,
        roll_number: input.rollNumber,
        room_number: input.roomNumber,
        role_team: input.roleTeam ?? "",
      }),
    });
    if (res.ok) {
      const [row] = await res.json();
      return { ...record, id: row.id };
    }
  }

  const db = await readLocalDb();
  db.eventRegistrations = [record, ...db.eventRegistrations];
  await writeLocalDb(db);
  return record;
}

// --- Magazine Submissions ---
export async function createMagazineSubmission(
  input: Omit<MagazineSubmissionRecord, "id" | "status" | "createdAt">
): Promise<MagazineSubmissionRecord> {
  const record: MagazineSubmissionRecord = {
    ...input,
    id: `mag-${Date.now()}`,
    status: "Submitted",
    createdAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured()) {
    const res = await supabaseFetch("magazine_submissions", {
      method: "POST",
      body: JSON.stringify({
        author_name: input.authorName,
        batch: input.batch,
        email: input.email ?? "",
        phone: input.phone ?? "",
        category: input.category,
        title: input.title,
        content: input.content,
        media_file_name: input.mediaFileName ?? "",
      }),
    });
    if (res.ok) {
      const [row] = await res.json();
      return { ...record, id: row.id };
    }
  }

  const db = await readLocalDb();
  db.magazineSubmissions = [record, ...db.magazineSubmissions];
  await writeLocalDb(db);
  return record;
}

// --- Resident Services (Booking, Guest, Leave, Feedback) ---
export async function createServiceRecord(
  input: Omit<ServiceRecord, "id" | "createdAt">
): Promise<ServiceRecord> {
  const record: ServiceRecord = {
    ...input,
    id: `srv-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured()) {
    const res = await supabaseFetch("service_records", {
      method: "POST",
      body: JSON.stringify({
        service_type: input.serviceType,
        payload: input.payload,
        submitted_by: input.submittedBy ?? "resident",
      }),
    });
    if (res.ok) {
      const [row] = await res.json();
      return { ...record, id: row.id };
    }
  }

  const db = await readLocalDb();
  db.serviceRecords = [record, ...db.serviceRecords];
  await writeLocalDb(db);
  return record;
}

// --- Room Change Requests ---
export async function createRoomChangeRequest(input: {
  rollNumber: string;
  currentRoom: string;
  reason?: string;
}): Promise<RoomChangeRecord> {
  const record: RoomChangeRecord = {
    id: `rcr-${Date.now()}`,
    rollNumber: input.rollNumber,
    currentRoom: input.currentRoom,
    reason: input.reason ?? "Standard reallocation request",
    status: "Requested",
    createdAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured()) {
    const res = await supabaseFetch("room_change_requests", {
      method: "POST",
      body: JSON.stringify({
        roll_number: input.rollNumber,
        current_room: input.currentRoom,
        reason: record.reason,
      }),
    });
    if (res.ok) {
      const [row] = await res.json();
      return { ...record, id: row.id };
    }
  }

  const db = await readLocalDb();
  db.roomChangeRequests = [record, ...db.roomChangeRequests];
  await writeLocalDb(db);
  return record;
}

// --- Resident Activity Aggregation ---
export interface ResidentActivityPayload {
  registrations: EventRegistrationRecord[];
  magazineSubmissions: MagazineSubmissionRecord[];
  tickets: MaintenanceTicket[];
  serviceRecords: ServiceRecord[];
}

export async function listResidentActivity(
  rollNumber: string
): Promise<ResidentActivityPayload> {
  const normalizedRoll = rollNumber.trim().toUpperCase();

  if (isSupabaseConfigured()) {
    const [regRes, magRes, tRes, srvRes] = await Promise.all([
      supabaseFetch(
        `event_registrations?roll_number=eq.${encodeURIComponent(normalizedRoll)}&order=created_at.desc`
      ),
      supabaseFetch("magazine_submissions?select=*&order=created_at.desc"),
      supabaseFetch(
        `maintenance_tickets?resident_roll=eq.${encodeURIComponent(normalizedRoll)}&order=created_at.desc`
      ),
      supabaseFetch(
        `service_records?submitted_by=eq.${encodeURIComponent(normalizedRoll)}&order=created_at.desc`
      ),
    ]);

    if (regRes.ok && magRes.ok && tRes.ok && srvRes.ok) {
      const [regRows, magRows, tRows, srvRows] = await Promise.all([
        regRes.json(),
        magRes.json(),
        tRes.json(),
        srvRes.json(),
      ]);
      return {
        registrations: (regRows || []).map((r: Record<string, string>) => ({
          id: r.id,
          eventId: r.event_id,
          eventTitle: r.event_title,
          fullName: r.full_name,
          rollNumber: r.roll_number,
          roomNumber: r.room_number,
          roleTeam: r.role_team,
          createdAt: r.created_at,
        })),
        magazineSubmissions: (magRows || []).map((r: Record<string, string>) => ({
          id: r.id,
          authorName: r.author_name,
          batch: r.batch,
          email: r.email,
          phone: r.phone,
          category: (r.category || "Article") as MagazineSubmissionRecord["category"],
          title: r.title,
          content: r.content,
          mediaFileName: r.media_file_name,
          status: r.status || "Submitted",
          createdAt: r.created_at,
        })),
        tickets: (tRows || []).map((r: Record<string, string>) => ({
          id: r.id,
          category: r.category as MaintenanceTicket["category"],
          room: r.room,
          description: r.description,
          status: r.status as MaintenanceTicket["status"],
          createdAt: r.created_at,
        })),
        serviceRecords: (srvRows || []).map((r: Record<string, unknown>) => ({
          id: String(r.id),
          serviceType: r.service_type as ServiceRecord["serviceType"],
          payload: (r.payload as Record<string, string>) || {},
          submittedBy: String(r.submitted_by || ""),
          createdAt: String(r.created_at),
        })),
      };
    }
  }

  const db = await readLocalDb();

  const registrations = db.eventRegistrations.filter(
    (r) => r.rollNumber.toUpperCase() === normalizedRoll
  );
  const tickets = db.tickets.filter(
    (t) => !t.residentRoll || t.residentRoll.toUpperCase() === normalizedRoll
  );
  const serviceRecords = db.serviceRecords.filter(
    (s) => (s.submittedBy || "").toUpperCase() === normalizedRoll
  );

  return {
    registrations,
    magazineSubmissions: db.magazineSubmissions,
    tickets,
    serviceRecords,
  };
}
