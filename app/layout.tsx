import type { Metadata } from "next";
import { Syne, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/ui/motion-provider";
const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Naveen — AI & Full-Stack Developer | Digital Atelier",
  description:
    "Portfolio of Naveen, a B.Sc. Artificial Intelligence and Data Science student and AI & Full-Stack Developer building intelligent software products.",
  keywords: [
    "Naveen",
    "AI Developer",
    "Full-Stack Developer",
    "Artificial Intelligence",
    "Data Science",
    "Next.js",
    "TypeScript",
    "FastAPI",
    "Spring Boot",
  ],
  openGraph: {
    title: "Naveen — AI & Full-Stack Developer",
    description:
      "Digital Atelier of Naveen — engineering intelligent, data-driven software products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[var(--bg-obsidian)] text-[var(--text-primary)] antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
