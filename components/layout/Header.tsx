"use client";

import Link from "next/link";

const NAV_ITEMS = [
  { href: "/chemi-check", label: "Chemi-Check" },
  { href: "/barrier-score", label: "Barrier Score" },
  { href: "/layering-guide", label: "Layering Guide" },
  { href: "/recipes", label: "Recipes" },
  { href: "/blog", label: "Blog" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#363E4F]/10 bg-[#F6F2EF]/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="text-xl font-bold tracking-tight text-[#363E4F]">
          KEMI
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="text-sm font-medium text-[#363E4F]/70 transition-colors hover:text-[#363E4F]"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/login"
          className="rounded-full bg-[#363E4F] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#2a3140]"
        >
          Sign In
        </Link>
      </nav>
    </header>
  );
}
