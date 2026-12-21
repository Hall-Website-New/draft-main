import { NextRequest, NextResponse } from "next/server";
import { createMagazineSubmission, MagazineSubmissionRecord } from "@/lib/store";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      authorName?: string;
      batch?: string;
      email?: string;
      phone?: string;
      category?: MagazineSubmissionRecord["category"];
      title?: string;
      content?: string;
      mediaFileName?: string;
    };

    if (
      !body.authorName?.trim() ||
      !body.batch?.trim() ||
      !body.email?.trim() ||
      !body.phone?.trim() ||
      !body.title?.trim() ||
      !body.content?.trim()
    ) {
      return NextResponse.json(
        { error: "All submission and contact fields are required." },
        { status: 400 }
      );
    }

    const submission = await createMagazineSubmission({
      authorName: body.authorName.trim(),
      batch: body.batch.trim(),
      email: body.email.trim(),
      phone: body.phone.trim(),
      category: body.category || "Article",
      title: body.title.trim(),
      content: body.content.trim(),
      mediaFileName: body.mediaFileName?.trim(),
    });

    return NextResponse.json({ submission }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
