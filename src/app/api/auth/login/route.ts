import { NextRequest, NextResponse } from "next/server";
import {
  createSessionToken,
  SESSION_COOKIE_NAME,
  verifyLoginCredentials,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      identifier?: string;
      password?: string;
    };

    const identifier = (body.identifier || "").trim();
    const password = (body.password || "").trim();

    if (!identifier || !password) {
      return NextResponse.json(
        { error: "Institute ID and password/OTP are required." },
        { status: 400 }
      );
    }

    const verifiedUser = verifyLoginCredentials(identifier, password);
    if (!verifiedUser) {
      return NextResponse.json(
        { error: "Invalid institute credentials or unverified boarder ID." },
        { status: 401 }
      );
    }

    const token = createSessionToken(verifiedUser);
    const res = NextResponse.json({ user: verifiedUser });
    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch (err) {
    const message =
      err instanceof Error && err.message.includes("AUTH_SECRET")
        ? "Authentication service is not configured."
        : "Invalid request body.";
    const status =
      err instanceof Error && err.message.includes("AUTH_SECRET") ? 500 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
