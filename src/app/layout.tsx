import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://anurag-devs.vercel.app";
const OG_IMAGE = `${SITE_URL}/og-preview.png`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Anurag Bardhan — Blockchain Developer & Builder",
  description:
    "Portfolio of Anurag Bardhan — Computer Science student, full-stack developer, blockchain builder and AI enthusiast.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Anurag Bardhan — Portfolio",
    title: "Anurag Bardhan — Blockchain Developer & Builder",
    description:
      "Portfolio of Anurag Bardhan — Computer Science student, full-stack developer, blockchain builder and AI enthusiast.",
    locale: "en_US",
    images: [
      {
        url: OG_IMAGE,
        width: 1917,
        height: 897,
        alt: "Anurag Bardhan — Blockchain Developer & Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anurag Bardhan — Blockchain Developer & Builder",
    description:
      "Portfolio of Anurag Bardhan — Computer Science student, full-stack developer, blockchain builder and AI enthusiast.",
    creator: "@Anuragg2710",
    site: "@Anuragg2710",
    images: [
      {
        url: OG_IMAGE,
        width: 1917,
        height: 897,
        alt: "Anurag Bardhan — Blockchain Developer & Builder",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#080a0d",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
