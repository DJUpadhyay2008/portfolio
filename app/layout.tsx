import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dutt Upadhyay | AI Engineer Portfolio",
  description: "Developer portfolio for Dutt Upadhyay, AI Engineer & B.Tech CSE Student. Automatically synchronizes with public GitHub repositories.",
  keywords: ["Dutt Upadhyay", "AI Engineer", "Software Engineer", "Portfolio", "GitHub", "Next.js", "TypeScript"],
  authors: [{ name: "Dutt Upadhyay" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-50 flex flex-col font-sans">
        <Navbar />
        <main className="flex-grow flex flex-col">{children}</main>
      </body>
    </html>
  );
}

