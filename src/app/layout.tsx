import type { Metadata, Viewport } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import { person, siteUrl } from "@/data/site";
import "./globals.css";
import "./visuals.css";

const display = Funnel_Display({ subsets: ["latin"], variable: "--font-display" });
const sans = Funnel_Sans({ subsets: ["latin"], variable: "--font-sans" });

const title = `${person.name} | ${person.role}, React and Next.js`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: person.description,
  alternates: { canonical: "/" },
  openGraph: { title, description: person.description, url: "/", type: "website", siteName: person.name },
  twitter: { card: "summary_large_image", title, description: person.description },
};

export const viewport: Viewport = { themeColor: "#2340c8", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
