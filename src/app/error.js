"use client";

import { AlertCircle, RefreshCw } from "lucide-react";
import Link from "next/link";

export default function Error({ error, reset }) {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center text-foreground">
      <AlertCircle size={48} className="text-accent" />

      <h1 className="text-2xl font-bold">Something went wrong</h1>

      <p className="max-w-md text-sm opacity-70">
        We couldn&apos;t load this page. Please try again.
      </p>

      <button
        type="button"
        onClick={() => reset()}
        className="flex items-center gap-2 rounded-lg bg-green-normal px-5 py-3 text-white"
      >
        <RefreshCw size={18} />
        Try again
      </button>

      <Link
        href="/"
        className="text-sm font-medium text-accent hover:underline"
      >
        Return home
      </Link>
    </section>
  );
}
