import fs from "node:fs";
import path from "node:path";
import * as XLSX from "xlsx";

export type Medicine = {
  id: number;
  name: string;
  packing: string;
  company: string;
  mrp: number;
};

/** Drop `ItemList.xls` (or .xlsx) into /data and redeploy – that's all. */
const DATA_DIR = path.join(process.cwd(), "data");
const CANDIDATES = ["ItemList.xls", "ItemList.xlsx", "ItemList.csv"];

const decode = (s: string) =>
  s
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

/** The billing software exports an HTML table with an .xls extension. */
function rowsFromHtml(html: string): string[][] {
  const rows: string[][] = [];
  for (const tr of html.match(/<tr[\s\S]*?<\/tr>/gi) ?? []) {
    const cells = [...tr.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((m) => decode(m[1]));
    if (cells.length) rows.push(cells);
  }
  return rows;
}

function rowsFromWorkbook(buf: Buffer): string[][] {
  const wb = XLSX.read(buf, { type: "buffer" });
  const sheet = wb.Sheets[wb.SheetNames[0]];
  return XLSX.utils
    .sheet_to_json<unknown[]>(sheet, { header: 1, raw: false, defval: "" })
    .map((r) => r.map((c) => String(c ?? "").trim()));
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z]/g, "");

export function loadMedicines(): Medicine[] {
  const file = CANDIDATES.map((f) => path.join(DATA_DIR, f)).find((f) => fs.existsSync(f));
  if (!file) return [];

  const buf = fs.readFileSync(file);
  const head = buf.subarray(0, 512).toString("utf8").trimStart().toLowerCase();
  const rows = head.startsWith("<") ? rowsFromHtml(buf.toString("utf8")) : rowsFromWorkbook(buf);

  // Locate the header row and columns by name so column order doesn't matter.
  const headerIdx = rows.findIndex((r) => r.some((c) => norm(c) === "description"));
  if (headerIdx < 0) return [];
  const header = rows[headerIdx].map(norm);
  const col = (...keys: string[]) => header.findIndex((h) => keys.some((k) => h.includes(k)));
  const iName = col("description", "itemname", "name");
  const iPack = col("packing", "pack");
  const iComp = col("company", "mfg", "manufacturer");
  const iRate = col("srate", "mrp");

  const seen = new Set<string>();
  const out: Medicine[] = [];
  for (const r of rows.slice(headerIdx + 1)) {
    const name = (r[iName] ?? "").trim();
    if (!name) continue;
    const mrp = parseFloat((r[iRate] ?? "").replace(/[^0-9.]/g, ""));
    const packing = (r[iPack] ?? "").trim();
    const company = (r[iComp] ?? "").trim();
    const key = `${name}|${packing}|${company}`.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ id: out.length, name, packing, company, mrp: Number.isFinite(mrp) ? mrp : 0 });
  }
  return out.sort((a, b) => a.name.localeCompare(b.name));
}
