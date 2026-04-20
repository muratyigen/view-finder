"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, MapPin, Compass, Calendar, Route, ShoppingBag, User } from "lucide-react";
import { clsx } from "clsx";

const links = [
  { href: "/", label: "Map", icon: MapPin },
  { href: "/explore", label: "Explore", icon: Compass },
  { href: "/routes", label: "Routes", icon: Route },
  { href: "/events", label: "Events", icon: Calendar },
  { href: "/shop", label: "Shop", icon: ShoppingBag },
];

export default function TopNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-ink-3/80 bg-ink/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-6 px-5">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2">
          <div className="relative flex h-8 w-8 items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-coral" />
            <div className="relative h-2 w-2 rounded-full bg-ink" />
          </div>
          <span className="font-display text-[22px] leading-none tracking-tight">
            View <span className="italic text-coral">Finder</span>
          </span>
        </Link>

        {/* Center search — Airbnb-style pill */}
        <div className="hidden flex-1 justify-center md:flex">
          <button className="group flex h-11 min-w-[380px] items-center gap-2 rounded-full border border-ink-4 bg-ink-2 px-2 pr-5 text-sm text-bone-dim shadow-sm transition hover:border-bone-faint hover:bg-ink-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-coral text-white">
              <Search size={14} strokeWidth={3} />
            </span>
            <span className="text-bone-dim">Search spots</span>
            <span className="mx-1 h-4 w-px bg-ink-4" />
            <span className="text-bone-faint">Any city</span>
            <span className="mx-1 h-4 w-px bg-ink-4" />
            <span className="text-bone-faint">Any light</span>
          </button>
        </div>

        {/* Nav pills */}
        <nav className="ml-auto flex items-center gap-1">
          {links.map((l) => {
            const active =
              l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            const Icon = l.icon;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={clsx(
                  "hidden md:flex items-center gap-1.5 rounded-full px-3 py-2 text-sm transition",
                  active
                    ? "bg-bone text-ink"
                    : "text-bone-dim hover:text-bone hover:bg-ink-3"
                )}
              >
                <Icon size={14} />
                {l.label}
              </Link>
            );
          })}
          <Link
            href="/signup"
            className="ml-2 flex items-center gap-2 rounded-full border border-ink-4 bg-ink-2 px-3 py-1.5 pl-2 text-sm transition hover:border-bone-faint"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-coral text-white">
              <User size={14} />
            </span>
            <span className="hidden sm:inline">Sign up</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
