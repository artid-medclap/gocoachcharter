"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Armchair,
  CupSoda,
  Luggage,
  MapPin,
  MonitorPlay,
  MoveHorizontal,
  Snowflake,
  Toilet,
  Usb,
  Wifi,
  Zap,
  type LucideIcon,
  User,
  Users,
} from "lucide-react";

import type { FleetAmenityId, FleetVehicle } from "@/data/fleet";
import { sectionCardTitleClass } from "@/lib/typography";
import { cn } from "@/lib/utils";

const AMENITY_META: Record<FleetAmenityId, { icon: LucideIcon; label: string }> = {
  climate: { icon: Snowflake, label: "Climate Control" },
  restroom: { icon: Toilet, label: "Onboard Restroom" },
  overhead: { icon: Luggage, label: "Overhead Storage" },
  wifi: { icon: Wifi, label: "Wi-Fi" },
  outlets: { icon: Zap, label: "110 Power Outlets" },
  recline: { icon: Armchair, label: "Plush Reclining Seats" },
  usb: { icon: Usb, label: "USB Port" },
  "cup-holder": { icon: CupSoda, label: "Cup Holder" },
  "live-tracking": { icon: MapPin, label: "Live Tracking with ETA" },
  legroom: { icon: MoveHorizontal, label: "Ample Legroom" },
  entertainment: { icon: MonitorPlay, label: "Multi-screen entertainment system" },
};

type FleetVehicleCardProps = {
  vehicle: FleetVehicle;
};

export function FleetVehicleCard({ vehicle }: FleetVehicleCardProps) {
  const slides = [
    { src: vehicle.image, alt: vehicle.imageAlt },
    ...vehicle.gallery,
  ];
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-[0_12px_36px_rgba(53,0,20,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-[0_22px_50px_rgba(53,0,20,0.12)]">
      <div className="p-3 pb-0 sm:p-3 sm:pb-0">
        <div
          className="relative aspect-[3/2] overflow-hidden rounded-xl bg-primary-50"
        >
          <div
            className="flex h-full transition-transform duration-500 ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {slides.map((slide, index) => (
              <div key={`${slide.src}-${index}`} className="relative h-full min-w-full">
                <Image
                  src={slide.src}
                  alt={index === activeIndex ? slide.alt : ""}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-2 grid h-11 grid-cols-4 gap-2 sm:h-12">
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={`${slide.src}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${slide.alt}`}
                aria-pressed={isActive}
                className={cn(
                  "relative overflow-hidden rounded-xl border bg-primary-50 transition-all",
                  isActive
                    ? "border-primary-900 ring-2 ring-primary-900/15"
                    : "border-transparent",
                )}
              >
                <Image
                  src={slide.src}
                  alt=""
                  fill
                  sizes="90px"
                  className={cn(
                    "object-cover object-center transition-[filter] duration-300",
                    !isActive && "scale-105 blur-[2px]",
                  )}
                />
                {!isActive ? (
                  <span
                    className="absolute inset-0 bg-white/55 backdrop-blur-[1px]"
                    aria-hidden
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-3 sm:px-4 sm:pb-3 sm:pt-3">
        <div className="min-h-[3rem] text-center">
          <h3 className={` !text-primary-800 ${sectionCardTitleClass}`}>{vehicle.name}</h3>
        
        <div className="mt-2 inline-flex items-center justify-center gap-2 text-xs font-medium text-primary-800">
            <Users className="h-4 w-4" aria-hidden />
            {vehicle.passengers}
          </div>
        </div>

        <p className="mt-5 text-center text-sm font-bold uppercase tracking-[0.12em] text-primary-800">
          Onboard Amenities
        </p>
        <ul className="mt-4 grid min-h-[3.5rem] grid-cols-2 content-start gap-x-3 gap-y-2">
          {vehicle.amenities.map((id) => {
            const amenity = AMENITY_META[id];
            const Icon = amenity.icon;
            return (
              <li
                key={id}
                className="flex min-w-0 items-center gap-2 text-[0.8125rem] leading-snug text-primary-950/85"
              >
                <Icon
                  className="h-4 w-4 shrink-0 text-primary-900"
                  strokeWidth={1.75}
                  aria-hidden
                />
                <span>{amenity.label}</span>
              </li>
            );
          })}
        </ul>

        <Link
          href="/booking"
          className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#141414] px-6 text-sm font-bold text-white transition-colors hover:bg-primary-900"
        >
          Book Now
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
