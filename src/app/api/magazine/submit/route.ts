import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import {
  createMagazineSubmission,
  MagazineSubmissionRecord,
  saveMagazineArtwork,
} from "@/lib/store";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_CATEGORIES: MagazineSubmissionRecord["category"][] = [
  "Article",
  "Poem",
  "Story",
  "Artwork",
  "Photograph",
];

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json(
      { error: "Boarder login is required to submit to The Crescograph." },
      { status: 401 }
    );
  }

  try {
    const formData = await req.formData();
    const authorName = String(formData.get("authorName") || "").trim();
    const batch = String(formData.get("batch") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const rawCategory = String(formData.get("category") || "Article").trim();
    const title = String(formData.get("title") || "").trim();
    const content = String(formData.get("content") || "").trim();
    const mediaEntry = formData.get("mediaFile");

    if (!authorName || !batch || !email || !phone || !title || !content) {
      return NextResponse.json(
        { error: "All submission and contact fields are required." },
        { status: 400 }
      );
    }

    const category = ALLOWED_CATEGORIES.includes(
      rawCategory as MagazineSubmissionRecord["category"]
    )
      ? (rawCategory as MagazineSubmissionRecord["category"])
      : "Article";

    let mediaFileName: string | undefined;
    let mediaStorageRef: string | undefined;

    if (mediaEntry instanceof File && mediaEntry.size > 0) {
      if (mediaEntry.size > MAX_UPLOAD_BYTES) {
        return NextResponse.json(
          { error: "Uploaded artwork must be 5 MB or smaller." },
          { status: 400 }
        );
      }
      const arrayBuffer = await mediaEntry.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      mediaFileName = mediaEntry.name;
      mediaStorageRef = await saveMagazineArtwork(mediaEntry.name, buffer);
    }

    const submission = await createMagazineSubmission({
      ownerRoll: user.rollNumber,
      authorName,
      batch,
      email,
      phone,
      category,
      title,
      content,
      mediaFileName,
      mediaStorageRef,
    });

    return NextResponse.json({ submission }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to submit editorial piece.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
