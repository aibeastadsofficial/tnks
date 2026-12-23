/**
 * HomeCarey — genuine service catalogue.
 * Single source of truth used for DB seeding (API) and UI types.
 * All content preserved from the original HomeCarey source.
 */

export type ServiceCategory = "climate-energy" | "fine-craft";

export interface ServiceItem {
  slug: string;
  name: string;
  eyebrow: string;
  category: ServiceCategory;
  description: string;
  duration: string;
  priceFrom: number;
  priceLabel: string;
  image: string;
  features: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "hvac-climate-architecture",
    name: "HVAC & Climate Architecture",
    eyebrow: "Climate Architecture",
    category: "climate-energy",
    description:
      "Precision thermal balancing, hospital-grade HEPA ultraviolet purification, and variable refrigerant diagnostics.",
    duration: "60 – 90 mins",
    priceFrom: 300,
    priceLabel: "₹200 first visit",
    image: "/images/service-hvac.png",
    features: [
      "Dual-stage airflow pressure calibration",
      "Ozone-free antimicrobial UV scrub",
      "Refrigerant telemetry & sensor map",
    ],
  },
  {
    slug: "electrical-smart-grid",
    name: "Bespoke Electrical & Smart Grid",
    eyebrow: "Smart Power",
    category: "climate-energy",
    description:
      "Architectural lighting scenes, Lutron automation tuning, ultra-fast EV wall chargers, and thermal panel inspection.",
    duration: "90 mins",
    priceFrom: 300,
    priceLabel: "₹200 first visit",
    image: "/images/service-electrical.png",
    features: [
      "Lutron HomeWorks scene programming",
      "FLIR thermal infrared breaker audit",
      "Commercial-grade surge suppression",
    ],
  },
  {
    slug: "white-glove-sanitization",
    name: "White-Glove Sanitization",
    eyebrow: "Material Stewardship",
    category: "fine-craft",
    description:
      "Hospital-grade air scrubbers, dry vapor steam restoration for Calacatta stone, and museum-grade wood preservation.",
    duration: "120 mins",
    priceFrom: 300,
    priceLabel: "₹200 first visit",
    image: "/images/service-sanitization.png",
    features: [
      "Calacatta & Onyx pH-neutral restoration",
      "Pure-steam micro-particulate extraction",
      "Hypoallergenic organic sealants",
    ],
  },
  {
    slug: "plumbing-hydronic-systems",
    name: "Plumbing & Hydronic Systems",
    eyebrow: "Hydronic Engineering",
    category: "climate-energy",
    description:
      "Whole-estate multi-stage water filtration, instant radiant heating circulation loops, and ultrasonic acoustic leak audit.",
    duration: "75 mins",
    priceFrom: 300,
    priceLabel: "₹200 first visit",
    image: "/images/service-plumbing.png",
    features: [
      "Reverse osmosis & remineralization test",
      "Acoustic digital leak telemetry",
      "Recirculation loop heat exchangers",
    ],
  },
  {
    slug: "millwork-trim",
    name: "Architectural Millwork & Trim",
    eyebrow: "Artisan Joinery",
    category: "fine-craft",
    description:
      "Precision concealed hinge adjustments, acoustic baffle alignment, fine wood finishing, and custom cabinetry alignment.",
    duration: "120+ mins",
    priceFrom: 300,
    priceLabel: "₹200 first visit",
    image: "/images/service-millwork.png",
    features: [
      "Laser level reveals & shadowline trims",
      "German soft-close hardware recalibration",
      "Hand-rubbed natural oil refinishing",
    ],
  },
  {
    slug: "aquatics-grounds-care",
    name: "Aquatics, Spa & Grounds Care",
    eyebrow: "Aquatics & Grounds",
    category: "fine-craft",
    description:
      "Saltwater electrolytic cell balancing, automated cold plunge chillers, smart irrigation flow, and mosaic tile restoration.",
    duration: "90 mins",
    priceFrom: 300,
    priceLabel: "₹200 first visit",
    image: "/images/service-pool.png",
    features: [
      "Computerized 12-factor water chemistry",
      "Variable speed pump power telemetry",
      "Submerged lighting & heater tuning",
    ],
  },
];

/** Arrival windows shown in the Real-Time Capacity Grid (from original source). */
export const TIME_SLOTS = [
  { id: "08:00", label: "08:00 AM" },
  { id: "09:30", label: "09:30 AM" },
  { id: "11:30", label: "11:30 AM" },
  { id: "14:00", label: "02:00 PM" },
  { id: "16:30", label: "04:30 PM" },
  { id: "18:00", label: "06:00 PM" },
] as const;

export type SlotId = (typeof TIME_SLOTS)[number]["id"];

export interface ServiceRecord extends ServiceItem {
  id: string;
}
