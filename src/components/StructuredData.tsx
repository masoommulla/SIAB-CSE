import { OG_IMAGE_PATH, SITE_LAST_UPDATED, SITE_NAME, SITE_URL } from "@/lib/site";

export default function StructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        alternateName: [
          "SIAB",
          "SIABCSE",
          "SIAB CSE",
          "SIAB KLECET",
          "Startup in a Box",
          "Startup in a Box 2026",
        ],
        url: `${SITE_URL}/`,
        inLanguage: "en-IN",
        description:
          "Official website of SIAB KLECET (Startup in a Box 2026 / SIABCSE), hosted by C-TEC & Coding Club, Department of CSE at KLE College of Engineering and Technology, Chikodi.",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "CollegeOrUniversity",
        "@id": `${SITE_URL}/#institution`,
        name: "KLE College of Engineering and Technology, Chikodi",
        alternateName: ["KLECET", "KLE CET Chikodi", "KLECET Chikodi"],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Chikodi",
          addressRegion: "Karnataka",
          postalCode: "591201",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 16.4258,
          longitude: 74.5986,
        },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "C-TEC & Coding Club — Department of CSE, KLECET Chikodi",
        alternateName: ["Coding Club KLECET", "C-TEC KLECET", "SIABCSE"],
        url: `${SITE_URL}/`,
        sameAs: ["https://github.com/masoommulla/siabcse"],
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/cclublogo.png`,
        },
        parentOrganization: {
          "@id": `${SITE_URL}/#institution`,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Chikodi",
          addressRegion: "Karnataka",
          postalCode: "591201",
          addressCountry: "IN",
        },
      },
      {
        "@type": "Event",
        "@id": `${SITE_URL}/#event`,
        name: "SIAB KLECET 2026 — Startup in a Box",
        alternateName: ["SIAB", "SIABCSE", "Startup in a Box 2026"],
        description:
          "A one-day innovation and entrepreneurship challenge hosted by C-TEC & Coding Club, Department of CSE at KLE College of Engineering and Technology (KLECET), Chikodi. Teams transform real-world problems into startup concepts, prototypes, and pitches for a ₹15,000+ prize pool.",
        startDate: "2026-11-26T09:00:00+05:30",
        endDate: "2026-11-26T19:00:00+05:30",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        image: [`${SITE_URL}${OG_IMAGE_PATH}`],
        url: `${SITE_URL}/`,
        location: {
          "@type": "Place",
          name: "Department of CSE, KLE College of Engineering and Technology (KLECET)",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Department of Computer Science & Engineering, KLECET",
            addressLocality: "Chikodi",
            addressRegion: "Karnataka",
            postalCode: "591201",
            addressCountry: "IN",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 16.4258,
            longitude: 74.5986,
          },
        },
        organizer: {
          "@id": `${SITE_URL}/#organization`,
        },
        offers: {
          "@type": "Offer",
          url: `${SITE_URL}/closed`,
          price: "150",
          priceCurrency: "INR",
          availability: "https://schema.org/SoldOut",
          validFrom: "2026-11-01T00:00:00+05:30",
        },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: "SIAB KLECET 2026 | Startup in a Box — SIABCSE, KLECET Chikodi",
        description:
          "Official website of SIAB KLECET (Startup in a Box 2026 / SIABCSE), hosted by C-TEC & Coding Club, Department of CSE at KLE College of Engineering and Technology, Chikodi.",
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#event` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}${OG_IMAGE_PATH}`,
        },
        datePublished: "2026-11-01",
        dateModified: SITE_LAST_UPDATED,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
