import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createServiceRecord } from "@/lib/store";

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser();
    const body = (await req.json()) as {
      serviceType?: "booking" | "guest" | "leave" | "feedback";
      payload?: Record<string, string>;
    };

    if (!body.serviceType || !body.payload) {
      return NextResponse.json(
        { error: "Service type and form payload are required." },
        { status: 400 }
      );
    }

    const record = await createServiceRecord({
      serviceType: body.serviceType,
      payload: body.payload,
      submittedBy: user?.rollNumber ?? "public-form",
    });

    return NextResponse.json({ record }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
