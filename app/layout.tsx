import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "Dr. Samuel I. Onwubiko | Public Health, Health Economics & Financial Literacy",
  description:
    "Public health evaluation, health economics, outcome measurement, dashboards, and financial literacy as preventive health.",
  openGraph: {
    title:
      "Dr. Samuel I. Onwubiko | Public Health, Health Economics & Financial Literacy",
    description:
      "A profile and evidence portfolio for public health evaluation, health economics, dashboards, and financial literacy as preventive health.",
    type: "website",
    images: ["/images/sam-onwubiko.jpg"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
