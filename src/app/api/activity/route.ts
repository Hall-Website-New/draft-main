import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { listResidentActivity } from "@/lib/store";
import { eventsData, magazineData } from "@/data/hallData";

const FALLBACK_EVENT_IMAGE =
  "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80";
const FALLBACK_MAG_IMAGE =
  "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json(
      { error: "Authentication required to view activity." },
      { status: 401 }
    );
  }

  const activity = await listResidentActivity(user.rollNumber);

  const rawRegistrations =
    activity.registrations.length > 0
      ? activity.registrations
      : user.rollNumber === "23EC10042"
      ? [
          {
            id: "demo-ev-1",
            eventId: eventsData[0]?.id || "e1",
            eventTitle: eventsData[0]?.title || "Illumination & Diya Night 2026",
            fullName: user.name,
            rollNumber: user.rollNumber,
            roomNumber: user.room,
            roleTeam: "Wing Electrical & Diya Grid Crew",
            createdAt: "2026-12-10T14:30:00.000Z",
            isSample: true,
          },
          {
            id: "demo-ev-2",
            eventId: eventsData[2]?.id || "e3",
            eventTitle: eventsData[2]?.title || "Midnight Inter-Wing Futsal League",
            fullName: user.name,
            rollNumber: user.rollNumber,
            roomNumber: user.room,
            roleTeam: "East Wing Strikers",
            createdAt: "2026-12-08T18:15:00.000Z",
            isSample: true,
          },
        ]
      : [];

  const registrations = rawRegistrations.map((reg) => {
    const matched =
      eventsData.find((ev) => ev.id === reg.eventId) ||
      eventsData.find((ev) => ev.title === reg.eventTitle);
    return {
      ...reg,
      image: matched?.image || FALLBACK_EVENT_IMAGE,
      category: matched?.category || "Hall Event",
      date: matched?.date || "Upcoming",
      time: matched?.time || "Scheduled",
      venue: matched?.venue || "JCB Hall Campus",
      description:
        matched?.description ||
        "Confirmed resident registration for JCB Hall activity.",
    };
  });

  // Published Crescograph pieces + resident's submitted magazine entries
  const publishedWorks = magazineData.slice(0, 2).map((piece) => ({
    id: `pub-${piece.id}`,
    title: piece.title,
    category: piece.type,
    edition: piece.edition,
    authorName: piece.author,
    batch: piece.batch,
    excerpt: piece.excerpt,
    content: piece.content,
    coverImage: piece.coverImage,
    readTime: piece.readTime,
    status: "Published" as const,
    createdAt: piece.edition,
    isSample: true,
  }));

  const submittedWorks = activity.magazineSubmissions.map((sub) => ({
    id: sub.id,
    title: sub.title,
    category: sub.category,
    edition: "Upcoming Edition",
    authorName: sub.authorName,
    batch: sub.batch,
    excerpt: sub.content,
    content: sub.content,
    coverImage: FALLBACK_MAG_IMAGE,
    readTime: "Editorial Submission",
    status: sub.status || "Submitted",
    createdAt: sub.createdAt,
    mediaFileName: sub.mediaFileName,
    isSample: false,
  }));

  return NextResponse.json({
    user,
    registrations,
    magazineWorks: [...submittedWorks, ...publishedWorks],
    serviceRecords: activity.serviceRecords,
  });
}
