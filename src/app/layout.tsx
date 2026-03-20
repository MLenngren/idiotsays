import type { Metadata } from "next";
import { DM_Mono, DM_Sans, Instrument_Serif, Permanent_Marker } from "next/font/google";
import "./globals.css";

import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: ["300", "400", "500"],
  display: "swap",
});

const permanentMarker = Permanent_Marker({
  subsets: ["latin"],
  variable: "--font-marker",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://idiotsays.com"),
  title: {
    default: "idiot says",
    template: "%s · idiot says",
  },
  description:
    "A charmingly unhinged comedy platform. Tools, submissions, and satirical takes — polished, slightly edgy, and very online.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "idiot says",
    description:
      "Where bad decisions become great content. Tools, submissions, and satirical takes — polished, slightly edgy, and very online.",
    url: "/",
    siteName: "idiot says",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "idiot says",
    description:
      "Where bad decisions become great content. Tools, submissions, and satirical takes — polished, slightly edgy, and very online.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${dmSans.variable} ${dmMono.variable} ${permanentMarker.variable} h-full scroll-smooth antialiased`}
    >
      <body
        id="top"
        className="min-h-full flex flex-col bg-[color:var(--bg)] text-[color:var(--text)] font-sans"
      >
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
