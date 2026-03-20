import type { Metadata } from "next";
import { Inter, Permanent_Marker, Space_Grotesk } from "next/font/google";
import "./globals.css";

import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["700"],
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${permanentMarker.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[color:var(--bg)] text-[color:var(--text)] font-sans">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
