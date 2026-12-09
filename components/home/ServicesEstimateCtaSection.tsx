import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/shared/Badge";
import { Container } from "@/components/shared/Container";
import { homeSections } from "@/data/navigation";
import { siteMedia } from "@/lib/site-media";
import { sectionTitleClass, sectionTitleStackClass } from "@/lib/typography";
import { cn } from "@/lib/utils";
import { SectionHeading, SectionTitleAccent } from "../shared/SectionHeading";

export function ServicesEstimateCtaSection() {
  return (
    <section
      className="relative isolate min-h-[28rem] w-full overflow-hidden bg-[#7a011f] sm:min-h-[30rem] lg:aspect-[8/3] lg:min-h-0 lg:bg-white"
      aria-label="Get a charter bus rental estimate"
    >
      {/* Mobile: full-bleed bus behind content */}
      <div className="absolute inset-0 lg:hidden" aria-hidden>
        <Image
          src={siteMedia.home.estimateCtaBackgroundMobile}
          alt=""
          fill
          priority
          sizes="100vw"
          className="origin-bottom-right scale-[1.15] object-cover object-right-bottom"
        />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] bg-[#7a011f]/60 lg:hidden"
      />

      {/* Desktop art */}
      <Image
        src={siteMedia.home.estimateCtaBackground}
        alt=""
        
        fill
        sizes="100vw"
        className="hidden object-contain object-top lg:block"
        priority
      />

      <Container className="relative z-10 flex flex-col items-center justify-start px-4 pb-10 pt-8 text-center sm:px-6 sm:pb-12 sm:pt-10 lg:block lg:items-stretch lg:px-8 lg:pb-0 lg:pt-0 lg:text-left">
        <div className="flex w-full max-w-md flex-col items-center lg:min-h-[560px] lg:max-w-none lg:items-start">
          <div className="relative z-20 flex w-full flex-col items-center lg:absolute lg:-left-12 lg:top-[5.5rem] lg:max-w-[50%] lg:items-start">
            <Badge
              tone="neutral"
              className={cn(
                "w-fit max-w-full whitespace-normal rounded-full border border-white/25 bg-white text-[#610018]",
                "px-5 py-2.5 text-xs font-semibold leading-snug shadow-md",
                "sm:text-sm lg:border-[#610018]/15 lg:shadow-[0_4px_16px_rgba(97,0,24,0.06)]",
              )}
            >
              Please Share The Calculator Details
            </Badge>

            <SectionHeading
              align="center"
              className="w-full py-4 sm:py-5 lg:py-5 lg:text-left"
              headingClassName="!mx-auto max-w-[18rem] !text-white sm:max-w-md lg:!mx-0 lg:max-w-none lg:!text-primary-950 lg:text-left"
              title={
                <span className={sectionTitleStackClass}>
                  <span className={cn(sectionTitleClass, "text-white lg:hidden")}>
                    Get an Estimate for
                    <br />
                    Your Charter Bus Rental
                  </span>
                  <span className="hidden text-left lg:inline">
                    <span className="block">Get An Estimate For</span>
                    <SectionTitleAccent>Your Charter Bus Rental</SectionTitleAccent>
                  </span>
                </span>
              }
            />

            <p className="mx-auto max-w-md text-center text-sm leading-6 text-white/92 sm:text-base sm:leading-7 lg:mx-0 lg:mt-2 lg:max-w-[38rem] lg:text-left lg:text-base lg:leading-7 lg:text-black">
              Enter your trip details to get an estimated charter bus rental cost
              based on your travel distance, trip duration, and number of buses.
            </p>

            <Link
              href={homeSections.getStarted}
              className={cn(
                "group mt-8 inline-flex min-h-12 w-full max-w-xs items-center justify-center gap-2 rounded-full sm:mt-9",
                "bg-[#610018] px-6 py-3.5 text-sm font-bold text-white",
                "border border-transparent shadow-md",
                "transition-colors duration-200 hover:bg-[#7a011f] hover:text-white",
                "lg:mt-7 lg:w-auto lg:max-w-none lg:px-5 lg:py-2.5 lg:text-xs",
                "lg:hover:border-[#610018] lg:hover:bg-white lg:hover:text-[#610018]",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:focus-visible:outline-[#610018]",
              )}
            >
              Calculate Bus Rental Cost
              <ArrowRight
                className="h-4 w-4 text-current transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}