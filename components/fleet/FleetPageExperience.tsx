import { FleetHeroSection } from "@/components/fleet/FleetHeroSection";
import { FleetRidesGrid } from "@/components/fleet/FleetRidesGrid";
import { Container } from "@/components/shared/Container";
import {
  HOME_SECTION_PADDING,
  HomeSectionDecor,
} from "@/components/shared/HomeSection";
import {
  SectionHeading,
  SectionTitleAccent,
} from "@/components/shared/SectionHeading";
import { bodyTextClass } from "@/lib/typography";
import { cn } from "@/lib/utils";

const RIDES_INTRO =
  "Planning transportation for 15 people or more than 50? Go Coach Charters offers different bus options to match your group size and travel requirements. Choose from our mini buses and full-size motorcoaches, with comfortable seating and useful onboard amenities. Whether it's a school trip, corporate event, wedding, or sports tournament, we have options to help get your group there together.";

export function FleetPageExperience() {
  return (
    <main className="flex min-w-0 flex-col overflow-x-clip">
      <FleetHeroSection />

      <section
        aria-label="Check Out Our Rides"
        className={cn("relative overflow-hidden bg-white", HOME_SECTION_PADDING)}
      >
        <HomeSectionDecor variant="light" />
        <Container className="relative">
          <SectionHeading
            align="center"
            wide
            className="mx-auto"
            title={
              <span className="inline-block text-balance">
                Check Out{" "}
                <SectionTitleAccent className="!inline !mt-0">
                  Our Rides
                </SectionTitleAccent>
              </span>
            }
          />
          <p
            className={cn(
              bodyTextClass,
              "mx-auto mt-4 max-w-3xl text-pretty text-center sm:mt-5 md:max-w-4xl",
            )}
          >
            {RIDES_INTRO}
          </p>
        </Container>
      </section>

      <section
        aria-label="Vehicle options"
        className={cn(
          "relative overflow-hidden bg-surface-blush",
          HOME_SECTION_PADDING,
        )}
      >
        <HomeSectionDecor variant="light" />
        <Container className="relative">
          <SectionHeading
            align="center"
            wide
            className="mx-auto"
            title={
              <span className="inline-block text-balance">
                Vehicle{" "}
                <SectionTitleAccent className="!inline !mt-0">
                  Options
                </SectionTitleAccent>
              </span>
            }
          />
          <FleetRidesGrid />
        </Container>
      </section>
    </main>
  );
}