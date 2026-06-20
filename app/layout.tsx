import type { Metadata } from "next";
import { Preloader } from "@/components/preloader";
import { profile } from "@/data/resume";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} — Computer Engineering Student`,
  description: profile.tagline,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" style={{ ["--font-display" as any]: "'Arial', sans-serif", ["--font-body" as any]: "'Arial', sans-serif", ["--font-mono" as any]: "'Courier New', monospace" }}>
      <body className="relative min-h-screen overflow-x-hidden bg-void font-body text-ink">
        <Preloader />
        {children}
      </body>
    </html>
  );
}
