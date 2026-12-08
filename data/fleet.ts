import { siteMedia } from "@/lib/site-media";

export type FleetAmenityId =
  | "climate"
  | "restroom"
  | "overhead"
  | "wifi"
  | "outlets"
  | "recline"
  | "usb"
  | "cup-holder"
  | "live-tracking"
  | "legroom"
  | "entertainment";

export type FleetVehicle = {
  id: string;
  name: string;
  passengers:string;
  image: string;
  imageAlt: string;
  gallery: { src: string; alt: string }[];
  amenities: FleetAmenityId[];
};

export const fleet: FleetVehicle[] = [
  {
    id: "bus-414",
    name: "Bus 414",
    passengers:"56 Passengers",
    image: siteMedia.fleet.motorcoachMaroon,
    imageAlt: "Go Coach Charters Bus 414",
    amenities: ["climate", "restroom", "outlets", "cup-holder"],
    gallery: [
      {
        src: siteMedia.fleet.seatsAisle,
        alt: "Passenger seating inside Bus 414",
      },
      {
        src: siteMedia.fleet.restroom,
        alt: "Onboard restroom in Bus 414",
      },
      {
        src: siteMedia.fleet.coachEntry,
        alt: "Passenger entrance of Bus 414",
      },
    ],
  },
  {
    id: "bus-354",
    name: "Bus 354",
    passengers:"36-56 Passengers",
    image: siteMedia.coaches.bus01,
    imageAlt: "Go Coach Charters coach Bus 354",
    amenities: ["overhead", "wifi", "recline", "live-tracking"],
    gallery: [
      {
        src: siteMedia.coaches.bus02,
        alt: "Alternate exterior view of Bus 354",
      },
      {
        src: siteMedia.fleet.seatsAisleAlt,
        alt: "Reclining passenger seats in Bus 354",
      },
      {
        src: siteMedia.fleet.seatsCupHolder,
        alt: "Passenger seats with cup holders in Bus 354",
      },
    ],
  },
  {
    id: "bus-252",
    name: "Bus 252",
    passengers:"56 Passengers",
    image: siteMedia.coaches.bus03,
    imageAlt: "Go Coach Charters coach Bus 252",
    amenities: ["legroom", "overhead", "restroom", "entertainment"],
    gallery: [
      {
        src: siteMedia.coaches.bus04,
        alt: "Alternate exterior view of Bus 252",
      },
      {
        src: siteMedia.fleet.seatsAisle,
        alt: "Spacious passenger seating in Bus 252",
      },
      {
        src: siteMedia.fleet.restroomAlt,
        alt: "Onboard restroom in Bus 252",
      },
    ],
  },
  {
    id: "bus-505",
    name: "Bus 505",
    passengers:"56 Passengers",
    image: siteMedia.coaches.bus05,
    imageAlt: "Go Coach Charters coach Bus 505",
    amenities: ["climate", "restroom", "outlets", "wifi"],
    gallery: [
      {
        src: siteMedia.coaches.bus06,
        alt: "Alternate exterior view of Bus 505",
      },
      {
        src: siteMedia.fleet.seatsAisleAlt,
        alt: "Passenger seating inside Bus 505",
      },
      {
        src: siteMedia.coaches.bus07,
        alt: "Onboard restroom in Bus 505",
      },
    ],
  },
  {
    id: "minibus",
    name: "Minibus",
    passengers:"Up to 20 Passengers",
    image: siteMedia.fleet.fordTransit,
    imageAlt: "Go Coach Charters minibus",
    amenities: ["climate", "usb", "recline", "overhead"],
    gallery: [
      {
        src: siteMedia.fleet.seatsClose,
        alt: "Reclining seats inside the minibus",
      },
      {
        src: siteMedia.fleet.miniCabin,
        alt: "Minibus passenger cabin",
      },
      {
        src: siteMedia.fleet.miniDoor,
        alt: "Minibus passenger entrance",
      },
    ],
  },
];
