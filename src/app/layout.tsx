import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";

// Same type as the app: Instrument Serif for display moments, Geist for
// everything you read and tap.
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const description =
  "The network for instructors, studios, and everyone in between. Join the OnCue waitlist.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "https://oncuefit.com"),
  title: "OnCue · For the people behind fitness",
  description,
  openGraph: {
    title: "OnCue · For the people behind fitness",
    description,
    siteName: "OnCue",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "OnCue" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#F3F0E9",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${geist.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
