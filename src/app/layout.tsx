import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  metadataBase: new URL("https://vayucreatex.in"),
  title: {
    default: "VAYU createX — Social Media Management, Reels & UGC | Worldwide",
    template: "%s | VAYU createX",
  },
  description:
    "Udyam-registered social media management agency founded by Vikram Singh. Based in India, working worldwide—Reels editing, UGC videos, content strategy & editorial design.",
  keywords: [
    "VAYU createX",
    "Vikram Singh",
    "social media management agency",
    "short-form video editing",
    "UGC videos",
    "Instagram growth",
    "content strategy",
    "India remote marketing agency",
  ],
  openGraph: {
    title: "VAYU createX — Ideas into Impact",
    description:
      "Social media management, short-form Reels editing, UGC videos & editorial graphics for brands worldwide.",
    url: "https://vayucreatex.in",
    siteName: "VAYU createX",
    type: "website",
    images: [{ url: "/images/vayu-logo.png", alt: "VAYU createX logo" }],
  },
  alternates: {
    canonical: "https://vayucreatex.in",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vayucreatex.in/#organization",
      name: "VAYU createX",
      url: "https://vayucreatex.in",
      logo: "https://vayucreatex.in/images/vayu-logo.png",
      description:
        "Udyam-registered remote social media management, short-form Reels editing, UGC video, and editorial graphic design agency founded by Vikram Singh. Based in India, serving brands worldwide.",
      sameAs: ["https://www.instagram.com/vayu_createx"],
      founder: { "@id": "https://vayucreatex.in/#person" },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-78510-67550",
        contactType: "sales",
        areaServed: "Worldwide",
        availableLanguage: ["English", "Hindi"],
      },
    },
    {
      "@type": "Person",
      "@id": "https://vayucreatex.in/#person",
      name: "Vikram Singh",
      jobTitle: "Founder & Social Media Strategist",
      worksFor: { "@id": "https://vayucreatex.in/#organization" },
      image: "https://vayucreatex.in/images/vikram.jpg",
      sameAs: [
        "https://www.instagram.com/vayu_createx",
        "https://www.instagram.com/wicky_rathore",
      ],
    },
    {
      "@type": "Service",
      serviceType: "Social Media Management",
      provider: { "@id": "https://vayucreatex.in/#organization" },
      areaServed: "Worldwide",
      description:
        "End-to-end Instagram management, brand research, content calendars, short-form Reels editing, UGC videos, and editorial carousels.",
    },
    {
      "@type": "WebSite",
      url: "https://vayucreatex.in",
      name: "VAYU createX",
    },
  ],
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
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,700;1,900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="antialiased bg-[#FAF7F2] text-[#111111]">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <FloatingWhatsApp />
        <Footer />
      </body>
    </html>
  );
}
