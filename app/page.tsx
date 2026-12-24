import Link from "next/link";
import Image from "next/image";
import OpenStatus from "@/components/OpenStatus";
import CounterIllustration from "@/components/CounterIllustration";
import { Pill, Leaf, Heart, Sparkle, Pin, Phone, Search } from "@/components/Icons";
import { SITE } from "@/lib/site";
import { loadMedicines } from "@/lib/medicines";
import { CREDENTIALS, docUrl, thumbUrl } from "@/lib/documents";

const services = [
  { icon: <Heart />, title: "Women's wellness", text: "A considered range for women's health, kept next to the clinic so you can fill a prescription on your way out." },
  { icon: <Pill />, title: "Prescription medicines", text: "Genuine medicines, checked against your doctor's prescription by our registered pharmacist." },
  { icon: <Leaf />, title: "Everyday essentials", text: "Remedies for fever, colds, acidity and aches, and first-aid basics." },
  { icon: <Sparkle />, title: "Personal care", text: "Trusted hygiene and personal care products for the whole family." },
];

export default function Home() {
  const count = loadMedicines().length;
  const highlighted = CREDENTIALS.filter((c) => c.highlight);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1><span>The pharmacy inside</span> <span>Dr.&nbsp;Anjali&apos;s clinic</span></h1>
            <p className="lead">
              Prescription medicines, everyday essentials and women&apos;s wellness products, at {SITE.centre} in Ajanta Colony, Meerut.
            </p>
            <form className="hero-search" action="/medicines" method="get" role="search">
              <label htmlFor="hero-q">Is your medicine on our list?</label>
              <div className="hero-search-row">
                <Search />
                <input id="hero-q" name="q" type="search" autoComplete="off" placeholder="Medicine or company name" />
                <button type="submit">Search</button>
              </div>
              {count > 0 && <p className="hero-hint">Or <Link href="/medicines">browse all {count.toLocaleString("en-IN")} medicines</Link></p>}
            </form>
          </div>

          <div className="hero-art">
            <div className="art-card"><CounterIllustration /></div>
            <div className="art-status"><OpenStatus /></div>
            <div className="art-tag">
              <div>
                <span>Our pharmacists</span>
                {SITE.pharmacists.map((p) => (
                  <strong key={p.name}>{p.name}, {p.qualification}</strong>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="facts" aria-label="Pharmacist and registrations">
        <div className="wrap facts-row">
          <div>
            <span>Our pharmacists</span>
            {SITE.pharmacists.map((p) => (
              <strong key={p.name}>{p.name} <small>{p.qualification}</small></strong>
            ))}
          </div>
          {highlighted.map((c) => (
            <div key={c.slug}>
              <span>{c.short}</span>
              <strong className="num">{c.number}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="block">
        <div className="wrap services-grid">
          <div className="services-intro">
            <h2>What you&apos;ll find at our counter</h2>
            <p>We&apos;re a small pharmacy, so if something isn&apos;t on the shelf, ask us. We can usually arrange it within a day.</p>
            <a href={SITE.phoneHref} className="btn btn-ghost"><Phone /> Ask us on {SITE.phone}</a>
          </div>
          <ul className="services">
            {services.map((s) => (
              <li key={s.title}>
                <span className="svc-icon">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="list-band">
        <div className="wrap list-band-row">
          <div>
            <h2>{count ? `${count.toLocaleString("en-IN")} medicines, with packing and MRP` : "Our full medicine list"}</h2>
            <p>Check the company and MRP before you visit. Search by name or browse A to Z.</p>
          </div>
          <Link href="/medicines" className="btn btn-primary">Open the medicine list</Link>
        </div>
      </section>

      <section className="block" id="licences">
        <div className="wrap">
          <div className="band-head">
            <div>
              <h2>Licensed and registered</h2>
              <p className="section-lead">Open any certificate to check the original document.</p>
            </div>
            <Link href="/licences" className="btn btn-ghost">All certificate details</Link>
          </div>
          <ul className="certs">
            {CREDENTIALS.map((c) => (
              <li key={c.slug}>
                <a href={docUrl(c.slug)} target="_blank" rel="noopener" className="cert">
                  <Image src={thumbUrl(c.slug)} alt="" width={400} height={560} sizes="(max-width: 700px) 45vw, 240px" />
                  <span className="cert-title">{c.title}</span>
                  <span className="cert-num">{c.number}</span>
                  <span className="sr-only">(PDF, opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="block visit-block" id="visit">
        <div className="wrap visit">
          <div className="visit-card">
            <h2>Visit us</h2>
            <p className="visit-address"><Pin /> <span>{SITE.address}</span></p>
            <table className="hours">
              <caption className="sr-only">Opening hours</caption>
              <tbody>
                {SITE.hours.map((h) => (<tr key={h.days}><th scope="row">{h.days}</th><td>{h.time}</td></tr>))}
              </tbody>
            </table>
            <div className="actions">
              <a href={SITE.phoneHref} className="btn btn-primary"><Phone /> Call {SITE.phone}</a>
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.mapQuery)}`} className="btn btn-ghost" target="_blank" rel="noopener">Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span></a>
            </div>
          </div>
          <div className="map">
            <iframe
              title={`Map showing ${SITE.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`}
            />
          </div>
        </div>
      </section>
    </>
  );
}
