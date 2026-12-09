"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import { Container } from "@/components/shared/Container";
import { homeSections } from "@/data/navigation";
import { homeSectionMeta } from "@/lib/home-sections";
import { siteMedia } from "@/lib/site-media";
import { heroTitleClass } from "@/lib/typography";
import { cn } from "@/lib/utils";

export const heroSection = homeSectionMeta.hero;

const SLIDES = [
  {
    src: siteMedia.home.heroCarousel.group,
    alt: "Group travelers gathered in front of a Go Coach Charters coach",
    position: "object-[center_58%]",
  },
  {
    src: siteMedia.home.heroCarousel.prevost,
    alt: "Go Coach Charters Prevost motorcoach on an open lot",
    position: "object-center",
  },
   {
    src: siteMedia.home.heroCarousel.fleet,
    alt: "Go Coach Charters motorcoaches parked among Alberta pines",
    position: "object-[center_42%]",
  },
  {
    src: siteMedia.home.heroCarousel.interior,
    alt: "Luxury charter bus interior with leather seating and ambient lighting",
    position: "object-center",
    scale: true,
  },
  {
    src: siteMedia.home.heroCarousel.fleetLot,
    alt: "Go Coach Charters buses parked together in an open lot",
    position: "object-center",
  },
  {
    src: siteMedia.home.heroCarousel.seats,
    alt: "Rows of blue seats inside a charter bus",
    position: "object-center",
  },
  {
    src: siteMedia.home.heroCarousel.groupPhoto,
    alt: "Group of travelers standing in front of a Go Coach Charters bus",
    position: "object-[center_58%]",
  },
  // {
  //   src: siteMedia.home.heroCarousel.fleetWide,
  //   alt: "Go Coach Charters fleet wide view",
  //   position: "object-center",
  // },
] as const;

const SUPPORTING_COPY = [
  {
    firstHalf: "Wherever Your Group Is Going in",
    secondHalf: "Alberta, Start Here",
  },
  {
    firstHalf: "One Bus. Your Whole Group.",
    secondHalf: "One Less Thing to Plan",
  },
  {
    firstHalf: "Every School Trip Starts With",
    secondHalf: "A Good Ride",
  },
  {
    firstHalf: "Get Your Team Together.",
    secondHalf: "Without the Transportation Hassle",
  },
  {
    firstHalf: "Small Group or Big Group?",
    secondHalf: "We've Got Your Ride",
  },
  {
    firstHalf:"The Journey Is Better When",
    secondHalf:"Everyone Travels Together."
  }
] as const;

const IMAGE_TRANSITION_MS = 450;
/** Per-character typewriter step (higher = slower). */
const TYPE_INTERVAL_MS = 72;
/** Pause after the full line finishes typing, before the next slide. */
const COPY_HOLD_MS = 1100;
/** Minimum time on the default headline (no typewriter) and floor for each slide. */
const ROTATE_MS = 4200;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isDesktop, setIsDesktop] = useState(false);
  const [displayedCopy, setDisplayedCopy] = useState({
    supportIndex: -1,
    firstHalf: "",
    secondHalf: "",
  });

  const presentationIndex = isDesktop ? 0 : activeIndex;
  const activeSupportIndex =
    presentationIndex === 0
      ? -1
      : (presentationIndex - 1) % SUPPORTING_COPY.length;
  const activeSupport = SUPPORTING_COPY[activeSupportIndex];
  const showVideo = isDesktop && !reduceMotion;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const onVisibility = () => setIsVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (reduceMotion || !isVisible || isDesktop) return;
    const copyDuration = activeSupport
      ? IMAGE_TRANSITION_MS +
        TYPE_INTERVAL_MS *
          (activeSupport.firstHalf.length + activeSupport.secondHalf.length) +
        COPY_HOLD_MS
      : 0;
    const rotateDelay = Math.max(ROTATE_MS, copyDuration);
    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % SLIDES.length);
    }, rotateDelay);
    return () => window.clearTimeout(timer);
  }, [activeIndex, activeSupport, isDesktop, isVisible, reduceMotion]);

  useEffect(() => {
    if (!activeSupport || reduceMotion || isDesktop) return;

    let firstTimer: number | undefined;
    let secondTimer: number | undefined;
    const imageDelayTimer = window.setTimeout(() => {
      let firstIndex = 0;
      firstTimer = window.setInterval(() => {
        firstIndex += 1;
        setDisplayedCopy({
          supportIndex: activeSupportIndex,
          firstHalf: activeSupport.firstHalf.slice(0, firstIndex),
          secondHalf: "",
        });

        if (firstIndex >= activeSupport.firstHalf.length) {
          if (firstTimer !== undefined) window.clearInterval(firstTimer);

          let secondIndex = 0;
          secondTimer = window.setInterval(() => {
            secondIndex += 1;
            setDisplayedCopy({
              supportIndex: activeSupportIndex,
              firstHalf: activeSupport.firstHalf,
              secondHalf: activeSupport.secondHalf.slice(0, secondIndex),
            });
            if (secondIndex >= activeSupport.secondHalf.length) {
              if (secondTimer !== undefined) {
                window.clearInterval(secondTimer);
              }
            }
          }, TYPE_INTERVAL_MS);
        }
      }, TYPE_INTERVAL_MS);
    }, IMAGE_TRANSITION_MS);

    return () => {
      window.clearTimeout(imageDelayTimer);
      if (firstTimer !== undefined) window.clearInterval(firstTimer);
      if (secondTimer !== undefined) window.clearInterval(secondTimer);
    };
  }, [activeSupport, activeSupportIndex, isDesktop, reduceMotion]);

  const activeHeadline =
    presentationIndex === 0
      ? "Charter Bus Rental Across Alberta"
      : `${activeSupport.firstHalf} ${activeSupport.secondHalf}`;

  return (
    <section
      id={heroSection.id}
      aria-label={heroSection.name}
      className="home-hero relative isolate flex min-h-[100svh] overflow-hidden bg-[#1a0008]"
    >
      <div className="absolute inset-0" aria-hidden>
        {showVideo ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={siteMedia.home.heroVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        ) : SLIDES.map((slide, index) => (
          <Image
            key={slide.alt}
            src={slide.src}
            alt=""
            fill
            priority={index === 0 && !isDesktop}
            loading={index === 0 ? "eager" : "lazy"}
            sizes="100vw"
            className={cn(
              "object-cover transition-[opacity,transform] duration-300 ease-out",
              slide.position,
              index === presentationIndex ? "opacity-100" : "opacity-0",
              "scale" in slide && slide.scale ? "scale-110" : null,
              !reduceMotion &&
                index === presentationIndex &&
                !("scale" in slide && slide.scale)
                ? "scale-105"
                : null,
            )}
          />
        ))}
      </div>

      <div
        className="absolute inset-0 bg-black/40"
        aria-hidden
      />

      <Container
        className={cn(
          "relative z-10 flex w-full flex-1 flex-col items-center justify-center",
          "px-4 pt-24 pb-10 text-center sm:px-6 sm:py-16",
        )}
      >
        <div className="flex w-full max-w-7xl flex-col items-center text-center">
          {/* <p className="max-w-[16rem] text-xs leading-5 font-medium tracking-[0.16em] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] uppercase sm:max-w-none sm:text-base sm:leading-normal sm:tracking-[0.18em]">
            Travel With Go Coach Charters
          </p> */}

          <div className="relative mt-2 grid w-full max-sm:min-h-[5.75rem] min-[380px]:max-sm:min-h-[6.25rem] text-center sm:mt-4 sm:min-h-0">
            <h1
              className={cn(
                heroTitleClass,
                "relative top-2 col-start-1 row-start-1 !text-[2.75rem] !text-white !leading-[1.12] !tracking-normal ![text-wrap:balance] min-[380px]:!text-[3rem] sm:top-4 sm:!text-[3rem] sm:!leading-[1.1] md:!text-[3.5rem] lg:!text-[4rem]",
                presentationIndex === 0 ? "opacity-100" : "opacity-0",
              )}
            >
              Charter Bus Rental
              <span className="block whitespace-nowrap text-primary-200">
                Across Alberta
              </span>
            </h1>
            {SUPPORTING_COPY.map(({ firstHalf, secondHalf }, index) => {
              const isActive = activeSupportIndex === index;
              const isDisplayedCopy =
                isActive && displayedCopy.supportIndex === index;
              const firstHalfText = !isActive
                ? ""
                : reduceMotion
                  ? firstHalf
                  : isDisplayedCopy
                    ? displayedCopy.firstHalf
                    : "";
              const secondHalfText = !isActive
                ? ""
                : reduceMotion
                  ? secondHalf
                  : isDisplayedCopy
                    ? displayedCopy.secondHalf
                    : "";

              return (
                <p
                  key={firstHalf}
                  aria-hidden={!isActive}
                  className={cn(
                    heroTitleClass,
                    "relative top-2 col-start-1 row-start-1 mx-auto w-full max-w-[min(100%,26rem)] px-2 sm:top-4",
                    "!text-[2.5rem] !text-white !leading-[1.1] !tracking-[-0.02em]",
                    "min-[380px]:!text-[2.625rem] min-[380px]:leading-[1.08]",
                    "sm:max-w-4xl sm:px-0 sm:!text-[2.75rem] sm:leading-[1.1]",
                    "md:!text-[3.5rem] lg:!text-[4rem]",
                    isActive ? "opacity-100" : "opacity-0",
                  )}
                >
                  <span className="block line-clamp-1 text-pretty sm:line-clamp-none sm:whitespace-nowrap">
                    {firstHalfText}
                  </span>
                  <span className="block line-clamp-1 text-pretty text-primary-200 sm:line-clamp-none sm:whitespace-nowrap">
                    {secondHalfText}
                  </span>
                </p>
              );
            })}
          </div>

          <Link
            href={homeSections.getStarted}
            className={cn(
              "group relative top-2 mt-8 inline-flex min-h-12 w-auto max-w-full items-center justify-center gap-6 rounded-full px-6 py-2.5 text-base font-bold",
              "sm:top-4 sm:mt-8 sm:min-h-12 sm:px-8 sm:text-base",
              "bg-primary-900 text-white shadow-sm transition-colors duration-200 sm:bg-white sm:text-[#610018]",
              "border border-transparent hover:border-white hover:bg-primary-800 hover:text-white sm:hover:bg-[#610018]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
            )}
          >
            Request a Quote
            <ArrowRight
              className="h-4 w-4 text-current transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>

        </div>
      </Container>

      {/* <div
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center justify-center gap-2"
        role="group"
        aria-label="Choose hero image"
      >
        {SLIDES.map((slide, index) => (
          <button
            key={slide.alt}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Show image ${index + 1}: ${slide.alt}`}
            aria-current={index === presentationIndex ? "true" : undefined}
            className={cn(
              "h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white",
              index === presentationIndex ? "w-6 bg-white" : "w-2 bg-white/60 hover:bg-white/90",
            )}
          />
        ))}
      </div> */}

      <p className="sr-only" aria-live="polite">
        {activeHeadline}. {SLIDES[presentationIndex].alt}
      </p>
    </section>
  );
}
