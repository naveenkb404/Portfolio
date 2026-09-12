import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Naveen | AI & Full-Stack Developer",
  description:
    "Portfolio of Naveen — an AI and full-stack developer building intelligent software products.",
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