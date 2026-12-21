import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createTicket, listTickets } from "@/lib/store";
import { MaintenanceTicket } from "@/data/hallData";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }
  const tickets = await listTickets();
  return NextResponse.json({ tickets });
}

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      category?: MaintenanceTicket["category"];
      room?: string;
      description?: string;
    };

    if (!body.description?.trim() || !body.room?.trim()) {
      return NextResponse.json(
        { error: "Room and description are required." },
        { status: 400 }
      );
    }

    const ticket = await createTicket({
      category: body.category || "Electrical",
      room: body.room.trim(),
      description: body.description.trim(),
      residentRoll: user.rollNumber,
    });

    return NextResponse.json({ ticket }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
