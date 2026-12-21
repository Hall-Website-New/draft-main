import { NextRequest, NextResponse } from "next/server";
import {
  createSessionToken,
  isCouncilAdminId,
  SESSION_COOKIE_NAME,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      identifier?: string;
      mode?: "resident" | "admin";
    };

    const identifier = (body.identifier || "").trim();
    if (!identifier) {
      return NextResponse.json(
        { error: "Institute email or roll number is required." },
        { status: 400 }
      );
    }

    const isAdmin =
      body.mode === "admin" || isCouncilAdminId(identifier);
    const roll = identifier.includes("@")
      ? identifier.split("@")[0].toUpperCase()
      : identifier.toUpperCase();

    const user = {
      id: `u-${roll}`,
      name: isAdmin ? "Council Admin" : `Boarder (${roll})`,
      rollNumber: roll,
      room: isAdmin ? "C-212" : "C-214",
      wing: "East Wing",
      role: isAdmin ? ("admin" as const) : ("resident" as const),
    };

    const token = createSessionToken(user);
    const res = NextResponse.json({ user });
    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
}
