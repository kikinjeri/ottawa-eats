import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OttawaEats",
  description:
    "Discover dishes, restaurants, markets, and ingredients in Ottawa.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased bg-[var(--color-bg)] text-[var(--color-text)]">
        {children}
      </body>
    </html>
  );
}
