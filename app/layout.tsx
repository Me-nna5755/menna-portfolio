
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mennatullah Ahmed | Full-Stack Software Developer",
  description:
    "Full-Stack Software Developer specializing in React.js, Next.js, Node.js, TypeScript, and AI-powered automation.",
  openGraph: {
    title: "Mennatullah Ahmed | Full-Stack Software Developer",
    description:
      "Building modern web applications and intelligent digital experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
