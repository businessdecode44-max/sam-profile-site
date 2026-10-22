import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./profile.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://sam-profile-site.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "Dr. Samuel I. Onwubiko | Global Health Research, Evaluation & Grants",
  description:
    "Global health research, program evaluation, health economics, and grant development across the United States and Africa. Explore career achievements, reporting platforms, and the updated CV.",
  openGraph: {
    title:
      "Dr. Samuel I. Onwubiko | Global Health Research, Evaluation & Grants",
    description:
      "Explore Dr. Sam's work in global health research, competitive grants, program evaluation, and digital public health reporting.",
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
