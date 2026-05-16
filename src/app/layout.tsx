import type { Metadata } from "next";

import { SiteShell } from "@/components/layout/site-shell";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.legalName, url: siteConfig.url }],
  category: "Branding",
  creator: siteConfig.legalName,
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  openGraph: {
    title: `${siteConfig.name} | Design Studio`,
    description: siteConfig.description,
    locale: "es_PE",
    siteName: siteConfig.name,
    type: "website",
    url: "/",
  },
  publisher: siteConfig.legalName,
  robots: {
    follow: true,
    index: true,
  },
  title: {
    default: `${siteConfig.name} | Design Studio`,
    template: `%s | ${siteConfig.name}`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Design Studio`,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="bg-black" lang={siteConfig.defaultLocale}>
      <body className="min-h-screen bg-black font-sans text-zinc-50 antialiased selection:bg-zinc-50 selection:text-black">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
