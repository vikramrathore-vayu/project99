import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  metadataBase: new URL("https://vayucreatex.in"),
  title: {
    default: "Vayu Createx | Remote Social Media Marketing & Creative Agency",
    template: "%s | Vayu Createx",
  },
  description:
    "Vayu Createx is a remote social media marketing and creative agency founded by Vikram Singh in Jaipur, India. We specialize in organic Instagram management, high-converting Reels production, content calendars, branding, and Meta Ads.",
  keywords: [
    "Vayu Createx",
    "VayuCreatex",
    "Vikram Singh",
    "social media marketing agency",
    "remote creative agency",
    "Instagram management",
    "Reels production",
    "UGC videos",
    "Meta Ads",
    "Jaipur India marketing agency",
  ],
  openGraph: {
    title: "Vayu Createx | Remote Social Media Marketing & Creative Agency",
    description:
      "Vayu Createx is a remote social media marketing and creative agency founded by Vikram Singh in Jaipur, India. Organic Instagram management, Reels production, UGC, branding & Meta Ads.",
    url: "https://vayucreatex.in/",
    siteName: "Vayu Createx",
    type: "website",
    images: [{ url: "/images/vayu-logo.png", alt: "Vayu Createx logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vayu Createx | Remote Social Media Marketing & Creative Agency",
    description:
      "Founded by Vikram Singh in Jaipur, India. Remote social media management, Reels, UGC, branding & Meta Ads for brands worldwide.",
    images: ["/images/vayu-logo.png"],
  },
  alternates: {
    canonical: "https://vayucreatex.in/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vayucreatex.in/#organization",
      name: "Vayu Createx",
      alternateName: ["VayuCreatex", "Vayu Digital", "Vayu Marketing"],
      url: "https://vayucreatex.in",
      logo: "https://vayucreatex.in/images/vayu-logo.png",
      founder: { "@id": "https://vayucreatex.in/#person" },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jaipur",
        addressRegion: "Rajasthan",
        addressCountry: "IN",
      },
      description:
        "Vayu Createx is an Udyam-registered remote social media marketing and creative agency offering organic Instagram management, content calendars, Reels production, UGC videos, branding, graphics, and Meta Ads for brands worldwide.",
      serviceType: [
        "Social Media Marketing",
        "Instagram Management",
        "Reels Production",
        "UGC Videos",
        "Meta Ads",
        "Content Strategy",
        "Branding and Graphic Design",
      ],
      sameAs: ["https://www.instagram.com/vayu_createx"],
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
      name: "Vayu Createx",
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
