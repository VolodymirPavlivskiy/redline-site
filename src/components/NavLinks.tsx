"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/#apps", label: "Apps", match: (p: string) => p.startsWith("/apps") },
  { href: "/support", label: "Support", match: (p: string) => p === "/support" },
  { href: "/privacy", label: "Privacy", match: (p: string) => p === "/privacy" },
];

export function NavLinks() {
  const pathname = usePathname().replace(/\.html$/, "");
  return (
    <ul className="flex items-center gap-1 text-sm sm:gap-2">
      {links.map(({ href, label, match }) => {
        const active = match(pathname);
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={`rounded-md px-2.5 py-2 transition-colors hover:bg-surface hover:text-fg ${
                active ? "font-semibold text-fg" : "text-muted"
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
