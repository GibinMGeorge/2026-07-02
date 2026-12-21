import type { Metadata } from "next";
import "./globals.css";

// Set SITE_URL at build time for a custom domain or a host outside Vercel.
const deploymentHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const siteUrl = process.env.SITE_URL || (deploymentHost
  ? `https://${deploymentHost}`
  : `http://127.0.0.1:${process.env.PORT || 3000}`);
const title = "Gibin M George — Software Engineer";
const summary = "Explore my work in backend engineering, cloud infrastructure, and applied AI, from enterprise Java services to machine learning on AWS.";
const preview = {
  url: "/gibin-m-george.jpg",
  width: 1200,
  height: 630,
  alt: "Gibin M George, Software Engineer, illustrated in headphones at his laptop",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  openGraph: {
    type: "website",
    url: "/",
    title,
    description: summary,
    images: [preview],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: summary,
    images: [preview],
  },
  description: "Gibin M George — Software Engineer in Denver building enterprise applications with Java, Python, AWS, and AI/ML. U.S. Permanent Resident, open to relocation and forward deployed, backend, cloud, and AI/ML engineering roles.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
