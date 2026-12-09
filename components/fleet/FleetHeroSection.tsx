import Image from "next/image";

import { Container } from "@/components/shared/Container";
import {
  fleetHeroOverlayClassName,
  fleetHeroOverlayVignetteClassName,
} from "@/lib/hero-overlay";
import { siteMedia } from "@/lib/site-media";
import { heroTitleClass } from "@/lib/typography";
import { cn } from "@/lib/utils";

type FleetHeroSectionProps = {
  className?: string;
};

/** Full-bleed fleet banner: edge-to-edge image, shorter height than blog hero */
export function FleetHeroSection({ className }: FleetHeroSectionProps) {
  return (
    <section
      aria-label="Our fleet"
      className={cn(
        "relative isolate w-full overflow-hidden bg-[#1a0008]",
        "h-[clamp(20rem,50vh,36rem)] sm:h-[clamp(20rem,50vh,36rem)]",
        className,
      )}
    >
      <Image
        src={siteMedia.fleet.pageHero}
        alt="Go Coach Charters fleet of motorcoaches and shuttle buses on an open lot"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className={cn("pointer-events-none z-[1]", fleetHeroOverlayClassName)} aria-hidden />
      <div
        className={cn("pointer-events-none z-[1]", fleetHeroOverlayVignetteClassName)}
        aria-hidden
      />

      <Container
        className={cn(
          "relative z-10 flex h-full flex-col items-center justify-center",
          "px-4 pt-[calc(4.75rem+env(safe-area-inset-top,0px))] pb-5 sm:pt-[calc(5.25rem+env(safe-area-inset-top,0px))] sm:pb-6",
        )}
      >
        <h1
          className={cn(
            heroTitleClass,
            "text-center text-[1.75rem] min-[380px]:text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl",
          )}
        >
          Our Fleet
        </h1>
      </Container>
    </section>
  );
}