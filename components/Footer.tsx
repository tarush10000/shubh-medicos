import { SITE } from "@/lib/site";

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
        <div className="muted">© {new Date().getFullYear()} {SITE.name}. Meerut, Uttar Pradesh.</div>
      </div>
    </footer>
  );
}
