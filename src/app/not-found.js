import Link from "next/link";
import { Music2 } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center text-foreground">
      <Music2 size={60} className="text-accent" />

      <h1 className="text-6xl font-bold text-accent">404</h1>

      <h2 className="text-xl font-semibold">Looks like we lost the beat.</h2>

      <p className="max-w-sm text-sm opacity-70">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>

      <Link
        href="/"
        className="rounded-lg bg-green-normal px-6 py-3 font-medium text-white"
      >
        Back to radio
      </Link>
    </section>
  );
}
