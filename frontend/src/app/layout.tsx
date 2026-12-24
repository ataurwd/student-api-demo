import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Form — Next.js + Express Demo",
  description: "Simple Next.js form demonstrating GET and POST API calls",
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
