import type { Metadata, Viewport } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: { default: `${SITE.name} · Pharmacy in Ajanta Colony, Meerut`, template: `%s · ${SITE.name}` },
  description: `${SITE.name} – pharmacy at Dr. Anjali's Women Wellness Centre, Meerut. Prescription medicines, OTC essentials, personal care and wellness. Browse our medicine list.`,
  icons: { icon: "/icon.svg" },
};
export const viewport: Viewport = { themeColor: "#fefae0" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
