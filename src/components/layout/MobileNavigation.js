"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { House, Search, Library, Heart, History } from "lucide-react";

const navigation = [
  { name: "Home", href: "/", icon: House },
  { name: "Search", href: "/search", icon: Search },
  { name: "Library", href: "/library", icon: Library },
  { name: "Liked", href: "/liked", icon: Heart },
  { name: "Recent", href: "/recent", icon: History },
];

export default function MobileNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile navigation"
      className="shrink-0 border-t border-border bg-sidebar px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="grid grid-cols-5">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 transition-colors ${
                isActive
                  ? "bg-active text-accent"
                  : "text-foreground opacity-70 hover:opacity-100"
              }`}
            >
              <Icon size={21} />

              <span className="text-[10px] font-medium sm:text-xs">
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
