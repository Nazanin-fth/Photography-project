import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../styles/global.css";

export const metadata: Metadata = {
  title: "Ali Fatahi | Photographer",
  description: "A modern black-and-white photography portfolio built with Next.js.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}