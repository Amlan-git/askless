import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Askless - Turn customer messages into a clean FAQ page",
  description: "AI-powered tool that converts messy customer messages into a clean, structured FAQ document.",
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

