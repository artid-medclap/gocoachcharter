import type { Metadata } from "next";

import { FleetPageExperience } from "@/components/fleet/FleetPageExperience";

export const metadata: Metadata = {
  title: "Our Fleet | Charter Buses & Minibuses",
  description:
    "Check out Go Coach Charters motorcoaches and minibuses for groups of 15 to 56 passengers. Comfortable seating and onboard amenities for Alberta charters.",
  alternates: {
    canonical: "/fleet",
  },
  openGraph: {
    title: "Go Coach Charters Fleet",
    description:
      "Mini buses and full-size motorcoaches for school trips, corporate events, weddings, and sports tournaments across Alberta.",
    url: "/fleet",
  },
};

export default function FleetPage() {
  return <FleetPageExperience />;
}