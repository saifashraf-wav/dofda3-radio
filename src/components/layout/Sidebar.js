"use client";

import { Fragment } from "react";
import { House, Search, Library, Heart, History } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const navigation = [
  { name: "Home", href: "/", icon: House },
  { name: "Search", href: "/search", icon: Search },
  { name: "Library", href: "/library", icon: Library },
  { name: "Liked", href: "/liked", icon: Heart },
  { name: "Recent", href: "/recent", icon: History },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-60 shrink-0 flex-col overflow-y-auto bg-sidebar p-4 xl:w-64">
      <div className="p-6">
        <Logo />
      </div>

      <nav
        className="mt-8 flex flex-col gap-1 px-5"
        aria-label="Main navigation"
      >
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Fragment key={item.name}>
              {item.href === "/liked" && (
                <hr className="my-4 border-blue-light-active" />
              )}

              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`
                  flex items-center gap-3 rounded-md
                  px-4 py-2.5 text-sm
                  transition-colors
                  ${
                    isActive
                      ? "bg-active text-accent font-semibold"
                      : "text-foreground hover:bg-active"
                  }
                `}
              >
                <Icon size={18} strokeWidth={1.5} />
                <span>{item.name}</span>
              </Link>
            </Fragment>
          );
        })}
      </nav>
    </aside>
  );
}
