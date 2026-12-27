import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Registrations Closed",
  description:
    "Registrations for SIAB KLECET (Startup in a Box 2026 / SIABCSE) at KLE College of Engineering and Technology, Chikodi have concluded.",
  alternates: {
    canonical: "/closed",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function ClosedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
