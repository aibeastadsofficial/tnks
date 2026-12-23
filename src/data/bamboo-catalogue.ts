export type ProductCategory = "Lamps" | "Baskets" | "Blinds";
export type FilterCategory = "All" | ProductCategory;

export interface BambooProduct {
  id: string;
  name: string;
  type: ProductCategory;
  image: string;
  price?: string;
  desc: string;
  reference?: boolean;
  specs?: { label: string; value: string }[];
}

export interface CategoryShowcase {
  filter: ProductCategory;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

export const WHATSAPP_NUMBER = "917026249372";

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const DEFAULT_WHATSAPP_URL = buildWhatsAppUrl(
  "Hello Ravi Bamboo, I would like to enquire about your products."
);

export const SHOP_INFO = {
  brandName: "ravi bamboo",
  tagline: "BASKETS · BLINDS · LAMPS",
  workshopName: "Sri Lakshmivenkateshwara Bamboo Works",
  addressLines: [
    "Bangalore Gayana Samaja, Muneshwara Temple,",
    "K.R. Road, V.V. Puram, Bengaluru – 560004, Karnataka",
  ],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Bangalore%20Gayana%20Samaja%20Muneshwara%20Temple%20K.R.%20Road%20V.V.%20Puram%20Bengaluru",
  phones: [
    { label: "Orders", display: "+91 70262 49372", href: "tel:+917026249372" },
    { label: "Ravi", display: "+91 99013 89428", href: "tel:+919901389428" },
    {
      label: "Puttalakshmi",
      display: "+91 98459 93696",
      href: "tel:+919845993696",
    },
  ],
};

export const CATEGORY_SHOWCASE: CategoryShowcase[] = [
  {
    filter: "Lamps",
    title: "Bamboo lamps",
    subtitle: "Warm lighting for interiors",
    image: "/images/bamboo/bell.webp",
    alt: "Two broad bamboo pendant lamps",
    objectPosition: "center center",
  },
  {
    filter: "Baskets",
    title: "Bamboo baskets",
    subtitle: "Decorative and everyday pieces",
    image: "/images/bamboo/handle-basket.webp",
    alt: "Handwoven round basket with handle",
    objectPosition: "center 55%",
  },
  {
    filter: "Blinds",
    title: "Bamboo blinds",
    subtitle: "Shade and privacy for your space",
    image: "/images/bamboo/blinds.webp",
    alt: "Brown bamboo roll-up blinds on a terrace",
    objectPosition: "center 51%",
  },
];

export const BAMBOO_CATALOGUE: BambooProduct[] = [
  {
    id: "butterfly",
    name: "Bamboo Butterfly Lamp",
    type: "Lamps",
    image: "/images/bamboo/butterfly.webp",
    price: "₹850",
    desc: "Open-weave hanging lamp with a butterfly silhouette. Height: 10 inches. Diameter: 22 inches. Advertised price ₹850; confirm current price and availability.",
    specs: [
      { label: "Height", value: "10 inches" },
      { label: "Diameter", value: "22 inches" },
      { label: "Advertised price", value: "₹850" },
    ],
  },
  {
    id: "teardrop",
    name: "Teardrop Pendant Lamp",
    type: "Lamps",
    image: "/images/bamboo/teardrop.webp",
    desc: "A rounded teardrop-shaped woven shade for a warm ambient glow.",
  },
  {
    id: "bell",
    name: "Bell Pendant Lamp",
    type: "Lamps",
    image: "/images/bamboo/bell.webp",
    desc: "Wide, bell-shaped woven pendant design for dining rooms and interiors.",
  },
  {
    id: "tiered",
    name: "Tiered Bamboo Lamp",
    type: "Lamps",
    image: "/images/bamboo/tiered.webp",
    desc: "Layered woven shade with a distinctive three-tier silhouette.",
  },
  {
    id: "handle-basket",
    name: "Woven Handle Basket",
    type: "Baskets",
    image: "/images/bamboo/handle-basket.webp",
    desc: "A rounded woven basket with a sturdy curved handle and decorative colored accents.",
  },
  {
    id: "flower-basket",
    name: "Flower Basket Inspiration",
    type: "Baskets",
    image: "/images/bamboo/flower-basket.webp",
    desc: "Reference design from the supplied rural_handicrafts Instagram picture. Ask the shop about similar styles and availability.",
    reference: true,
  },
  {
    id: "blinds",
    name: "Bamboo Roll-Up Blinds",
    type: "Blinds",
    image: "/images/bamboo/blinds.webp",
    desc: "Natural woven blinds for windows, balconies and terraces. Enquire about sizes and installation requirements.",
  },
  {
    id: "workshop",
    name: "Woven Lamp Shades",
    type: "Lamps",
    image: "/images/bamboo/workshop.webp",
    desc: "Woven bamboo lampshades in quantities. Contact the shop for designs, measurements and rates.",
  },
];

export const FILTER_OPTIONS: { value: FilterCategory; label: string }[] = [
  { value: "All", label: "All products" },
  { value: "Lamps", label: "Lamps" },
  { value: "Baskets", label: "Baskets" },
  { value: "Blinds", label: "Blinds" },
];
