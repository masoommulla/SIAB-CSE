"use client";

import React from "react";
import { useRouter } from "next/navigation";
import WinnersView from "@/components/WinnersView";

export default function WinnersPage() {
  const router = useRouter();

  return <WinnersView onBackToHome={() => router.push("/")} />;
}
