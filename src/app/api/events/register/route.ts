import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createEventRegistration } from "@/lib/store";

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json(
      { error: "Boarder login is required to register for events." },
      { status: 401 }
    );
  }

  try {
    const body = (await req.json()) as {
      eventId?: string;
      eventTitle?: string;
      fullName?: string;
      rollNumber?: string;
      roomNumber?: string;
      roleTeam?: string;
    };

    const fullName = (body.fullName || user.name).trim();
    const rollNumber = (body.rollNumber || user.rollNumber).trim().toUpperCase();
    const roomNumber = (body.roomNumber || user.room).trim().toUpperCase();

    if (!body.eventId || !body.eventTitle || !fullName || !rollNumber || !roomNumber) {
      return NextResponse.json(
        { error: "Full name, roll number, and room number are required." },
        { status: 400 }
      );
    }

    const registration = await createEventRegistration({
      eventId: body.eventId,
      eventTitle: body.eventTitle,
      fullName,
      rollNumber,
      roomNumber,
      roleTeam: body.roleTeam?.trim(),
    });

    return NextResponse.json({ registration }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
