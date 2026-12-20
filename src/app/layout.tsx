import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "VAYU createX — Social Media Management, Reels & UGC | Worldwide",
  description:
    "Social media management, short-form Reels editing, UGC videos, and editorial graphic design by Vikram Singh. Based in India, working with brands worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,700;1,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#FAF5EE] text-[#111111]">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <FloatingWhatsApp />
        <Footer />
      </body>
    </html>
  );
}
