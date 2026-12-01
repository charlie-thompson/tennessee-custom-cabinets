import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import MobileCtaBar from "@/components/MobileCtaBar";
import JsonLd from "@/components/JsonLd";
import Tracking from "@/components/Tracking";
import { localBusinessJsonLd } from "@/lib/business";

export const metadata: Metadata = {
  title: {
    default: "Luxury Custom Cabinets | Franklin, Leiper's Fork, Brentwood",
    template: "%s | Tennessee Custom Cabinets",
  },
  description:
    "Amish-built, all-wood luxury custom cabinets for Franklin, Leiper's Fork, Brentwood and Williamson County homes. Inset, furniture-grade, made in the USA.",
  keywords: [
    "luxury custom cabinets Franklin TN",
    "custom cabinets Franklin TN",
    "custom cabinets Brentwood TN",
    "custom cabinets Leiper's Fork",
    "Amish custom cabinets Williamson County",
    "Amish custom cabinets Nashville",
    "luxury custom cabinets Nashville",
    "inset cabinets Franklin TN",
    "all-wood custom cabinetry Middle Tennessee",
  ],
  authors: [{ name: "Tennessee Custom Cabinets" }],
  creator: "Tennessee Custom Cabinets",
  metadataBase: new URL("https://tennesseecustomcabinets.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Tennessee Custom Cabinets",
    title: "Luxury Custom Cabinets | Franklin, Leiper's Fork, Brentwood",
    description:
      "Amish-built, all-wood luxury custom cabinets for Franklin, Leiper's Fork, Brentwood and Williamson County homes.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Luxury Custom Cabinets | Franklin, Leiper's Fork, Brentwood",
    description:
      "Amish-built, all-wood luxury custom cabinets for Franklin, Leiper's Fork, Brentwood and Williamson County homes.",
  },
  icons: {
    // Square TCC icon for Google results and browser tabs (Google requires square).
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    // Phone home-screen icon keeps the wood-sign logo.
    apple: "/TN-custom-cabinets-logo.PNG",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Tracking />
        <JsonLd data={localBusinessJsonLd()} />
        <Nav />
        {children}
        <Footer />
        <MobileCtaBar />
      </body>
    </html>
  );
}
