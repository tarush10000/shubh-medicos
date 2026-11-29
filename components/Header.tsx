"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/medicines", label: "Medicines" },
  { href: "/licences", label: "Licences" },
  { href: "/#visit", label: "Visit us" },
];

export default function Header() {
  const path = usePathname();
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand" aria-label={`${SITE.name} – home`}>
          <Image src="/logo.png" alt={SITE.name} width={640} height={283} priority className="brand-logo" />
        </Link>
        <nav aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={path === l.href ? "active" : ""}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
