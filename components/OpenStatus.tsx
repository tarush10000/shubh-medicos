"use client";
import { useEffect, useState } from "react";

/** Open Mon–Sat 9:00–18:30 IST. Computed in the browser so it's always current. */
function compute(): { open: boolean; text: string } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = get("weekday");
  const mins = (parseInt(get("hour")) % 24) * 60 + parseInt(get("minute"));
  const isSun = day === "Sun";
  if (!isSun && mins >= 540 && mins < 1110) return { open: true, text: "Open now, until 6:30 pm" };
  if (!isSun && mins < 540) return { open: false, text: "Closed now. Opens at 9:00 am" };
  if (day === "Sat" || isSun) return { open: false, text: "Closed now. Opens Monday at 9:00 am" };
  return { open: false, text: "Closed now. Opens tomorrow at 9:00 am" };
}

export default function OpenStatus() {
  const [s, setS] = useState<{ open: boolean; text: string } | null>(null);
  useEffect(() => setS(compute()), []);
  if (!s) return <span className="status" style={{ visibility: "hidden" }}>&nbsp;</span>;
  return (
    <span className="status">
      <span className={`dot ${s.open ? "" : "closed"}`} />
      {s.text}
    </span>
  );
}
