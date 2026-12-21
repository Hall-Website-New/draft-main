import crypto from "crypto";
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
  ownerRoll: string;
  authorName: string;
  batch: string;
  email?: string;
  phone?: string;
  category: "Article" | "Poem" | "Story" | "Artwork" | "Photograph";
  title: string;
  content: string;
  mediaFileName?: string;
  mediaStorageRef?: string;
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

export interface ResidentProfileRecord {
  rollNumber: string;
  phone: string;
  emergencyContact: string;
  bloodGroup: string;
  updatedAt: string;
}

interface HallDatabase {
  notices: NoticeItem[];
  tickets: (MaintenanceTicket & { residentRoll?: string })[];
  eventRegistrations: EventRegistrationRecord[];
  magazineSubmissions: MagazineSubmissionRecord[];
  serviceRecords: ServiceRecord[];
  roomChangeRequests: RoomChangeRecord[];
  residentProfiles: ResidentProfileRecord[];
}

const DB_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "hall-portal-data")
  : path.join(process.cwd(), ".data");
const DB_FILE = path.join(DB_DIR, "hall-db.json");
const LOCK_FILE = `${DB_FILE}.lock`;
const UPLOADS_DIR = path.join(DB_DIR, "uploads");

let inProcessQueue: Promise<unknown> = Promise.resolve();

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

async function assertSupabaseOk(res: Response, operation: string) {
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(
      `Supabase storage error during ${operation} (${res.status}): ${detail || res.statusText}`
    );
  }
}

function createInitialDb(): HallDatabase {
  return {
    notices: seedNotices,
    tickets: seedTickets.map((t) => ({ ...t, residentRoll: "23EC10042" })),
    eventRegistrations: [],
    magazineSubmissions: [],
    serviceRecords: [],
    roomChangeRequests: [],
    residentProfiles: [],
  };
}

async function writeLocalDbAtomic(db: HallDatabase): Promise<void> {
  await fs.mkdir(DB_DIR, { recursive: true });
  const tmpFile = `${DB_FILE}.${process.pid}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(db, null, 2), "utf8");
  await fs.rename(tmpFile, DB_FILE);
}

async function readLocalDb(): Promise<HallDatabase> {
  try {
    const raw = await fs.readFile(DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<HallDatabase>;
    return {
      notices: parsed.notices ?? seedNotices,
      tickets: parsed.tickets ?? [],
      eventRegistrations: parsed.eventRegistrations ?? [],
      magazineSubmissions: parsed.magazineSubmissions ?? [],
      serviceRecords: parsed.serviceRecords ?? [],
      roomChangeRequests: parsed.roomChangeRequests ?? [],
      residentProfiles: parsed.residentProfiles ?? [],
    };
  } catch (err) {
    if ((err as NodeJS.ErrnoException)?.code === "ENOENT") {
      const initial = createInitialDb();
      await writeLocalDbAtomic(initial);
      return initial;
    }
    throw err;
  }
}

async function acquireFileLock(): Promise<void> {
  await fs.mkdir(DB_DIR, { recursive: true });
  const maxAttempts = 50;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      const handle = await fs.open(LOCK_FILE, "wx");
      await handle.writeFile(String(process.pid), "utf8");
      await handle.close();
      return;
    } catch (err) {
      if ((err as NodeJS.ErrnoException)?.code !== "EEXIST") throw err;
      try {
        const stat = await fs.stat(LOCK_FILE);
        if (Date.now() - stat.mtimeMs > 10_000) {
          await fs.unlink(LOCK_FILE).catch(() => {});
          continue;
        }
      } catch {
        continue;
      }
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
  }
  throw new Error("Timed out acquiring local database lock.");
}

async function releaseFileLock(): Promise<void> {
  await fs.unlink(LOCK_FILE).catch(() => {});
}

function withLocalDbLock<T>(operation: () => Promise<T>): Promise<T> {
  const next = inProcessQueue.then(async () => {
    await acquireFileLock();
    try {
      return await operation();
    } finally {
      await releaseFileLock();
    }
  });
  inProcessQueue = next.catch(() => {});
  return next;
}

export async function saveMagazineArtwork(
  originalFileName: string,
  buffer: Buffer
): Promise<string> {
  const ext = path.extname(originalFileName).replace(/[^a-zA-Z0-9.]/g, "") || ".bin";
  const safeName = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}${ext}`;

  if (isSupabaseConfigured()) {
    const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
    const res = await fetch(
      `${baseUrl}/storage/v1/object/magazine-submissions/${encodeURIComponent(safeName)}`,
      {
        method: "POST",
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/octet-stream",
        },
        body: new Uint8Array(buffer),
      }
    );
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      throw new Error(
        `Supabase artwork upload failed (${res.status}): ${detail || res.statusText}`
      );
    }
    return `supabase://magazine-submissions/${safeName}`;
  }

  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  const dest = path.join(UPLOADS_DIR, safeName);
  await fs.writeFile(dest, buffer);
  return `local://uploads/${safeName}`;
}

// --- Notices ---
export async function listNotices(): Promise<NoticeItem[]> {
  if (isSupabaseConfigured()) {
    const res = await supabaseFetch("notices?select=*&order=created_at.desc");
    await assertSupabaseOk(res, "listNotices");
    const rows = (await res.json()) as Array<{
      id: string;
      title: string;
      category: NoticeItem["category"];
      summary: string;
      pinned: boolean;
      created_at: string;
    }>;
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

  const db = await readLocalDb();
  return db.notices;
}

export async function createNotice(
  input: Omit<NoticeItem, "id" | "date"> & { createdBy?: string }
): Promise<NoticeItem> {
  const newNotice: NoticeItem = {
    id: `n-${crypto.randomUUID()}`,
    title: input.title,
    category: input.category,
    summary: input.summary,
    pinned: input.pinned ?? true,
    isNew: true,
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
    await assertSupabaseOk(res, "createNotice");
    const [row] = await res.json();
    return { ...newNotice, id: row.id };
  }

  return withLocalDbLock(async () => {
    const db = await readLocalDb();
    db.notices = [newNotice, ...db.notices];
    await writeLocalDbAtomic(db);
    return newNotice;
  });
}

// --- Maintenance Tickets ---
export async function listTickets(): Promise<MaintenanceTicket[]> {
  if (isSupabaseConfigured()) {
    const res = await supabaseFetch(
      "maintenance_tickets?select=*&order=created_at.desc"
    );
    await assertSupabaseOk(res, "listTickets");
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

  const db = await readLocalDb();
  return db.tickets;
}

export async function createTicket(input: {
  category: MaintenanceTicket["category"];
  room: string;
  description: string;
  residentRoll: string;
}): Promise<MaintenanceTicket> {
  const id = `JCB-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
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
    await assertSupabaseOk(res, "createTicket");
    return ticket;
  }

  return withLocalDbLock(async () => {
    const db = await readLocalDb();
    db.tickets = [ticket, ...db.tickets];
    await writeLocalDbAtomic(db);
    return ticket;
  });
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
    await assertSupabaseOk(res, "updateTicketStatus");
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

  return withLocalDbLock(async () => {
    const db = await readLocalDb();
    const idx = db.tickets.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    db.tickets[idx] = { ...db.tickets[idx], status };
    await writeLocalDbAtomic(db);
    return db.tickets[idx];
  });
}

// --- Event Registrations ---
export async function createEventRegistration(
  input: Omit<EventRegistrationRecord, "id" | "createdAt">
): Promise<EventRegistrationRecord> {
  const record: EventRegistrationRecord = {
    ...input,
    id: `evreg-${crypto.randomUUID()}`,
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
    await assertSupabaseOk(res, "createEventRegistration");
    const [row] = await res.json();
    return { ...record, id: row.id };
  }

  return withLocalDbLock(async () => {
    const db = await readLocalDb();
    db.eventRegistrations = [record, ...db.eventRegistrations];
    await writeLocalDbAtomic(db);
    return record;
  });
}

// --- Magazine Submissions ---
export async function createMagazineSubmission(
  input: Omit<MagazineSubmissionRecord, "id" | "status" | "createdAt">
): Promise<MagazineSubmissionRecord> {
  const normalizedOwner = input.ownerRoll.trim().toUpperCase();
  const record: MagazineSubmissionRecord = {
    ...input,
    ownerRoll: normalizedOwner,
    id: `mag-${crypto.randomUUID()}`,
    status: "Submitted",
    createdAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured()) {
    const res = await supabaseFetch("magazine_submissions", {
      method: "POST",
      body: JSON.stringify({
        owner_roll: normalizedOwner,
        author_name: input.authorName,
        batch: input.batch,
        email: input.email ?? "",
        phone: input.phone ?? "",
        category: input.category,
        title: input.title,
        content: input.content,
        media_file_name: input.mediaFileName ?? "",
        media_storage_ref: input.mediaStorageRef ?? "",
      }),
    });
    await assertSupabaseOk(res, "createMagazineSubmission");
    const [row] = await res.json();
    return { ...record, id: row.id };
  }

  return withLocalDbLock(async () => {
    const db = await readLocalDb();
    db.magazineSubmissions = [record, ...db.magazineSubmissions];
    await writeLocalDbAtomic(db);
    return record;
  });
}

// --- Resident Services (Booking, Guest, Leave, Feedback) ---
export async function createServiceRecord(
  input: Omit<ServiceRecord, "id" | "createdAt">
): Promise<ServiceRecord> {
  const record: ServiceRecord = {
    ...input,
    id: `srv-${crypto.randomUUID()}`,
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
    await assertSupabaseOk(res, "createServiceRecord");
    const [row] = await res.json();
    return { ...record, id: row.id };
  }

  return withLocalDbLock(async () => {
    const db = await readLocalDb();
    db.serviceRecords = [record, ...db.serviceRecords];
    await writeLocalDbAtomic(db);
    return record;
  });
}

// --- Room Change Requests ---
export async function createRoomChangeRequest(input: {
  rollNumber: string;
  currentRoom: string;
  reason?: string;
}): Promise<RoomChangeRecord> {
  const record: RoomChangeRecord = {
    id: `rcr-${crypto.randomUUID()}`,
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
    await assertSupabaseOk(res, "createRoomChangeRequest");
    const [row] = await res.json();
    return { ...record, id: row.id };
  }

  return withLocalDbLock(async () => {
    const db = await readLocalDb();
    db.roomChangeRequests = [record, ...db.roomChangeRequests];
    await writeLocalDbAtomic(db);
    return record;
  });
}

// --- Resident Profile Persistence ---
const DEFAULT_PROFILE_BASE = {
  phone: "+91 98300 41289",
  emergencyContact: "+91 94340 88210 (Guardian)",
  bloodGroup: "O+",
};

export async function getResidentProfile(
  rollNumber: string
): Promise<ResidentProfileRecord> {
  const normalizedRoll = rollNumber.trim().toUpperCase();

  if (isSupabaseConfigured()) {
    const res = await supabaseFetch(
      `resident_profiles?roll_number=eq.${encodeURIComponent(normalizedRoll)}&select=*`
    );
    await assertSupabaseOk(res, "getResidentProfile");
    const rows = (await res.json()) as Array<Record<string, string>>;
    const match = rows.find(
      (r) => (r.roll_number || "").toUpperCase() === normalizedRoll
    );
    if (match) {
      return {
        rollNumber: normalizedRoll,
        phone: match.phone || DEFAULT_PROFILE_BASE.phone,
        emergencyContact:
          match.emergency_contact || DEFAULT_PROFILE_BASE.emergencyContact,
        bloodGroup: match.blood_group || DEFAULT_PROFILE_BASE.bloodGroup,
        updatedAt: match.updated_at || new Date().toISOString(),
      };
    }
    return {
      rollNumber: normalizedRoll,
      ...DEFAULT_PROFILE_BASE,
      updatedAt: new Date().toISOString(),
    };
  }

  const db = await readLocalDb();
  const existing = db.residentProfiles.find(
    (p) => p.rollNumber.toUpperCase() === normalizedRoll
  );
  if (existing) return existing;
  return {
    rollNumber: normalizedRoll,
    ...DEFAULT_PROFILE_BASE,
    updatedAt: new Date().toISOString(),
  };
}

export async function upsertResidentProfile(input: {
  rollNumber: string;
  phone: string;
  emergencyContact: string;
  bloodGroup: string;
}): Promise<ResidentProfileRecord> {
  const normalizedRoll = input.rollNumber.trim().toUpperCase();
  const record: ResidentProfileRecord = {
    rollNumber: normalizedRoll,
    phone: input.phone.trim(),
    emergencyContact: input.emergencyContact.trim(),
    bloodGroup: input.bloodGroup.trim().toUpperCase(),
    updatedAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured()) {
    const res = await supabaseFetch("resident_profiles", {
      method: "POST",
      headers: {
        Prefer: "resolution=merge-duplicates,return=representation",
      },
      body: JSON.stringify({
        roll_number: record.rollNumber,
        phone: record.phone,
        emergency_contact: record.emergencyContact,
        blood_group: record.bloodGroup,
        updated_at: record.updatedAt,
      }),
    });
    await assertSupabaseOk(res, "upsertResidentProfile");
    return record;
  }

  return withLocalDbLock(async () => {
    const db = await readLocalDb();
    const idx = db.residentProfiles.findIndex(
      (p) => p.rollNumber.toUpperCase() === normalizedRoll
    );
    if (idx === -1) {
      db.residentProfiles.push(record);
    } else {
      db.residentProfiles[idx] = record;
    }
    await writeLocalDbAtomic(db);
    return record;
  });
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
      supabaseFetch(
        `magazine_submissions?owner_roll=eq.${encodeURIComponent(normalizedRoll)}&order=created_at.desc`
      ),
      supabaseFetch(
        `maintenance_tickets?resident_roll=eq.${encodeURIComponent(normalizedRoll)}&order=created_at.desc`
      ),
      supabaseFetch(
        `service_records?submitted_by=eq.${encodeURIComponent(normalizedRoll)}&order=created_at.desc`
      ),
    ]);

    await Promise.all([
      assertSupabaseOk(regRes, "listResidentActivity.registrations"),
      assertSupabaseOk(magRes, "listResidentActivity.magazine"),
      assertSupabaseOk(tRes, "listResidentActivity.tickets"),
      assertSupabaseOk(srvRes, "listResidentActivity.services"),
    ]);

    const [regRows, magRows, tRows, srvRows] = await Promise.all([
      regRes.json(),
      magRes.json(),
      tRes.json(),
      srvRes.json(),
    ]);

    return {
      registrations: ((regRows || []) as Array<Record<string, string>>)
        .filter((r) => (r.roll_number || "").toUpperCase() === normalizedRoll)
        .map((r) => ({
          id: r.id,
          eventId: r.event_id,
          eventTitle: r.event_title,
          fullName: r.full_name,
          rollNumber: r.roll_number,
          roomNumber: r.room_number,
          roleTeam: r.role_team,
          createdAt: r.created_at,
        })),
      magazineSubmissions: ((magRows || []) as Array<Record<string, string>>)
        .filter((r) => (r.owner_roll || "").toUpperCase() === normalizedRoll)
        .map((r) => ({
          id: r.id,
          ownerRoll: r.owner_roll,
          authorName: r.author_name,
          batch: r.batch,
          email: r.email,
          phone: r.phone,
          category: (r.category ||
            "Article") as MagazineSubmissionRecord["category"],
          title: r.title,
          content: r.content,
          mediaFileName: r.media_file_name,
          mediaStorageRef: r.media_storage_ref,
          status: r.status || "Submitted",
          createdAt: r.created_at,
        })),
      tickets: ((tRows || []) as Array<Record<string, string>>)
        .filter(
          (r) =>
            !r.resident_roll ||
            r.resident_roll.toUpperCase() === normalizedRoll
        )
        .map((r) => ({
          id: r.id,
          category: r.category as MaintenanceTicket["category"],
          room: r.room,
          description: r.description,
          status: r.status as MaintenanceTicket["status"],
          createdAt: r.created_at,
        })),
      serviceRecords: ((srvRows || []) as Array<Record<string, unknown>>)
        .filter(
          (r) => String(r.submitted_by || "").toUpperCase() === normalizedRoll
        )
        .map((r) => ({
          id: String(r.id),
          serviceType: r.service_type as ServiceRecord["serviceType"],
          payload: (r.payload as Record<string, string>) || {},
          submittedBy: String(r.submitted_by || ""),
          createdAt: String(r.created_at),
        })),
    };
  }

  const db = await readLocalDb();

  const registrations = db.eventRegistrations.filter(
    (r) => r.rollNumber.toUpperCase() === normalizedRoll
  );
  const magazineSubmissions = db.magazineSubmissions.filter(
    (s) => (s.ownerRoll || "").toUpperCase() === normalizedRoll
  );
  const tickets = db.tickets.filter(
    (t) => !t.residentRoll || t.residentRoll.toUpperCase() === normalizedRoll
  );
  const serviceRecords = db.serviceRecords.filter(
    (s) => (s.submittedBy || "").toUpperCase() === normalizedRoll
  );

  return {
    registrations,
    magazineSubmissions,
    tickets,
    serviceRecords,
  };
}
