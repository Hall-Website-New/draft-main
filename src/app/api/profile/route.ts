import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getResidentProfile, upsertResidentProfile } from "@/lib/store";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }

  try {
    const profile = await getResidentProfile(user.rollNumber);
    return NextResponse.json({ profile });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to load resident profile.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      phone?: string;
      emergencyContact?: string;
      bloodGroup?: string;
    };

    const phone = (body.phone || "").trim();
    const emergencyContact = (body.emergencyContact || "").trim();
    const bloodGroup = (body.bloodGroup || "").trim();

    if (!phone || !emergencyContact || !bloodGroup) {
      return NextResponse.json(
        { error: "Contact phone, emergency contact, and blood group are required." },
        { status: 400 }
      );
    }

    const profile = await upsertResidentProfile({
      rollNumber: user.rollNumber,
      phone,
      emergencyContact,
      bloodGroup,
    });

    return NextResponse.json({ profile });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to save resident profile.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
