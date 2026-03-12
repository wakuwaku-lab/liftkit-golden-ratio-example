import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LiftKit Golden Ratio Example",
  description: "A Next.js UI framework based on the golden ratio (φ ≈ 1.618)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
