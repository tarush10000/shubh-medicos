"use client";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { Search } from "./Icons";
import { SITE } from "@/lib/site";

type Row = [name: string, packing: string, company: string, mrp: number];
type Sort = "name" | "company" | "price-asc" | "price-desc";
const PAGE = 50;
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const fmt = new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function Hi({ text, terms }: { text: string; terms: string[] }) {
  if (!terms.length) return <>{text}</>;
  const re = new RegExp(`(${terms.map(esc).join("|")})`, "ig");
  return (
    <>
      {text.split(re).map((part, i) =>
        i % 2 ? <mark key={i}>{part}</mark> : <span key={i}>{part}</span>
      )}
    </>
  );
}

export default function MedicineList({ items }: { items: Row[] }) {
  const [q, setQ] = useState("");
  const [company, setCompany] = useState("");
  const [letter, setLetter] = useState("");
  const [sort, setSort] = useState<Sort>("name");
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  const dq = useDeferredValue(q);

  const companies = useMemo(
    () => [...new Set(items.map((i) => i[2]).filter(Boolean))].sort((a, b) => a.localeCompare(b)),
    [items]
  );
  const available = useMemo(() => new Set(items.map((i) => i[0][0]?.toUpperCase())), [items]);

  const terms = useMemo(() => dq.toLowerCase().split(/\s+/).filter(Boolean), [dq]);

  const filtered = useMemo(() => {
    const out = items.filter(([name, , comp]) => {
      if (company && comp !== company) return false;
      if (letter) {
        const c = name[0]?.toUpperCase() ?? "";
        if (letter === "#" ? /[A-Z]/.test(c) : c !== letter) return false;
      }
      if (!terms.length) return true;
      const hay = `${name} ${comp}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
    const s = [...out];
    if (sort === "company") s.sort((a, b) => a[2].localeCompare(b[2]) || a[0].localeCompare(b[0]));
    else if (sort === "price-asc") s.sort((a, b) => a[3] - b[3]);
    else if (sort === "price-desc") s.sort((a, b) => b[3] - a[3]);
    return s;
  }, [items, company, letter, terms, sort]);

  useEffect(() => setPage(1), [dq, company, letter, sort]);

  // Arriving from the home-page search box: /medicines?q=...
  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("q");
    if (initial) setQ(initial);
  }, []);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const view = filtered.slice((page - 1) * PAGE, page * PAGE);
  const active = !!(q || company || letter);
  const reset = () => { setQ(""); setCompany(""); setLetter(""); };
  const go = (p: number) => { setPage(p); top.current?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); };

  // compact page number list: 1 … 4 5 [6] 7 8 … 20
  const nums = useMemo(() => {
    const set = new Set([1, pages, page - 1, page, page + 1]);
    const arr = [...set].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
    const out: (number | "…")[] = [];
    arr.forEach((n, i) => { if (i && n - arr[i - 1] > 1) out.push("…"); out.push(n); });
    return out;
  }, [page, pages]);

  const sortBtn = (label: string, asc: Sort, desc: Sort, cls = "") => (
    <th className={cls} aria-sort={sort === asc ? "ascending" : sort === desc ? "descending" : "none"}>
      <button onClick={() => setSort(sort === asc ? desc : asc)}>
        {label} <span aria-hidden>{sort === asc ? "↑" : sort === desc ? "↓" : ""}</span>
      </button>
    </th>
  );

  return (
    <>
      <div className="toolbar">
        <div className="wrap">
          <div className="controls">
            <label className="field">
              <span className="sr-only">Search medicines</span>
              <Search />
              <input
                className="input"
                type="search"
                placeholder="Medicine or company name"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                autoComplete="off"
              />
              {q && <button className="clear" onClick={() => setQ("")} aria-label="Clear search">✕</button>}
            </label>
            <select className="select" aria-label="Filter by company" value={company} onChange={(e) => setCompany(e.target.value)}>
              <option value="">All companies</option>
              {companies.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select className="select" aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="name">Name, A to Z</option>
              <option value="company">Company, A to Z</option>
              <option value="price-asc">MRP, lowest first</option>
              <option value="price-desc">MRP, highest first</option>
            </select>
          </div>
          <div className="letters" role="group" aria-label="Browse by letter">
            <button className={`letter ${letter === "" ? "on" : ""}`} onClick={() => setLetter("")}>All</button>
            {LETTERS.map((l) => (
              <button key={l} className={`letter ${letter === l ? "on" : ""}`} disabled={!available.has(l)} onClick={() => setLetter(letter === l ? "" : l)}>{l}</button>
            ))}
            <button className={`letter ${letter === "#" ? "on" : ""}`} onClick={() => setLetter(letter === "#" ? "" : "#")}>0–9</button>
          </div>
        </div>
      </div>

      <div className="wrap" ref={top} style={{ scrollMarginTop: 200 }}>
        <div className="meta" aria-live="polite">
          <span>
            {filtered.length === items.length
              ? `${items.length.toLocaleString("en-IN")} medicines`
              : `${filtered.length.toLocaleString("en-IN")} of ${items.length.toLocaleString("en-IN")} medicines`}
          </span>
          {active && <button onClick={reset}>Clear all filters</button>}
        </div>

        <div className="table-wrap">
          {view.length ? (
            <table className="list">
              <thead>
                <tr>
                  {sortBtn("Medicine", "name", "name")}
                  <th>Packing</th>
                  {sortBtn("Company", "company", "company")}
                  {sortBtn("MRP", "price-asc", "price-desc", "num")}
                </tr>
              </thead>
              <tbody>
                {view.map(([name, packing, comp, mrp], i) => (
                  <tr key={`${page}-${i}`}>
                    <td className="name"><Hi text={name} terms={terms} /></td>
                    <td className="pack">{packing || "—"}</td>
                    <td className="comp"><Hi text={comp || "—"} terms={terms} /></td>
                    <td className="num">{mrp > 0 ? <><small>₹</small>{fmt.format(mrp)}</> : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="empty">
              <h3>No medicines found</h3>
              <p>Try another spelling, or search by the salt name. If it isn&apos;t listed, call us. We can often arrange it within a day.</p>
              <button className="btn btn-ghost" onClick={reset}>Clear filters</button>
            </div>
          )}
        </div>

        {pages > 1 && (
          <nav className="pager" aria-label="Pagination">
            <button disabled={page === 1} onClick={() => go(page - 1)}>Previous</button>
            {nums.map((n, i) =>
              n === "…" ? <span key={`e${i}`}>…</span> : (
                <button key={n} className={n === page ? "on" : ""} onClick={() => go(n)} aria-current={n === page ? "page" : undefined}>{n}</button>
              )
            )}
            <button disabled={page === pages} onClick={() => go(page + 1)}>Next</button>
          </nav>
        )}

        <p className="note">
          Prices shown are MRP and can change with new stock. This list doesn&apos;t show what&apos;s on the shelf today,
          so call <a href={SITE.phoneHref}>{SITE.phone}</a> to check. Prescription medicines are dispensed only against a valid prescription.
        </p>
      </div>
    </>
  );
}
