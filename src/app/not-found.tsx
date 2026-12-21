import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="max-w-md rounded-3xl border border-border-warm bg-surface p-8 text-center elevation-2">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-ceramic-soft text-ochre-dark">
          <Compass className="h-6 w-6" />
        </div>
        <h1 className="mt-4 font-serif text-3xl font-bold text-ink">
          Page Not Found
        </h1>
        <p className="mt-2 text-sm text-umber">
          The hall portal page you requested does not exist or has moved.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-surface hover:bg-sage"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
      </div>
    </div>
  );
}
