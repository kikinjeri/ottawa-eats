import type { Metadata } from "next";
import "./globals.css";
import "../styles/sections.css";
import Navbar from "./(sections)/Navbar";

export const metadata: Metadata = {
  title: "Ottawa-Eats",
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
      <body
        className="min-h-screen antialiased"
        style={{
          background: "var(--background)",
          color: "var(--foreground)",
        }}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
