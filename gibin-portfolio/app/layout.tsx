import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gibin M George — Software Engineer",
  description: "Software engineer building scalable enterprise applications, backend systems, and cloud-powered AI solutions.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
