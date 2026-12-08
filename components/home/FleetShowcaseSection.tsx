import { FleetVehicleCard } from "@/components/home/FleetVehicleCard";
import { Container } from "@/components/shared/Container";
import { HomeSection } from "@/components/shared/HomeSection";
import {
  SectionHeading,
} from "@/components/shared/SectionHeading";
import { fleet } from "@/data/fleet";
import { homeSectionMeta } from "@/lib/home-sections";
import { cn } from "@/lib/utils";

export const fleetShowcaseSection = homeSectionMeta.fleet;

export function FleetShowcaseSection() {
  return (
    <HomeSection
      id={fleetShowcaseSection.id}
      sectionName={fleetShowcaseSection.name}
      tone="white"
      decorated
      className="overflow-hidden"
    >
      <Container className="relative">
        <SectionHeading
          align="center"
          wide
          className="mx-auto"
          title="Our Fleet"
        />

        <div
          className="mx-auto mt-2 grid max-w-7xl min-w-0 grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:mt-16 lg:grid-cols-6"
        >
          {fleet.map((vehicle, index) => {
            const centeredRowClass =
              index === 3
                ? "lg:col-start-2"
                : index === 4
                  ? "lg:col-start-4"
                  : "";
            return (
              <div
                key={vehicle.id}
                className={cn("min-w-0 lg:col-span-2", centeredRowClass)}
              >
                <FleetVehicleCard vehicle={vehicle} />
              </div>
            );
          })}
        </div>
      </Container>
    </HomeSection>
  );
}
