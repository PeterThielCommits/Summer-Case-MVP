import type { Metadata, Viewport } from "next";
import "@fontsource-variable/montserrat";
import "@fontsource-variable/montserrat/wght-italic.css";
import "@fontsource-variable/onest";
import { LangProvider } from "@/components/LangProvider";
import "./globals.css";
import "./features.css";

export const metadata: Metadata = {
  title: "People's Choice · Founders League Awards 2026",
  description: "Голосование сообщества Founders League Awards 2026: двенадцать основателей, один голос. Демо-версия с вымышленными номинантами.",
  openGraph: { title: "People's Choice · Founders League Awards 2026", description: "Twelve founders, one community vote." },
};

export const viewport: Viewport = { themeColor: "#030814", colorScheme: "dark", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body><LangProvider>{children}</LangProvider></body>
    </html>
  );
}
