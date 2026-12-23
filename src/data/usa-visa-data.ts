export type VisaCategoryId =
  | "student"
  | "employment"
  | "tourist-business"
  | "h1b-refused";

export type ServiceGuaranteeId =
  | "fast-process"
  | "expert-guidance"
  | "support-247"
  | "trusted-service";

export interface VisaCategory {
  id: VisaCategoryId;
  title: string;
  codes: string;
  fullLabel: string;
  badgeText: string;
  headline: string;
  description: string;
  idealFor: string;
  keyChecklist: string[];
  highlights: string[];
  whatsappText: string;
}

export interface ServiceGuarantee {
  id: ServiceGuaranteeId;
  title: string;
  subtitle: string;
  description: string;
}

export interface VisaJourneyStep {
  step: string;
  title: string;
  description: string;
  badge: string;
}

export interface VisaFaq {
  question: string;
  answer: string;
}

export const VISA_BRAND = {
  name: "USA Visa Services",
  shortName: "USA",
  subtitle: "Visa Services",
  tagline: "Your Journey Our Guidance",
  bannerHeadline: "Professional Assistance for All USA Visa Categories",
  confidenceCalloutLead: "Plan Your US Trip or Career with",
  confidenceCalloutAccent: "Confidence!",
  contactLead: "Contact Us",
  contactSub: "for any assistance",
  phoneRaw: "7416038671",
  phoneDisplay: "+91 74160 38671",
  whatsappUrl: "https://wa.me/917416038671",
  telUrl: "tel:+917416038671",
  trustStrip: [
    "Genuine Process",
    "No Advance Payment",
    "Fast Confirmation",
    "24/7 Support",
  ],
} as const;

export const VISA_CATEGORIES: VisaCategory[] = [
  {
    id: "student",
    title: "Student Visa",
    codes: "F1, F2, M1, M2",
    fullLabel: "Student Visa (F1, F2, M1, M2)",
    badgeText: "Academic & Vocational",
    headline: "University, College & Dependent Student Visa Guidance",
    description:
      "Complete end-to-end assistance for prospective US students and their dependents — from I-20 & SEVIS fee validation to spotless DS-160 filing, financial proof organization, and confident consular mock interviews.",
    idealFor: "Undergraduate, Master's, PhD, STEM & Vocational Students + Dependents",
    keyChecklist: [
      "Valid Passport & Form I-20",
      "SEVIS I-901 Fee Receipt",
      "DS-160 Confirmation & Appointment Letter",
      "Academic Transcripts, Test Scores & Financial Proof",
    ],
    highlights: [
      "F1 Academic & M1 Vocational application accuracy",
      "F2 / M2 spouse & child dependent documentation",
      "Loan, sponsorship & liquid fund presentation",
      "1-on-1 university & post-study intent interview prep",
    ],
    whatsappText:
      "Hello USA Visa Services, I need assistance with a USA Student Visa (F1/F2/M1/M2).",
  },
  {
    id: "employment",
    title: "Employment Based Visa",
    codes: "H1, H4, L1, L2, O1",
    fullLabel: "Employment Based Visa (H1, H4, L1, L2, O1)",
    badgeText: "Work & Career",
    headline: "Work Authorization, Intra-Company & Extraordinary Ability Visas",
    description:
      "Structured consular stamping and petition support for skilled professionals, executives, extraordinary talent, and accompanying family members relocating or renewing work authorization in the United States.",
    idealFor: "IT Specialists, Corporate Transferees, Researchers & Dependents",
    keyChecklist: [
      "I-797 Approval Notice / Blanket L1 Petition",
      "LCA (Labor Condition Application) & Offer Letter",
      "DS-160 & Employer Verification Packet",
      "Marriage / Birth Certificates for H4 & L2 Dependents",
    ],
    highlights: [
      "H1B & H4 dependent stamping & Dropbox guidance",
      "L1A / L1B intra-company & L2 family alignment",
      "O1 extraordinary ability dossier & evidence prep",
      "Fast OFC biometric & consulate slot monitoring",
    ],
    whatsappText:
      "Hello USA Visa Services, I would like guidance for a USA Employment Based Visa (H1/H4/L1/L2/O1).",
  },
  {
    id: "tourist-business",
    title: "Tourist and Business Visa",
    codes: "B1 / B2",
    fullLabel: "Tourist and Business Visa (B1/B2)",
    badgeText: "Travel & Commerce",
    headline: "Visitor, Family Travel & Corporate Business Visa Support",
    description:
      "Hassle-free preparation for leisure travel, visiting family in the US, attending conferences, client meetings, or trade expos — focused on strong home-country ties and crisp DS-160 consistency.",
    idealFor: "Tourists, Parents Visiting Family, Business Travelers & Conference Delegates",
    keyChecklist: [
      "Valid Passport & Clean Travel History Summary",
      "Invitation Letter / Hotel & Conference Itinerary",
      "Employment, Business Ownership & Tax Returns",
      "Bank Statements & Strong Home-Ties Evidence",
    ],
    highlights: [
      "Accurate B1 Business & B2 Tourism DS-160 filing",
      "Family / parent sponsorship & invitation review",
      "Strong financial & home-country ties structuring",
      "Fast appointment scheduling & interview rehearsal",
    ],
    whatsappText:
      "Hello USA Visa Services, I need help applying for a USA Tourist / Business Visa (B1/B2).",
  },
  {
    id: "h1b-refused",
    title: "H1B Fresher / Refused Cases",
    codes: "214(b) & 221(g)",
    fullLabel: "H1B Fresher / Refused Cases",
    badgeText: "Specialized Case Review",
    headline: "Dedicated Strategy for First-Time H1B & Refused Visa Re-Applications",
    description:
      "Tailored case analysis for first-time H1B applicants and applicants recovering from previous 214(b) rejections or 221(g) administrative holds. We identify gaps honestly and rebuild your interview readiness.",
    idealFor: "First-Time H1B Stampers & Previously Refused Applicants Seeking Clarity",
    keyChecklist: [
      "Previous Refusal Slip (214(b) / 221(g)) Review",
      "Prior DS-160 & Interview Q&A Reconstruction",
      "Updated Employer / Client Letter & Role Clarity",
      "Targeted Mock Interview for Tough Consular Questions",
    ],
    highlights: [
      "Honest refusal root-cause audit before re-applying",
      "H1B fresher client-project & role articulation",
      "221(g) document submission & follow-up checklist",
      "No Advance Payment — genuine transparent guidance",
    ],
    whatsappText:
      "Hello USA Visa Services, I need assistance with an H1B Fresher or previously Refused Visa case.",
  },
];

export const SERVICE_GUARANTEES: ServiceGuarantee[] = [
  {
    id: "fast-process",
    title: "Fast Process",
    subtitle: "Rapid DS-160 & Slot Tracking",
    description:
      "Quick profile onboarding, same-day form drafting, and proactive monitoring for earlier OFC and consular interview dates.",
  },
  {
    id: "expert-guidance",
    title: "Expert Guidance",
    subtitle: "Category & Interview Specialists",
    description:
      "Personalized document verification and realistic mock interviews tailored to Student, Work, Visitor, and Refused visa cases.",
  },
  {
    id: "support-247",
    title: "24/7 Support",
    subtitle: "Always-On WhatsApp & Phone",
    description:
      "Direct assistance whenever you have urgent consular updates, slot alerts, or document questions on 7416038671.",
  },
  {
    id: "trusted-service",
    title: "Trusted Service",
    subtitle: "Genuine & No Advance Payment",
    description:
      "100% genuine documentation practices with clear communication and zero advance payment required to get started.",
  },
];

export const VISA_JOURNEY_STEPS: VisaJourneyStep[] = [
  {
    step: "01",
    title: "Free Case Evaluation",
    description:
      "Share your travel or career goal on WhatsApp or via our form. We recommend the exact visa category with zero advance payment.",
    badge: "No Advance Payment",
  },
  {
    step: "02",
    title: "DS-160 & Document Audit",
    description:
      "We prepare and cross-check every DS-160 detail, financial record, invitation, or I-797/I-20 packet to prevent avoidable errors.",
    badge: "Genuine Process",
  },
  {
    step: "03",
    title: "OFC & Consular Scheduling",
    description:
      "Receive timely guidance for biometric (VAC/OFC) and embassy/consulate interview slots with rapid confirmation updates.",
    badge: "Fast Confirmation",
  },
  {
    step: "04",
    title: "Mock Interview & Readiness",
    description:
      "Rehearse likely visa officer questions tailored to your profile — including H1B fresher and prior refusal cases — so you walk in confident.",
    badge: "24/7 Support",
  },
];

export const VISA_FAQS: VisaFaq[] = [
  {
    question: "Do I need to pay any advance fee before starting my application?",
    answer:
      "No. We follow a No Advance Payment policy. You receive a genuine case assessment and clear process roadmap before any commitment.",
  },
  {
    question: "Can you help if my US visa was previously refused under 214(b) or placed under 221(g)?",
    answer:
      "Yes. We specialize in H1B fresher and refused visa cases. We review your prior DS-160, refusal circumstances, and interview answers to address gaps before you re-apply.",
  },
  {
    question: "Which US visa categories do you support?",
    answer:
      "We assist across all major US non-immigrant visa categories: Student (F1, F2, M1, M2), Employment Based (H1, H4, L1, L2, O1), Tourist & Business (B1/B2), and H1B Fresher / Refused cases.",
  },
  {
    question: "How quickly can I reach an advisor for urgent slot or document questions?",
    answer:
      "Our team provides 24/7 support via WhatsApp and direct phone call at +91 74160 38671 (7416038671).",
  },
];
