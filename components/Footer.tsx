import Link from "next/link";
import { SITE } from "@/lib/site";
import { CREDENTIALS } from "@/lib/documents";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <strong>{SITE.name}</strong>
          <div className="muted">Located within Dr. Anjali&apos;s Women Wellness Centre</div>
        </div>
        <div>
          <a href={SITE.phoneHref}>{SITE.phone}</a>
          <div className="muted">Mon – Sat, 9:00 AM – 6:30 PM</div>
        </div>
        <div>
          {CREDENTIALS.filter((c) => c.highlight).map((c) => (
            <div key={c.slug}><span className="muted">{c.short}:</span> {c.number}</div>
          ))}
          <Link href="/licences" className="muted" style={{ textDecoration: "underline" }}>View certificates</Link>
        </div>
      </div>
      <div className="wrap" style={{ marginTop: 24 }}>
        <div className="muted">© {new Date().getFullYear()} {SITE.name}. Meerut, Uttar Pradesh.</div>
      </div>
    </footer>
  );
}
