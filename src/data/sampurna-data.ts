export type Language = "en" | "te";

export interface PhoneLine {
  number: string;
  display: string;
  label: Record<Language, string>;
  badge?: Record<Language, string>;
  isPrimary?: boolean;
  isWhatsapp?: boolean;
}

export interface ServiceItem {
  id: string;
  icon: "home" | "clock" | "wind" | "building" | "droplets" | "shield";
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  description: Record<Language, string>;
  points: Record<Language, string[]>;
  image?: string;
  imageAlt?: Record<Language, string>;
  featured?: boolean;
  badge?: Record<Language, string>;
}

export interface ProcessStep {
  step: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  time: Record<Language, string>;
}

export interface FaqItem {
  id: string;
  question: Record<Language, string>;
  answer: Record<Language, string>;
}

export const BRAND = {
  nameEn: "Sampurna Septic Tank",
  nameTe: "సంపూర్ణ సెప్టిక్ ట్యాంక్",
  shortName: {
    en: "Sampurna",
    te: "సంపూర్ణ",
  },
  subTitle: {
    en: "Septic Tank Cleaning Services",
    te: "సెప్టిక్ ట్యాంక్ క్లీనింగ్ సేవలు",
  },
  tagline: {
    en: "Our Service is Proof of Cleanliness!",
    te: "స్వచ్ఛతకు మా సేవే నిదర్శనం!",
  },
  locationShort: {
    en: "Press Colony, Mansoorabad, Hyderabad",
    te: "హైదరాబాద్, మన్సూరాబాద్, ప్రెస్ కాలనీ",
  },
  locationFull: {
    en: "Press Colony, Mansoorabad, LB Nagar Zone, Hyderabad, Telangana",
    te: "ప్రెస్ కాలనీ, మన్సూరాబాద్, ఎల్.బి. నగర్ జోన్, హైదరాబాద్, తెలంగాణ",
  },
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=Press+Colony+Mansoorabad+Hyderabad",
  whatsappNumber: "918185999988",
  primaryPhone: "8185999988",
};

export const PHONE_LINES: PhoneLine[] = [
  {
    number: "8185999988",
    display: "81859 99988",
    label: {
      en: "Primary Dispatch & WhatsApp",
      te: "ప్రధాన బుకింగ్ & వాట్సాప్",
    },
    badge: { en: "24/7 Fast Line", te: "24/7 ఫాస్ట్ లైన్" },
    isPrimary: true,
    isWhatsapp: true,
  },
  {
    number: "9603625899",
    display: "96036 25899",
    label: {
      en: "Direct Vacuum Truck Hotline",
      te: "డైరెక్ట్ వాక్యూమ్ ట్యాంకర్ లైన్",
    },
    badge: { en: "On Truck", te: "వాహనం నంబర్" },
  },
  {
    number: "9110719565",
    display: "91107 19565",
    label: {
      en: "Emergency & Support Desk",
      te: "అత్యవసర & సహాయక నంబర్",
    },
    badge: { en: "Support", te: "సహాయం" },
  },
];

export const NAV_ITEMS: { id: string; label: Record<Language, string> }[] = [
  { id: "services", label: { en: "Services", te: "సేవలు" } },
  { id: "media", label: { en: "Video & Poster", te: "వీడియో & పోస్టర్" } },
  { id: "process", label: { en: "How It Works", te: "పని విధానం" } },
  { id: "areas", label: { en: "Areas", te: "సేవా ప్రాంతాలు" } },
  { id: "faq", label: { en: "FAQ", te: "ప్రశ్నలు" } },
  { id: "contact", label: { en: "Book Now", te: "బుక్ చేయండి" } },
];

export const HERO_COPY = {
  ticker: {
    en: "10-Minute Emergency Dispatch in Mansoorabad, Press Colony & Hyderabad",
    te: "మన్సూరాబాద్, ప్రెస్ కాలనీ, హైదరాబాద్‌లో కేవలం 10 నిమిషాల్లోనే అత్యవసర క్లీనింగ్ సేవలు",
  },
  badge: {
    en: "10-Min Emergency Service",
    te: "కేవలం 10 నిమిషాల్లోనే అత్యవసర సేవ",
  },
  question: {
    en: "Is your septic tank overflowing or causing bad odor?",
    te: "మీ ఇంటి సెప్టిక్ ట్యాంక్ నిండిపోయిందా? దుర్వాసనతో ఇబ్బంది పడుతున్నారా?",
  },
  titleLead: {
    en: "Clean, Odor-Free Septic Tank Cleaning in",
    te: "దుర్వాసన లేని హైటెక్ సెప్టిక్ ట్యాంక్ క్లీనింగ్",
  },
  titleAccent: {
    en: "Just 10 Minutes.",
    te: "కేవలం 10 నిమిషాల్లోనే.",
  },
  description: {
    en: "Sampurna Septic Tank brings hi-tech sealed vacuum suction tankers straight to your home, apartment, or commercial building in Mansoorabad, Press Colony & across Hyderabad — zero mess, zero foul smell.",
    te: "సంపూర్ణ సెప్టిక్ ట్యాంక్ అత్యాధునిక హైటెక్ వాక్యూమ్ మిషన్ల ద్వారా మీ ఇల్లు, అపార్ట్‌మెంట్ మరియు కమర్షియల్ బిల్డింగ్‌లకు దుర్వాసన లేకుండా సంపూర్ణ శుభ్రతను అందిస్తుంది.",
  },
  callCta: {
    en: "Call 81859 99988",
    te: "కాల్: 81859 99988",
  },
  whatsappCta: {
    en: "WhatsApp Dispatch",
    te: "వాట్సాప్ బుకింగ్",
  },
  watchVideoCta: {
    en: "Watch Promo Video",
    te: "వీడియో చూడండి",
  },
  trustItems: [
    {
      value: { en: "10 Mins", te: "10 నిమిషాలు" },
      label: { en: "Rapid Emergency Cleaning", te: "అత్యవసర స్థలంలో వేగవంతమైన సేవ" },
    },
    {
      value: { en: "100% Sealed", te: "దుర్వాసన రహితం" },
      label: { en: "Zero Odor Vacuum Suction", te: "హైటెక్ మిషన్‌తో పూర్తి శుభ్రత" },
    },
    {
      value: { en: "Home & Commercial", te: "ఇళ్లు & ఆఫీసులు" },
      label: { en: "Villas, Apartments & Offices", te: "విల్లాలు, అపార్ట్‌మెంట్లు & బిల్డింగ్‌లు" },
    },
  ],
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "home-cleaning",
    icon: "home",
    title: {
      en: "Home & Villa Septic Tank Cleaning",
      te: "ఇంటి మరియు సెప్టిక్ ట్యాంక్ క్లీనింగ్ సేవలు",
    },
    subtitle: {
      en: "Independent Houses & Gated Communities",
      te: "ఇండిపెండెంట్ ఇళ్లు & గేటెడ్ కమ్యూనిటీలు",
    },
    description: {
      en: "Fast, spotless desludging designed specifically for family homes and residential lanes without disturbing neighbors or damaging garden areas.",
      te: "మీ కుటుంబ ఆరోగ్యాన్ని మరియు పరిసరాలను కాపాడుతూ ఇండిపెండెంట్ ఇళ్లు మరియు విల్లాల సెప్టిక్ ట్యాంక్‌లను అత్యంత శుభ్రంగా ఖాళీ చేస్తాము.",
    },
    points: {
      en: [
        "Long coiled suction hoses for narrow lanes",
        "Safe for tiled driveways & lawns",
        "Trained, gloved sanitation crew",
      ],
      te: [
        "ఇరుకైన వీధులకు కూడా సరిపోయే పొడవైన పైపులు",
        "ఇంటి ప్రాంగణం, గార్డెన్ పాడవకుండా భద్రత",
        "గ్లౌజులు ధరించిన అనుభవజ్ఞులైన సిబ్బంది",
      ],
    },
    image: "/images/sampurna/residential-service.jpg",
    imageAlt: {
      en: "Clean residential gated community street in Hyderabad",
      te: "హైదరాబాద్‌లోని పరిశుభ్రమైన విల్లా కమ్యూనిటీ",
    },
  },
  {
    id: "emergency-cleaning",
    icon: "clock",
    title: {
      en: "10-Minute Emergency Cleaning",
      te: "అత్యవసర స్థలంలో కేవలం 10 నిమిషాల్లోనే",
    },
    subtitle: {
      en: "Urgent Overflow & Blockage Relief",
      te: "తక్షణ ఓవర్‌ఫ్లో మరియు బ్లాకేజ్ పరిష్కారం",
    },
    description: {
      en: "Facing an urgent tank overflow before guests arrive or during heavy rains? Call any of our 3 direct lines for rapid hi-tech emergency dispatch.",
      te: "సెప్టిక్ ట్యాంక్ హఠాత్తుగా నిండిపోయి ఓవర్‌ఫ్లో అవుతుందా? మా 3 నంబర్లలో దేనికైనా కాల్ చేయండి — తక్షణమే మా వాహనం చేరుకుని 10 నిమిషాల్లో క్లీన్ చేస్తుంది.",
    },
    points: {
      en: [
        "Direct phone lines — no slow call centers",
        "Stationed near Mansoorabad & Press Colony",
        "Complete pumping in 10 minutes on-site",
      ],
      te: [
        "నేరుగా ఓనర్ & డ్రైవర్‌తో మాట్లాడే సౌకర్యం",
        "మన్సూరాబాద్, ప్రెస్ కాలనీ పరిసరాల్లో సిద్ధం",
        "అత్యాధునిక పద్ధతిలో కేవలం 10 నిమిషాల్లో క్లీనింగ్",
      ],
    },
    featured: true,
    badge: { en: "Most Requested", te: "అత్యవసర సేవ" },
  },
  {
    id: "odor-free-hitech",
    icon: "wind",
    title: {
      en: "Hi-Tech Odor-Free Vacuum Suction",
      te: "హైటెక్ మిషన్ ద్వారా దుర్వాసన లేని శుభ్రత",
    },
    subtitle: {
      en: "Modern Pressure-Controlled Tankers",
      te: "అత్యాధునిక ప్రెషర్ కంట్రోల్ వాక్యూమ్ ట్యాంకర్లు",
    },
    description: {
      en: "Unlike manual or outdated open pumping, our sealed vacuum manifold pulls thick sludge smoothly into the tank while locking foul odors completely inside.",
      te: "పాత పద్ధతులకు భిన్నంగా మా సీల్డ్ హైటెక్ వాక్యూమ్ మిషన్ ద్వారా చెడు వాసన బయటకు రాకుండా సంపూర్ణ శుభ్రతతో ట్యాంక్ క్లీన్ చేయబడును.",
    },
    points: {
      en: [
        "Airtight hose couplings prevent spills",
        "Real-time pressure gauge monitoring",
        "Hygienic, eco-friendly waste handling",
      ],
      te: [
        "లీకేజీ లేని ఎయిర్-టైట్ పైప్ జాయింట్లు",
        "డిజిటల్ & ప్రెషర్ గేజ్ పర్యవేక్షణ",
        "పర్యావరణానికి హాని లేని ఆరోగ్యకరమైన విధానం",
      ],
    },
    image: "/images/sampurna/hitech-operation.jpg",
    imageAlt: {
      en: "Technician connecting hi-tech green vacuum suction hose to valve manifold",
      te: "హైటెక్ వాక్యూమ్ పైప్‌ను కనెక్ట్ చేస్తున్న టెక్నీషియన్",
    },
  },
  {
    id: "commercial-apartments",
    icon: "building",
    title: {
      en: "Apartments & Commercial Buildings",
      te: "అపార్ట్‌మెంట్లు & కమర్షియల్ బిల్డింగ్‌లు",
    },
    subtitle: {
      en: "Offices, Hostels, Hotels & Function Halls",
      te: "ఆఫీసులు, హాస్టళ్లు, హోటళ్లు & ఫంక్షన్ హాళ్లు",
    },
    description: {
      en: "High-capacity vacuum tankers built to handle larger apartment sumps, corporate office complexes, schools, hospitals, and wedding venues.",
      te: "పెద్ద అపార్ట్‌మెంట్లు, ఆఫీస్ కాంప్లెక్స్‌లు, హాస్టళ్లు, హోటళ్లు, ఫంక్షన్ హాళ్ల కోసం భారీ సామర్థ్యం గల ట్యాంకర్లతో నమ్మకమైన సేవలు.",
    },
    points: {
      en: [
        "Heavy-duty high-capacity vacuum tank",
        "Quiet, tidy service during off-peak hours",
        "Scheduled monthly or quarterly contracts",
      ],
      te: [
        "భారీ సామర్థ్యం గల వాక్యూమ్ ట్యాంకర్",
        "ట్రాఫిక్ / రద్దీ లేని సమయాల్లో క్లీనింగ్ సౌకర్యం",
        "నెలవారీ లేదా త్రైమాసిక కాంట్రాక్ట్ సేవలు",
      ],
    },
  },
  {
    id: "silt-dewatering",
    icon: "droplets",
    title: {
      en: "Thick Sludge & Drainage Pumping",
      te: "మడ్డి, సిల్ట్ & డ్రైనేజీ క్లీనింగ్",
    },
    subtitle: {
      en: "Deep Chamber & Overflow Pit Clearing",
      te: "లోతైన చాంబర్లు & ఓవర్‌ఫ్లో పిట్ క్లీనింగ్",
    },
    description: {
      en: "Powerful suction removes accumulated settled sludge and clogged drain liquids so your home’s plumbing flows smoothly again without frequent backups.",
      te: "ట్యాంక్ అడుగున పేరుకుపోయిన మడ్డి, చెత్తను శక్తివంతమైన వాక్యూమ్‌తో పూర్తిగా తొలగించి డ్రైనేజీ సజావుగా వెళ్లేలా చేస్తాము.",
    },
    points: {
      en: [
        "Clears stubborn bottom sediment",
        "Prevents bathroom & sink backflow",
        "Helps extend septic tank life",
      ],
      te: [
        "అడుగున పేరుకున్న మడ్డిని పూర్తిగా తొలగిస్తుంది",
        "బాత్రూమ్ & సింక్ బ్యాక్-ఫ్లో సమస్యకు చెక్",
        "సెప్టిక్ ట్యాంక్ జీవితకాలాన్ని పెంచుతుంది",
      ],
    },
  },
  {
    id: "preventive-check",
    icon: "shield",
    title: {
      en: "Safe Maintenance & Odor Prevention",
      te: "నమ్మకమైన నిర్వహణ & దుర్వాసన నివారణ",
    },
    subtitle: {
      en: "Reliable Periodic Cleaning Reminders",
      te: "సమయానుకూల క్లీనింగ్ & భద్రత",
    },
    description: {
      en: "Avoid unpleasant smells and emergency overflows before monsoon season with routine, affordable preventive septic tank cleaning.",
      te: "వర్షాకాలంలో ఇబ్బందులు రాకుండా ముందస్తుగా నమ్మకమైన ధరలతో రెగ్యులర్ సెప్టిక్ ట్యాంక్ క్లీనింగ్ సేవలు పొందండి.",
    },
    points: {
      en: [
        "Transparent upfront pricing over phone",
        "Ideal before festivals, events & monsoons",
        "Friendly local Hyderabad service team",
      ],
      te: [
        "ఫోన్‌లోనే స్పష్టమైన మరియు సరసమైన ధరలు",
        "పండుగలు, శుభకార్యాలు & వర్షాకాలానికి ముందు ఉత్తమం",
        "స్థానిక హైదరాబాద్ నమ్మకమైన సేవా బృందం",
      ],
    },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: { en: "Call or WhatsApp", te: "కాల్ లేదా వాట్సాప్" },
    description: {
      en: "Share your location in Mansoorabad, Press Colony, or nearby Hyderabad plus your approximate tank type.",
      te: "మన్సూరాబాద్, ప్రెస్ కాలనీ లేదా హైదరాబాద్‌లో మీ లొకేషన్ మరియు ట్యాంక్ వివరాలను తెలియజేయండి.",
    },
    time: { en: "1 Min", te: "1 నిమిషం" },
  },
  {
    step: "02",
    title: { en: "Rapid Truck Dispatch", te: "వాహనం తక్షణ బయలుదేరడం" },
    description: {
      en: "Our red-and-yellow hi-tech vacuum tanker heads straight to your gate with heavy-duty coiled green hoses.",
      te: "మా హైటెక్ వాక్యూమ్ ట్యాంకర్ పొడవైన పైపులతో నేరుగా మీ ఇంటి గేటు వద్దకు చేరుకుంటుంది.",
    },
    time: { en: "Fast Arrival", te: "వేగవంతం" },
  },
  {
    step: "03",
    title: { en: "Sealed 10-Min Cleaning", te: "10 నిమిషాల్లో హైటెక్ క్లీనింగ్" },
    description: {
      en: "Trained gloved technicians connect the airtight suction valve and pump cleanly with zero foul odor.",
      te: "గ్లౌజులు ధరించిన సిబ్బంది ఎయిర్-టైట్ పైప్‌ను అమర్చి దుర్వాసన లేకుండా కేవలం 10 నిమిషాల్లో క్లీన్ చేస్తారు.",
    },
    time: { en: "10 Mins", te: "10 నిమిషాలు" },
  },
  {
    step: "04",
    title: { en: "Spotless Handover", te: "పూర్తి శుభ్రత పరిశీలన" },
    description: {
      en: "Tank cover is secured neatly, hose area is wiped clean, and your home stays fresh and odor-free.",
      te: "ట్యాంక్ మూతను సురక్షితంగా మూసివేసి, పరిసరాలను శుభ్రంగా ఉంచి మీకు అందిస్తాము.",
    },
    time: { en: "100% Clean", te: "పూర్తి శుభ్రం" },
  },
];

export const VIDEO_STORY_POINTS = [
  {
    en: "Stops sink & bathroom backflow and foul odors quickly",
    te: "సింక్, బాత్రూమ్ బ్యాక్-ఫ్లో మరియు దుర్వాసనకు తక్షణ పరిష్కారం",
  },
  {
    en: "Hi-tech pressure-monitored vacuum tanker machine",
    te: "అత్యాధునిక ప్రెషర్ కంట్రోల్డ్ హైటెక్ వాక్యూమ్ మిషన్",
  },
  {
    en: "Clean gloved crew protecting your home & gated community",
    te: "మీ ఇల్లు మరియు కమ్యూనిటీని శుభ్రంగా ఉంచే శిక్షణ పొందిన సిబ్బంది",
  },
  {
    en: "Safe for independent houses, villas, apartments & offices",
    te: "ఇండిపెండెంట్ ఇళ్లు, విల్లాలు, అపార్ట్‌మెంట్లు & ఆఫీసులకు సురక్షితమైన సేవ",
  },
];

export const SERVICE_AREAS: { name: string; nameTe: string; zone: string }[] = [
  { name: "Mansoorabad", nameTe: "మన్సూరాబాద్", zone: "Primary Base" },
  { name: "Press Colony", nameTe: "ప్రెస్ కాలనీ", zone: "Primary Base" },
  { name: "LB Nagar", nameTe: "ఎల్.బి. నగర్", zone: "East Zone" },
  { name: "Nagole", nameTe: "నాగోల్", zone: "East Zone" },
  { name: "Vanasthalipuram", nameTe: "వనస్థలిపురం", zone: "East Zone" },
  { name: "Hastinapuram", nameTe: "హస్తినాపురం", zone: "South-East" },
  { name: "Saroornagar", nameTe: "సరూర్‌నగర్", zone: "Central-East" },
  { name: "Kothapet", nameTe: "కొత్తపేట", zone: "East Zone" },
  { name: "Hayathnagar", nameTe: "హయత్‌నగర్", zone: "East Zone" },
  { name: "Dilsukhnagar", nameTe: "దిల్‌సుఖ్‌నగర్", zone: "Central-East" },
  { name: "Karmanghat", nameTe: "కర్మన్‌ఘాట్", zone: "South-East" },
  { name: "Uppal", nameTe: "ఉప్పల్", zone: "East Zone" },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "odor-free",
    question: {
      en: "Is the septic tank cleaning really odor-free?",
      te: "సెప్టిక్ ట్యాంక్ క్లీనింగ్ నిజంగానే దుర్వాసన లేకుండా జరుగుతుందా?",
    },
    answer: {
      en: "Yes. Our hi-tech vacuum tanker uses airtight heavy-duty green suction hoses and sealed steel valve couplings so waste moves directly into the closed tank without open exposure or lingering foul smell.",
      te: "అవును. మా హైటెక్ వాక్యూమ్ ట్యాంకర్‌లో ఎయిర్-టైట్ గ్రీన్ పైపులు మరియు సీల్డ్ వాల్వ్ కప్లింగ్‌లు ఉంటాయి. కాబట్టి దుర్వాసన బయటకు రాకుండా సంపూర్ణ శుభ్రతతో క్లీనింగ్ జరుగుతుంది.",
    },
  },
  {
    id: "ten-minutes",
    question: {
      en: "What does your '10-minute emergency cleaning' cover?",
      te: "'కేవలం 10 నిమిషాల్లోనే అత్యవసర క్లీనింగ్' అంటే ఏమిటి?",
    },
    answer: {
      en: "Once our high-pressure vacuum tanker reaches your site in Mansoorabad, Press Colony, or nearby Hyderabad areas, our modern suction system empties standard residential septic tanks in about 10 minutes with zero hassle.",
      te: "మా హైటెక్ వాక్యూమ్ ట్యాంకర్ మీ స్థలానికి చేరుకున్న వెంటనే అత్యాధునిక పద్ధతిలో సాధారణ ఇంటి సెప్టిక్ ట్యాంక్‌ను కేవలం 10 నిమిషాల్లోనే పూర్తిగా ఖాళీ చేసి శుభ్రం చేస్తుంది.",
    },
  },
  {
    id: "narrow-lanes",
    question: {
      en: "Can your tanker reach homes in narrow residential lanes?",
      te: "ఇరుకైన వీధుల్లో ఉన్న ఇళ్ల దగ్గరకు కూడా మీ వాహనం వస్తుందా?",
    },
    answer: {
      en: "Yes. Our truck carries extra-long flexible suction hoses so we can park on the nearest main or cross road and cleanly reach tanks inside narrow lanes or rear courtyards. Just mention the distance when calling.",
      te: "అవును. మా వాహనంలో పొడవైన ఫ్లెక్సిబుల్ పైపులు ఉంటాయి. వాహనం వీధి మొదట్లో ఆగినా సులభంగా ఇంటి లోపల ఉన్న ట్యాంక్ వరకు పైప్ వేసి క్లీన్ చేయగలము.",
    },
  },
  {
    id: "commercial-work",
    question: {
      en: "Do you handle apartments, gated communities, and commercial offices?",
      te: "అపార్ట్‌మెంట్లు, గేటెడ్ కమ్యూనిటీలు మరియు ఆఫీస్ బిల్డింగ్‌లకు కూడా సేవలు ఇస్తారా?",
    },
    answer: {
      en: "Absolutely. We serve independent houses, gated villa communities, multi-floor apartments, commercial office complexes, hostels, hotels, and function halls across Hyderabad.",
      te: "ఖచ్చితంగా. ఇండిపెండెంట్ ఇళ్లు, గేటెడ్ విల్లాలు, అపార్ట్‌మెంట్లు, కమర్షియల్ ఆఫీస్ బిల్డింగ్‌లు, హాస్టళ్లు, హోటళ్లు మరియు ఫంక్షన్ హాళ్లన్నింటికీ సేవలు అందిస్తాము.",
    },
  },
  {
    id: "pricing",
    question: {
      en: "How is pricing calculated and how do I book?",
      te: "ధర ఎలా నిర్ణయిస్తారు మరియు ఎలా బుక్ చేసుకోవాలి?",
    },
    answer: {
      en: "Pricing depends on tank size, distance from Mansoorabad/Press Colony, and hose length required. Call 8185999988, 9603625899, or 9110719565 — or send your location via WhatsApp — for an instant upfront quote.",
      te: "ట్యాంక్ సైజు, లొకేషన్ దూరం మరియు పైప్ పొడవును బట్టి సరసమైన ధర నిర్ణయిస్తాము. తక్షణ ధర కోసం 8185999988, 9603625899 లేదా 9110719565 కు కాల్ లేదా వాట్సాప్ చేయండి.",
    },
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/* =====================================================================
   TRI-PARADIGM DESIGN MODES & ADVANCED ESTIMATOR DATA
   ===================================================================== */

export type DesignMode = "fusion" | "skeuo" | "neumorph" | "brutal";

export interface DesignModeOption {
  id: DesignMode;
  code: string;
  label: Record<Language, string>;
  shortDesc: Record<Language, string>;
}

export const DESIGN_MODES: DesignModeOption[] = [
  {
    id: "fusion",
    code: "TRI",
    label: { en: "Tri-Fusion", te: "ట్రై-ఫ్యూజన్" },
    shortDesc: {
      en: "Skeuo + Neumorph + Brutal",
      te: "స్క్యూవో + నియోమార్ఫ్ + బ్రూటల్",
    },
  },
  {
    id: "skeuo",
    code: "SKO",
    label: { en: "Skeuomorphic", te: "స్క్యూవోమార్ఫిక్" },
    shortDesc: {
      en: "Steel, rivets & analog gauges",
      te: "స్టీల్, గేజ్‌లు & బటన్లు",
    },
  },
  {
    id: "neumorph",
    code: "NEO",
    label: { en: "Neumorphic", te: "నియోమార్ఫిక్" },
    shortDesc: {
      en: "Soft extruded dual shadows",
      te: "మృదువైన 3D ఉపరితలం",
    },
  },
  {
    id: "brutal",
    code: "BRT",
    label: { en: "Brutalist", te: "బ్రూటలిస్ట్" },
    shortDesc: {
      en: "Raw ink borders & hard blocks",
      te: "బోల్డ్ ఇండస్ట్రియల్ స్టైల్",
    },
  },
];

export const AREA_ETA_MAP: Record<string, string> = {
  Mansoorabad: "10–15 min",
  "Press Colony": "10–12 min",
  "LB Nagar": "12–18 min",
  Nagole: "15–22 min",
  Vanasthalipuram: "15–22 min",
  Hastinapuram: "16–24 min",
  Saroornagar: "18–25 min",
  Kothapet: "18–26 min",
  Hayathnagar: "20–28 min",
  Dilsukhnagar: "20–28 min",
  Karmanghat: "18–26 min",
  Uppal: "22–30 min",
};

export interface TankPreset {
  id: string;
  label: string;
  capacity: string;
  cleanMins: number;
  baseMin: number;
  baseMax: number;
  desc: Record<Language, string>;
}

export const TANK_PRESETS: TankPreset[] = [
  {
    id: "small",
    label: "3,000 L",
    capacity: "3KL",
    cleanMins: 8,
    baseMin: 1200,
    baseMax: 1600,
    desc: { en: "Small House", te: "చిన్న ఇల్లు" },
  },
  {
    id: "standard",
    label: "5,000 L",
    capacity: "5KL",
    cleanMins: 10,
    baseMin: 1600,
    baseMax: 2200,
    desc: { en: "Home / Villa", te: "ఇల్లు / విల్లా" },
  },
  {
    id: "large",
    label: "7,500 L",
    capacity: "7.5KL",
    cleanMins: 15,
    baseMin: 2300,
    baseMax: 3000,
    desc: { en: "Apartment", te: "అపార్ట్‌మెంట్" },
  },
  {
    id: "commercial",
    label: "10,000 L+",
    capacity: "10KL+",
    cleanMins: 22,
    baseMin: 3200,
    baseMax: 4500,
    desc: { en: "Commercial", te: "కమర్షియల్" },
  },
];

export interface HoseOption {
  id: string;
  ft: number;
  label: Record<Language, string>;
  surcharge: number;
}

export const HOSE_OPTIONS: HoseOption[] = [
  {
    id: "30",
    ft: 30,
    label: { en: "30 ft (Gate Access)", te: "30 అడుగులు (గేటు వద్ద)" },
    surcharge: 0,
  },
  {
    id: "60",
    ft: 60,
    label: { en: "60 ft (Rear Courtyard)", te: "60 అడుగులు (ఇంటి వెనుక)" },
    surcharge: 250,
  },
  {
    id: "100",
    ft: 100,
    label: { en: "100 ft+ (Narrow Lane)", te: "100 అడుగులు+ (ఇరుకైన వీధి)" },
    surcharge: 500,
  },
];

export const MARQUEE_ITEMS: Record<Language, string[]> = {
  en: [
    "10-MINUTE EMERGENCY CLEANING",
    "100% SEALED ODOR-FREE SUCTION",
    "PRESS COLONY & MANSOORABAD BASE",
    "CALL 81859 99988 • 96036 25899 • 91107 19565",
    "HI-TECH PRESSURE-CONTROLLED VACUUM TANKER",
    "OUR SERVICE IS PROOF OF CLEANLINESS!",
  ],
  te: [
    "కేవలం 10 నిమిషాల్లోనే అత్యవసర క్లీనింగ్",
    "దుర్వాసన లేని 100% హైటెక్ శుభ్రత",
    "మన్సూరాబాద్ • ప్రెస్ కాలనీ • హైదరాబాద్",
    "కాల్: 81859 99988 • 96036 25899 • 91107 19565",
    "ఇండిపెండెంట్ ఇళ్లు, అపార్ట్‌మెంట్లు & ఆఫీసులు",
    "స్వచ్ఛతకు మా సేవే నిదర్శనం!",
  ],
};

