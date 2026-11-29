/**
 * Regulatory registrations shown on the site.
 * PDFs live in /public/documents and thumbnails in /public/documents/thumbs (same slug, .jpg).
 * To renew a certificate: replace the PDF + thumbnail and edit the details below.
 */
export type Credential = {
  slug: string;
  title: string;
  short: string; // label used in compact displays
  number: string;
  numberLabel: string;
  authority: string;
  issued?: string;
  validity?: string;
  note?: string;
  highlight?: boolean; // show the number on the home page / footer
};

export const CREDENTIALS: Credential[] = [
  {
    slug: "drug-retail-licence",
    title: "Drug Retail Sale Licence (Form 21)",
    short: "Drug Licence No.",
    numberLabel: "Licence No.",
    number: "RLF21UP2025012528",
    authority: "Food Safety & Drug Administration, Government of Uttar Pradesh",
    issued: "07 June 2025",
    validity: "Perpetual, subject to periodic compliance assessment",
    note: "Retail sale of drugs under Schedules C and C(1), excluding Schedule X. Registered pharmacist in charge: Mr. Muntezir (D.Pharma).",
    highlight: true,
  },
  {
    slug: "gst-registration-certificate",
    title: "GST Registration Certificate",
    short: "GSTIN",
    numberLabel: "GSTIN",
    number: "09AEGPA3143L1ZM",
    authority: "Goods and Services Tax, Government of India",
    issued: "23 June 2025",
    validity: "Not applicable (regular registration)",
    highlight: true,
  },
  {
    slug: "fssai-registration-certificate",
    title: "FSSAI Registration Certificate",
    short: "FSSAI Reg. No.",
    numberLabel: "Registration No.",
    number: "22725678000125",
    authority: "Food Safety and Standards Authority of India",
    issued: "15 June 2025",
    validity: "Valid up to 14 June 2030",
    note: "Registration under the FSS Act, 2006 – retail of food products.",
    highlight: true,
  },
  {
    slug: "fssai-application-receipt",
    title: "FSSAI Application Receipt (FoSCoS)",
    short: "FSSAI receipt",
    numberLabel: "Reference No.",
    number: "30250609120337349",
    authority: "Food Safety Compliance System (FoSCoS), FSSAI",
    issued: "09 June 2025",
  },
];

export const docUrl = (slug: string) => `/documents/${slug}.pdf`;
export const thumbUrl = (slug: string) => `/documents/thumbs/${slug}.jpg`;
