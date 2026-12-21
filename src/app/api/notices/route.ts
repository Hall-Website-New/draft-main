import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createNotice, listNotices } from "@/lib/store";
import { NoticeItem } from "@/data/hallData";

export async function GET() {
  const notices = await listNotices();
  return NextResponse.json({ notices });
}

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json(
      { error: "Council Admin authorization required." },
      { status: 403 }
    );
  }

  try {
    const body = (await req.json()) as {
      title?: string;
      category?: NoticeItem["category"];
      summary?: string;
    };

    if (!body.title?.trim() || !body.summary?.trim()) {
      return NextResponse.json(
        { error: "Title and summary are required." },
        { status: 400 }
      );
    }

    const notice = await createNotice({
      title: body.title.trim(),
      category: body.category || "General",
      summary: body.summary.trim(),
      pinned: true,
      createdBy: user.rollNumber,
    });

    return NextResponse.json({ notice }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
