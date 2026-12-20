import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/public-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "People's Choice · Founders League Awards 2026",
  description: "Back one founder for the only Founders League award decided by the public. Demo build with fictional nominees.",
  openGraph: { title: "People's Choice · Founders League Awards 2026", description: "Twelve founders, one public vote." },
};

export const viewport: Viewport = { themeColor: "#eef2ee", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
