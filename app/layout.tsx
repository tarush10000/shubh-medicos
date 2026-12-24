import type { Metadata, Viewport } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";

// Fraunces with its "soft" axis for headings; DM Sans for everything else.
const display = Fraunces({ subsets: ["latin"], axes: ["SOFT", "opsz"], variable: "--font-display", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: { default: `${SITE.name}, pharmacy in Ajanta Colony, Meerut`, template: `%s | ${SITE.name}` },
  description: `${SITE.name} is the pharmacy at ${SITE.centre}, Meerut. Prescription medicines, OTC essentials, personal care and women's wellness. Search our medicine list and MRPs.`,
};
export const viewport: Viewport = { themeColor: "#2E4A5F" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
