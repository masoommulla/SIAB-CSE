import type { Metadata } from "next";
import { OG_IMAGE_PATH, SITE_LAST_UPDATED, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Winners — Grind, We-nnovate & Gesture Control",
  description:
    "Official winners of SIAB KLECET 2026 (SIABCSE): 1st Grind (SIB-033), 2nd We-nnovate (SIB-016) & 3rd Gesture Control. View details & download PPT decks.",
  alternates: {
    canonical: "/winners",
  },
  openGraph: {
    title: "SIAB KLECET 2026 Winners | Startup in a Box (SIABCSE)",
    description:
      "Meet the top 3 winning teams of SIAB KLECET 2026 — Grind (SIB-033), We-nnovate (SIB-016), and Gesture Control — with project details, tech stacks, and downloadable PPTX decks.",
    url: `${SITE_URL}/winners`,
    images: [{ url: OG_IMAGE_PATH, alt: "SIAB KLECET 2026 Winners" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SIAB KLECET 2026 Winners | Startup in a Box",
    description:
      "Meet the top 3 winning teams of SIAB KLECET 2026 and download their presentation decks.",
    images: [OG_IMAGE_PATH],
  },
};

const winnersSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/winners#webpage`,
      url: `${SITE_URL}/winners`,
      name: "Winners — SIAB KLECET 2026 (Startup in a Box / SIABCSE)",
      description:
        "Official winning teams and presentation decks from SIAB KLECET 2026 at KLE College of Engineering and Technology, Chikodi.",
      inLanguage: "en-IN",
      dateModified: SITE_LAST_UPDATED,
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Winners",
          item: `${SITE_URL}/winners`,
        },
      ],
    },
    {
      "@type": "ItemList",
      name: "SIAB KLECET 2026 Top 3 Winning Teams",
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      numberOfItems: 3,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Grind (SIB-033) — Franchise Micro-Cold Storage Network & Crate-Level Booking Platform",
          url: `${SITE_URL}/winners/1st_rank.pptx`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "We-nnovate (SIB-016) — LifeLine LoRaVo Off-Grid LoRa Push-to-Talk Emergency Voice Device",
          url: `${SITE_URL}/winners/2nd_rank.pptx`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Wireless Finger Gesture Controlled Device",
          url: `${SITE_URL}/winners/3rd_rank.pptx`,
        },
      ],
    },
  ],
};

export default function WinnersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(winnersSchema) }}
      />
      {children}
    </>
  );
}
