import { Settings } from "lucide-react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="flex min-w-0 items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
      <Link
        href="/settings"
        aria-label="Settings"
        className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground hover:bg-surface transition-colors"
      >
        <Settings size={22} strokeWidth={1.5} />
      </Link>
    </header>
  );
}
