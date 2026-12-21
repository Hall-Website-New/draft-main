import crypto from "crypto";
import { cookies } from "next/headers";

export type UserRole = "resident" | "admin";

export interface SessionUser {
  id: string;
  name: string;
  rollNumber: string;
  room: string;
  wing: string;
  role: UserRole;
  exp: number;
}

export interface VerifiedAccountRecord {
  id: string;
  aliases: string[];
  name: string;
  rollNumber: string;
  room: string;
  wing: string;
  passcodeEnvKey: string;
  defaultDemoPasscode?: string;
}

const COOKIE_NAME = "hall_session";

function getAuthSecret(): string {
  const secret = process.env.AUTH_SECRET?.trim();
  if (!secret) {
    throw new Error("AUTH_SECRET environment variable must be configured.");
  }
  return secret;
}

function constantTimeMatch(input: string, expected: string): boolean {
  const a = crypto.createHash("sha256").update(input, "utf8").digest();
  const b = crypto.createHash("sha256").update(expected, "utf8").digest();
  return crypto.timingSafeEqual(a, b);
}

const VERIFIED_RESIDENT_DIRECTORY: VerifiedAccountRecord[] = [
  {
    id: "u-23EC10042",
    aliases: ["23ec10042", "23ec10042@institute.ac.in"],
    name: "Boarder (23EC10042)",
    rollNumber: "23EC10042",
    room: "C-214",
    wing: "East Wing",
    passcodeEnvKey: "DEMO_RESIDENT_PASSCODE",
    defaultDemoPasscode:
      process.env.NODE_ENV === "production" ? undefined : "resident-demo-2026",
  },
  {
    id: "u-HP.JCB",
    aliases: ["hp.jcb@institute.ac.in", "hp.jcb"],
    name: "Council Admin",
    rollNumber: "HP.JCB",
    room: "C-212",
    wing: "East Wing",
    passcodeEnvKey: "DEMO_ADMIN_PASSCODE",
    defaultDemoPasscode:
      process.env.NODE_ENV === "production" ? undefined : "council-demo-2026",
  },
  {
    id: "u-22EC10001",
    aliases: ["22ec10001", "22ec10001@institute.ac.in"],
    name: "Hall President (22EC10001)",
    rollNumber: "22EC10001",
    room: "A-101",
    wing: "North Wing",
    passcodeEnvKey: "DEMO_ADMIN_PASSCODE",
    defaultDemoPasscode:
      process.env.NODE_ENV === "production" ? undefined : "council-demo-2026",
  },
];

export function verifyLoginCredentials(
  identifierInput: string,
  secretInput: string
): Omit<SessionUser, "exp"> | null {
  const normalizedId = identifierInput.trim().toLowerCase();
  const presentedSecret = secretInput.trim();
  if (!normalizedId || !presentedSecret) return null;

  const account = VERIFIED_RESIDENT_DIRECTORY.find((entry) =>
    entry.aliases.includes(normalizedId)
  );
  if (!account) return null;

  const configuredPasscode =
    process.env[account.passcodeEnvKey]?.trim() ||
    process.env.PORTAL_PASSCODE?.trim() ||
    account.defaultDemoPasscode;

  if (!configuredPasscode || !constantTimeMatch(presentedSecret, configuredPasscode)) {
    return null;
  }

  const role: UserRole =
    isCouncilAdminId(account.rollNumber) ||
    account.aliases.some((alias) => isCouncilAdminId(alias))
      ? "admin"
      : "resident";

  return {
    id: account.id,
    name: account.name,
    rollNumber: account.rollNumber,
    room: account.room,
    wing: account.wing,
    role,
  };
}

function sign(payloadB64: string): string {
  return crypto
    .createHmac("sha256", getAuthSecret())
    .update(payloadB64)
    .digest("base64url");
}

export function createSessionToken(user: Omit<SessionUser, "exp">): string {
  const payload: SessionUser = {
    ...user,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = sign(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifySessionToken(token: string): SessionUser | null {
  try {
    const [payloadB64, sig] = token.split(".");
    if (!payloadB64 || !sig) return null;
    const expected = sign(payloadB64);
    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expected);
    if (
      sigBuf.length !== expBuf.length ||
      !crypto.timingSafeEqual(sigBuf, expBuf)
    ) {
      return null;
    }
    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as SessionUser;
    if (!parsed.exp || parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export function isCouncilAdminId(identifier: string): boolean {
  const raw =
    process.env.COUNCIL_ADMIN_IDS || "hp.jcb@institute.ac.in,admin,22EC10001";
  const allowList = raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  return allowList.includes(identifier.trim().toLowerCase());
}

export const SESSION_COOKIE_NAME = COOKIE_NAME;
