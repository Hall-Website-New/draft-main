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

const COOKIE_NAME = "hall_session";
const SECRET =
  process.env.AUTH_SECRET || "jcb-hall-dev-secret-change-in-production";

function sign(payloadB64: string): string {
  return crypto
    .createHmac("sha256", SECRET)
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
