import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// next/font downloads the font at build time and serves it from your own
// server, so visitors' browsers never contact Google. This is good for
// privacy and performance. Phase 2 will finalize our font choices.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Metadata becomes the <title> and description in the page <head>.
// Placeholder text for now; we will improve it in the SEO phase.
export const metadata: Metadata = {
  title: "Sugam | Full-Stack Developer",
  description: "Personal portfolio of Sugam (under construction).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}