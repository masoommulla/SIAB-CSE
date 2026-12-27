import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import StructuredData from "@/components/StructuredData";
import Analytics from "@/components/Analytics";
import { OG_IMAGE_PATH, SITE_NAME, SITE_URL } from "@/lib/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SIAB KLECET 2026 | Startup in a Box — SIABCSE, KLECET Chikodi",
    template: "%s | SIAB KLECET 2026",
  },
  description:
    "Official site of SIAB KLECET (Startup in a Box 2026 / SIABCSE) by C-TEC & Coding Club, CSE, KLECET Chikodi. View winners, decks, schedule & details.",
  keywords: [
    "SIAB KLECET",
    "SIAB",
    "SIABCSE",
    "SIAB CSE",
    "KLECET",
    "KLECET Chikodi",
    "Startup in a Box",
    "Startup in a Box 2026",
    "Startup in a Box KLECET",
    "KLE College of Engineering and Technology Chikodi",
    "Coding Club KLECET",
    "C-TEC KLECET",
    "KLECET hackathon 2026",
    "KLECET CSE event",
    "Chikodi innovation challenge",
    "SIAB winners",
  ],
  authors: [
    {
      name: "C-TEC & Coding Club, Department of CSE, KLECET Chikodi",
      url: SITE_URL,
    },
  ],
  creator: "Coding Club KLECET CSE",
  publisher: "KLE College of Engineering and Technology, Chikodi",
  category: "education",
  applicationName: SITE_NAME,
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      "x-default": "/",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "SIAB KLECET 2026 | Startup in a Box — SIABCSE, KLECET Chikodi",
    description:
      "One Problem. One Team. One Startup. Explore winners, presentations, schedule, and tracks from SIAB KLECET (Startup in a Box 2026) by C-TEC & Coding Club, Department of CSE, KLE CET Chikodi.",
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: "SIAB KLECET 2026 — Startup in a Box by C-TEC & Coding Club, KLE College of Engineering and Technology Chikodi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SIAB KLECET 2026 | Startup in a Box — SIABCSE",
    description:
      "Official hub for SIAB KLECET (Startup in a Box 2026), organized by C-TEC & Coding Club, Dept. of CSE at KLECET Chikodi. View winners, decks, schedule & domains.",
    images: [OG_IMAGE_PATH],
  },
  icons: {
    icon: [{ url: "/images/klecetlogo.jpg", type: "image/jpeg" }],
    apple: [{ url: "/images/klecetlogo.jpg" }],
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      "CUjl8TrQyDyYaYmmGKNbUZaytBmfk318kDBKGhmcZyk",
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Audiowide&family=Bricolage+Grotesque:opsz,wght@12..96,200..800&family=Frijole&family=Instrument+Sans:ital,wdth,wght@0,75..150,400..700;1,75..150,400..700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (sessionStorage.getItem('startup_intro_shown') !== 'true') {
                  document.documentElement.classList.add('loading-intro');
                }
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body className="font-body bg-white text-black min-h-screen selection:bg-black selection:text-white antialiased">
        <StructuredData />
        <SmoothScroll />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
