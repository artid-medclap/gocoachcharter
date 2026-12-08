"use client";

import { usePathname } from "next/navigation";

import { FinalCtaSection } from "@/components/home/FinalCtaSection";

/** Site-wide CTA band: omitted on the homepage and `/blog` (blog renders its own). */
export function FooterCtaGate() {
  const pathname = usePathname();
  if (pathname === "/" || pathname?.startsWith("/blog")) return null;
  return <FinalCtaSection />;
}
