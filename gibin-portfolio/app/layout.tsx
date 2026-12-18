import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gibin M George — Software Engineer",
  description: "Gibin M George — Software Engineer in Denver building enterprise applications with Java, Python, AWS, and AI/ML. U.S. Permanent Resident, open to relocation and forward deployed, backend, cloud, and AI/ML engineering roles.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
