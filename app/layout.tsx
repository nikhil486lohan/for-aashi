import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "For Aashi",
  description: "A peaceful story of love, growth, regret, and hope."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
