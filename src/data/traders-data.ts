export interface ServicePillar {
  id: "export" | "import" | "global-trade" | "business-solutions" | "worldwide-growth";
  title: string;
  shortLabel: string;
  headline: string;
  description: string;
  highlights: string[];
  modeTag: string;
  whatsappText: string;
}

export interface TradeCorridor {
  id: string;
  region: string;
  hubs: string[];
  modes: string;
  transitWindow: string;
  incoterms: string[];
  summary: string;
  mapCoords: { x: number; y: number }[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  tag: string;
}

export const BRAND = {
  name: "International Traders",
  subtitle: "Export and Import",
  topTagline: "Connecting Markets... Building Global Business...",
  heroTagline: "Trade Without Borders... Grow Without Limits...",
  trustBanner: "Your Trusted Partner in International Trade",
  gstNo: "37HQGPS4320J1ZG",
  proprietor: "Shaik Mahammad Ali",
  phoneRaw: "9010569143",
  phoneDisplay: "+91 90105 69143",
  whatsappUrl: "https://wa.me/919010569143",
  telUrl: "tel:+919010569143",
} as const;

export const FIVE_PILLARS: ServicePillar[] = [
  {
    id: "export",
    title: "Export",
    shortLabel: "Export",
    headline: "Seamless Outbound Cargo & Global Dispatch",
    description:
      "End-to-end export execution from supplier pickup and container stuffing to customs clearance, documentation, and port-to-port ocean or air dispatch.",
    highlights: [
      "FCL & LCL ocean container booking",
      "Express commercial air freight handling",
      "Shipping Bill, Commercial Invoice & Certificate of Origin",
      "GST-compliant export documentation & port coordination",
    ],
    modeTag: "Sea & Air Outbound",
    whatsappText:
      "Hello International Traders, I would like to discuss an Export shipment requirement.",
  },
  {
    id: "import",
    title: "Import",
    shortLabel: "Import",
    headline: "Reliable Inbound Sourcing & Port Clearance",
    description:
      "Streamlined import operations covering international supplier coordination, Bill of Entry filing, customs clearance, and prompt inland cargo release.",
    highlights: [
      "Verified international supplier coordination",
      "Port gantry handling & container de-stuffing",
      "HS code classification & customs compliance",
      "Transparent landed-cost & transit tracking",
    ],
    modeTag: "Inbound Clearance",
    whatsappText:
      "Hello International Traders, I need assistance with an Import consignment.",
  },
  {
    id: "global-trade",
    title: "Global Trade",
    shortLabel: "Global Trade",
    headline: "Connecting Major Sea & Air Trade Corridors",
    description:
      "Active commercial trade linkages across Asia, the Middle East, Europe, Africa, and the Americas — bridging regional supply with international demand.",
    highlights: [
      "Multi-port sea freight network (FOB, CIF, CFR)",
      "Priority air cargo routing for time-critical goods",
      "Cross-border trade compliance & inspection checks",
      "Dedicated shipment updates from origin to destination",
    ],
    modeTag: "5 Continents",
    whatsappText:
      "Hello International Traders, I want to explore Global Trade routes and freight options.",
  },
  {
    id: "business-solutions",
    title: "Business Solutions",
    shortLabel: "Business Solutions",
    headline: "Practical B2B Trade Structuring & Advisory",
    description:
      "Tailored commercial solutions that remove friction from cross-border deals — from buyer-seller alignment and Incoterms selection to payment terms.",
    highlights: [
      "Incoterm guidance (EXW, FOB, CIF, DDP)",
      "Letter of Credit (LC) & trade payment alignment",
      "Pre-shipment quality & packaging verification",
      "Dedicated single-point proprietor accountability",
    ],
    modeTag: "B2B Advisory",
    whatsappText:
      "Hello International Traders, I would like a consultation on Business Solutions for cross-border trade.",
  },
  {
    id: "worldwide-growth",
    title: "Worldwide Growth",
    shortLabel: "Worldwide Growth",
    headline: "Scalable Partnerships Built for Long-Term Expansion",
    description:
      "Designed for wholesalers, manufacturers, and distributors ready to enter new international markets with consistent fulfillment and dependable schedules.",
    highlights: [
      "Recurring bulk shipment planning & consolidation",
      "Market-entry support for emerging trade lanes",
      "Scalable container volume commitments",
      "Trusted long-term commercial representation",
    ],
    modeTag: "Scale & Expansion",
    whatsappText:
      "Hello International Traders, we are looking for a long-term Export/Import partner for Worldwide Growth.",
  },
];

export const TRADE_CORRIDORS: TradeCorridor[] = [
  {
    id: "middle-east",
    region: "Middle East & GCC",
    hubs: ["Jebel Ali (Dubai)", "Dammam", "Hamad Port", "Muscat"],
    modes: "Ocean FCL/LCL & Air Freight",
    transitWindow: "5 – 12 Days (Sea) · 1 – 2 Days (Air)",
    incoterms: ["FOB", "CIF", "CFR"],
    summary:
      "Fast maritime and air corridors serving GCC distributors, industrial buyers, and wholesale trading houses.",
    mapCoords: [
      { x: 615, y: 215 },
      { x: 598, y: 205 },
    ],
  },
  {
    id: "asia-pacific",
    region: "Southeast & East Asia",
    hubs: ["Singapore", "Port Klang", "Shanghai", "Ho Chi Minh"],
    modes: "Containerized Sea & Express Air",
    transitWindow: "7 – 18 Days (Sea) · 2 – 3 Days (Air)",
    incoterms: ["FOB", "CIF", "EXW"],
    summary:
      "High-frequency transshipment and direct port sailings connecting South Asia with major Asian manufacturing hubs.",
    mapCoords: [
      { x: 755, y: 270 },
      { x: 805, y: 185 },
    ],
  },
  {
    id: "europe",
    region: "Europe & UK",
    hubs: ["Rotterdam", "Hamburg", "Antwerp", "Felixstowe"],
    modes: "Ocean Container & Priority Air",
    transitWindow: "20 – 30 Days (Sea) · 2 – 4 Days (Air)",
    incoterms: ["CIF", "FOB", "DDP"],
    summary:
      "Compliance-focused European gateways supported by strict packaging, inspection, and customs documentation.",
    mapCoords: [
      { x: 495, y: 125 },
      { x: 465, y: 120 },
    ],
  },
  {
    id: "africa",
    region: "East & West Africa",
    hubs: ["Mombasa", "Dar es Salaam", "Durban", "Lagos"],
    modes: "Bulk, FCL Container & Air",
    transitWindow: "12 – 26 Days (Sea) · 2 – 4 Days (Air)",
    incoterms: ["CIF", "CFR", "FOB"],
    summary:
      "Dependable sea freight corridors supporting commercial commodities, machinery, and essential goods across Africa.",
    mapCoords: [
      { x: 575, y: 285 },
      { x: 485, y: 275 },
    ],
  },
  {
    id: "americas",
    region: "North & South America",
    hubs: ["New York / Newark", "Houston", "Los Angeles", "Santos"],
    modes: "Trans-Oceanic FCL & Air Cargo",
    transitWindow: "26 – 38 Days (Sea) · 3 – 5 Days (Air)",
    incoterms: ["FOB", "CIF", "DDP"],
    summary:
      "Long-haul ocean and air logistics engineered for reliable trans-Atlantic and trans-Pacific commercial delivery.",
    mapCoords: [
      { x: 255, y: 155 },
      { x: 315, y: 315 },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Trade Inquiry & Scope",
    description:
      "Share your commodity, target origin or destination port, volume, and preferred Incoterms via WhatsApp or the quote builder.",
    tag: "Same-Day Response",
  },
  {
    step: "02",
    title: "Compliance & Documentation",
    description:
      "We prepare and verify Commercial Invoices, Packing Lists, HS codes, Certificates of Origin, and GST-registered paperwork.",
    tag: "GST: 37HQGPS4320J1ZG",
  },
  {
    step: "03",
    title: "Port Handling & Freight",
    description:
      "Cargo is booked on vetted ocean liners or air freight carriers with supervised container stuffing and customs clearance.",
    tag: "Sea FCL/LCL & Air",
  },
  {
    step: "04",
    title: "Delivery & Growth Support",
    description:
      "Timely Bill of Lading / Airway Bill handover, destination coordination, and ongoing scheduling for repeat trade cycles.",
    tag: "Worldwide Growth",
  },
];

export const COMPLIANCE_DOCUMENTS = [
  "Commercial Invoice & Packing List",
  "Bill of Lading (B/L) / Airway Bill (AWB)",
  "GST Registered Trade Billing (37HQGPS4320J1ZG)",
  "Certificate of Origin & Export Declarations",
  "Customs Shipping Bill / Bill of Entry",
  "Pre-Shipment Inspection & Insurance Support",
];
