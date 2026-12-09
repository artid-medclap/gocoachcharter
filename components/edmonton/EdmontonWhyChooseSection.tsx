"use client";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Bus,
  CircleDollarSign,
  Clock,
  UserCheck,
  Headset,
  MousePointerClick,
} from "lucide-react";
import { Container } from "@/components/shared/Container";
import { siteMedia } from "@/lib/site-media";
import { SectionHeading, SectionTitleAccent } from "../shared/SectionHeading";
import { sectionTitleStackClass } from "@/lib/typography";

const FEATURES = [
  {
    icon: MapPin,
    title: "Local Expertise",
    description: "Deep knowledge of Edmonton routes, venues & traffic",
  },
  {
    icon: Bus,
    title: "Modern Fleet",
    description: "Buses for 56 passengers, all well-maintained",
  },
  {
    icon: CircleDollarSign,
    title: "Transparent Pricing",
    description: "No hidden fees, upfront quotes every time",
  },
  {
    icon: Clock,
    title: "On-Time Guarantee",
    description: "Punctual pickup and drop-off, every trip",
  },
  {
    icon: UserCheck,
    title: "Professional Drivers",
    description: "Licensed, trained, and friendly drivers",
  },
  {
    icon: Headset,
    title: "24/7 Support",
    description: "Local team with quick responses",
  },
];

export function EdmontonWhyChooseSection() {
  return (
    <section className="relative overflow-hidden bg-surface-blush  pt-14 sm:pt-20 lg:pt-24 pb-0">
      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="flex flex-col justify-center text-left lg:col-span-7">
            <SectionHeading
              align="left"
              className="mx-auto w-3xl text-center lg:mx-0 lg:text-left"
              headingClassName="text-center lg:text-left"
              title={
                <span className={sectionTitleStackClass}>
                  <span className="block">Why Choose </span>
                  <SectionTitleAccent>Go Coach Charters? </SectionTitleAccent>
                </span>
              }
            />

            <p className="mt-4 text-sm leading-relaxed text-body-text sm:mt-5 sm:text-base md:text-lg">
              We proudly support groups from all walks of life with unmatched service quality and reliability in Edmonton and Western Canada.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              {FEATURES.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="group relative flex items-start gap-3.5 rounded-2xl border border-primary-900/10 bg-white/70 p-4 shadow-xs backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#610018]/30 hover:bg-white hover:shadow-md"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-100/70 text-[#610018] ring-1 ring-[#610018]/15 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#610018] group-hover:text-white group-hover:ring-[#610018] group-hover:shadow-sm">
                    <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-primary-950 transition-colors duration-200 group-hover:text-[#610018] sm:text-base">
                      {title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-body-text sm:text-sm">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:col-span-5 lg:max-w-none">
            <div
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-[#610018] sm:translate-x-4 sm:translate-y-4 sm:rounded-3xl"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-2xl border border-neutral-200/80 bg-neutral-100 shadow-md sm:rounded-3xl">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={siteMedia.home.heroCarousel.team}
                  alt="Go Coach Charters drivers and buses in Edmonton"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                  className="object-cover"
                />
              </div>

              <div className="border-t border-neutral-200/80 bg-white p-4 sm:p-5">
                <div className="grid grid-cols-3 divide-x divide-neutral-200 text-center">
                  <div className="px-2">
                    <span className="block text-xl font-bold text-primary-950 sm:text-2xl">
                      56
                    </span>
                    <span className="mt-0.5 block text-[10px] font-medium text-body-text sm:text-xs">
                      Passenger Capacity
                    </span>
                  </div>
                  <div className="px-2">
                    <span className="block text-xl font-bold text-primary-950 sm:text-2xl">
                      100%
                    </span>
                    <span className="mt-0.5 block text-[10px] font-medium text-body-text sm:text-xs">
                      Safety Record
                    </span>
                  </div>
                  <div className="px-2">
                    <span className="block text-xl font-bold text-primary-950 sm:text-2xl">
                      500+
                    </span>
                    <span className="mt-0.5 block text-[10px] font-medium text-body-text sm:text-xs">
                      Happy Customers
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>

      <div className="relative mt-16 sm:mt-24 w-full overflow-hidden">
        <div className="relative w-full bg-[#610018] pt-12 pb-14 sm:pt-16 sm:pb-16 text-white text-center">
          <div
            className="absolute -top-6 left-0 right-0 h-8 bg-repeat-x bg-[radial-gradient(ellipse_at_top,_#610018_70%,_transparent_71%)] [background-size:64px_24px]"
            aria-hidden="true"
          />

          <Container className="relative flex flex-col items-center">
            <Link
              href="/booking/"
              className="group relative inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3 text-sm font-bold text-[#610018] shadow-lg transition-transform hover:scale-105 sm:px-8 sm:py-3.5 sm:text-base"
            >
              <span>BOOK NOW</span>
              <MousePointerClick className="h-4 w-4 text-[#610018] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </Link>

            <div className="relative mt-6 sm:mt-8 flex w-full max-w-2xl items-center justify-center">
              <div className="w-full border-t-2 border-dashed border-white/40" />
            </div>

            <div className="mt-3 flex items-center justify-center gap-2 text-white/90">
              <Bus className="h-6 w-6 text-white animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-widest text-white/80">
                Go Coach Charters Edmonton
              </span>
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}