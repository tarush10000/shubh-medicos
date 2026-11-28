"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cross } from "./Icons";
import { SITE } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/medicines", label: "Medicines" },
  { href: "/#visit", label: "Visit us" },
];

export default function Header() {
  const path = usePathname();
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand" aria-label={SITE.name}>
          <span className="brand-mark"><Cross /></span>
          <span className="brand-name">{SITE.name}</span>
        </Link>
        <nav aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={path === l.href ? "active" : ""}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
