import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sleeping Cats",
  description: "A gallery of sleeping cats",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
