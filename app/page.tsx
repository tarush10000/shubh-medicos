import Link from "next/link";
import OpenStatus from "@/components/OpenStatus";
import { Pill, Leaf, Heart, Sparkle, Pin, Phone, Clock } from "@/components/Icons";
import { SITE } from "@/lib/site";
import { loadMedicines } from "@/lib/medicines";
import { CREDENTIALS } from "@/lib/documents";

const services = [
  { icon: <Pill />, title: "Prescription medicines", text: "Genuine medicines dispensed against your doctor's prescription." },
  { icon: <Leaf />, title: "OTC essentials", text: "Everyday over-the-counter remedies and healthcare basics." },
  { icon: <Sparkle />, title: "Personal care", text: "Gentle, trusted personal care and hygiene products." },
  { icon: <Heart />, title: "Women's wellness", text: "A thoughtful range focused on women's health, right inside the wellness centre." },
];

export default function Home() {
  const count = loadMedicines().length;
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <span className="eyebrow">Pharmacy · Ajanta Colony, Meerut</span>
          <h1>Care you can trust, close to home.</h1>
          <p className="lead">
            {SITE.name} sits within Dr. Anjali&apos;s Women Wellness Centre, offering prescription medicines,
            over-the-counter essentials, personal care and wellness products, with a special focus on women&apos;s health.
          </p>
          <div className="actions">
            <Link href="/medicines" className="btn btn-primary">Browse medicine list</Link>
            <a href={SITE.phoneHref} className="btn btn-ghost"><Phone /> {SITE.phone}</a>
          </div>
          <OpenStatus />
        </div>
      </section>

      <section className="block" id="services">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">What we offer</span>
            <h2>Everything for your family&apos;s health</h2>
          </div>
          <div className="grid3">
            {services.map((s) => (
              <div className="card" key={s.title}>
                <div className="icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block band">
        <div className="wrap" style={{ display: "flex", gap: 32, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
          <div>
            <span className="eyebrow">Medicine list</span>
            <h2 style={{ fontSize: "clamp(28px,4vw,38px)", margin: "10px 0 8px" }}>
              {count ? `${count.toLocaleString("en-IN")}+ products, searchable.` : "Search our full product list."}
            </h2>
            <p style={{ margin: 0, color: "var(--ink-soft)", maxWidth: "52ch" }}>
              Check a medicine&apos;s company and MRP before you visit. Filter by company or browse A–Z.
            </p>
          </div>
          <Link href="/medicines" className="btn btn-primary">Open the list</Link>
        </div>
      </section>

      <section className="block" id="licences">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Licensed &amp; registered</span>
            <h2>Genuine medicines, properly licensed</h2>
          </div>
          <div className="grid3">
            {CREDENTIALS.filter((c) => c.highlight).map((c) => (
              <div className="card trust" key={c.slug}>
                <span className="trust-label">{c.short}</span>
                <strong className="trust-num">{c.number}</strong>
                <p>{c.title}</p>
              </div>
            ))}
          </div>
          <div className="pharmacists" style={{ marginTop: 28 }}>
            <span className="eyebrow">Our pharmacists</span>
            <ul>
              {SITE.pharmacists.map((p) => (
                <li key={p.name}><strong>{p.name}</strong> <span>{p.qualification}</span></li>
              ))}
            </ul>
          </div>
          <p style={{ marginTop: 24 }}>
            <Link href="/licences" className="btn btn-ghost">View &amp; download certificates →</Link>
          </p>
        </div>
      </section>

      <section className="block band" id="visit">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Visit us</span>
            <h2>Find us in Ajanta Colony</h2>
          </div>
          <div className="visit">
            <div className="info-list">
              <div className="info-item">
                <span className="icon"><Pin /></span>
                <div><h4>Address</h4><p>{SITE.address}</p></div>
              </div>
              <div className="info-item">
                <span className="icon"><Phone /></span>
                <div><h4>Phone</h4><p><a href={SITE.phoneHref}>{SITE.phone}</a></p></div>
              </div>
              <div className="info-item">
                <span className="icon"><Clock /></span>
                <div style={{ flex: 1 }}>
                  <h4>Opening hours</h4>
                  <table className="hours"><tbody>
                    {SITE.hours.map((h) => (<tr key={h.days}><td>{h.days}</td><td>{h.time}</td></tr>))}
                  </tbody></table>
                </div>
              </div>
            </div>
            <div className="map">
              <iframe
                title="Map to Shubh Medicos"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
