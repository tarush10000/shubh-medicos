import type { Metadata } from "next";
import { loadMedicines } from "@/lib/medicines";
import MedicineList from "@/components/MedicineList";

export const metadata: Metadata = {
  title: "Medicine list",
  description: "Search Shubh Medicos' medicine list by name or company and check the MRP.",
};

export default function MedicinesPage() {
  const items = loadMedicines().map((m) => [m.name, m.packing, m.company, m.mrp] as const);
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <span className="eyebrow">Catalogue</span>
          <h1>Medicine list</h1>
          <p>Search by medicine or company name. Showing name, packing, company and MRP.</p>
        </div>
      </div>
      <MedicineList items={items as unknown as [string, string, string, number][]} />
    </>
  );
}
