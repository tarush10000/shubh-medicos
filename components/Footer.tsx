import Link from "next/link";
import { SITE } from "@/lib/site";
import { CREDENTIALS } from "@/lib/documents";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">{SITE.name} <span lang="hi">{SITE.nameHindi}</span></p>
          <p>Inside {SITE.centre}</p>
          <p>{SITE.address}</p>
        </div>
        <div>
          <p><a href={SITE.phoneHref}>{SITE.phone}</a></p>
          {SITE.hours.map((h) => <p key={h.days}>{h.days}: {h.time}</p>)}
        </div>
        <div>
          {CREDENTIALS.filter((c) => c.highlight).map((c) => (
            <p key={c.slug}>{c.short} {c.number}</p>
          ))}
          <p><Link href="/licences">View the certificates</Link></p>
        </div>
      </div>
      <div className="wrap footer-base">© {new Date().getFullYear()} {SITE.name}, Meerut, Uttar Pradesh</div>
    </footer>
  );
}
