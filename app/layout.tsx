import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Lexend, Manrope } from "next/font/google";

import { SiteBehaviour } from "@/components/Interactions";
import { site } from "@/site.config";

import "./globals.css";

const display = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });
const logotype = Lexend({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-logo" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ideas into working digital products`, template: `%s · ${site.shortName}` },
  description: site.description,
  applicationName: site.shortName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name}`,
    description: site.description,
    locale: "en_NG",
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0E0B0C",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: { readonly children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${logotype.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="progress" aria-hidden="true" />
        <div className="spotlight" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />
        {children}
        <SiteBehaviour />
      </body>
    </html>
  );
}
