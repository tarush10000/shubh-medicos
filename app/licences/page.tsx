import type { Metadata } from "next";
import Image from "next/image";
import { CREDENTIALS, docUrl, thumbUrl } from "@/lib/documents";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Licences & certificates",
  description: `Official drug licence, GST and FSSAI registrations of ${SITE.name}, available to view and download.`,
};

export default function LicencesPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>Licences and certificates</h1>
          <p>
            {SITE.name} operates under the registrations below. Open or download any original document to check it.
          </p>
        </div>
      </div>

      <section className="block block-tight">
        <div className="wrap">
          <div className="docs">
            {CREDENTIALS.map((c) => (
              <article className="doc" key={c.slug}>
                <a className="doc-thumb" href={docUrl(c.slug)} target="_blank" rel="noopener" aria-label={`View ${c.title} (PDF, opens in a new tab)`}>
                  <Image src={thumbUrl(c.slug)} alt={`${c.title} preview`} width={400} height={560} sizes="(max-width: 700px) 90vw, 260px" />
                </a>
                <div className="doc-body">
                  <h2>{c.title}</h2>
                  <div className="doc-num">
                    <span>{c.numberLabel}</span>
                    <strong>{c.number}</strong>
                  </div>
                  <dl>
                    <dt>Issued by</dt><dd>{c.authority}</dd>
                    {c.issued && (<><dt>Issued on</dt><dd>{c.issued}</dd></>)}
                    {c.validity && (<><dt>Validity</dt><dd>{c.validity}</dd></>)}
                  </dl>
                  {c.note && <p className="doc-note">{c.note}</p>}
                  <div className="doc-actions">
                    <a className="btn btn-primary" href={docUrl(c.slug)} target="_blank" rel="noopener">View PDF<span className="sr-only"> of {c.title}, opens in a new tab</span></a>
                    <a className="btn btn-ghost" href={docUrl(c.slug)} download>Download<span className="sr-only"> {c.title}</span></a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="note">
            Premises: {SITE.address}. For any query regarding these documents, call {SITE.phone}.
          </p>
        </div>
      </section>
    </>
  );
}
