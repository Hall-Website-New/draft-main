import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { updateTicketStatus } from "@/lib/store";
import { MaintenanceTicket } from "@/data/hallData";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json(
      { error: "Council Admin authorization required." },
      { status: 403 }
    );
  }

  try {
    const { id } = await context.params;
    const body = (await req.json()) as {
      status?: MaintenanceTicket["status"];
    };

    if (!body.status) {
      return NextResponse.json(
        { error: "Status is required." },
        { status: 400 }
      );
    }

    const updated = await updateTicketStatus(id, body.status);
    if (!updated) {
      return NextResponse.json({ error: "Ticket not found." }, { status: 404 });
    }

    return NextResponse.json({ ticket: updated });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
