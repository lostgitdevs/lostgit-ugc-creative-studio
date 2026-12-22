/** Central pricing configuration. All amounts are in USD. */
export type Package = {
  id: string;
  name: string;
  price: number | null;
  from: boolean;
  summary: string;
  includes: string[];
};

export const currency = "USD";

export const packages: Package[] = [
  { id: "starter", name: "Starter", price: 49, from: false, summary: "One faceless advertisement to test a single idea.", includes: ["One faceless advertisement", "15–30 seconds", "One creative concept", "Scriptwriting", "Captions", "One revision", "Organic usage"] },
  { id: "creator", name: "Creator", price: 79, from: true, summary: "One creator-style advertisement with a product demonstration.", includes: ["One creator-style advertisement", "15–30 seconds", "Scriptwriting", "Product demonstration", "Professional editing", "One revision", "Organic usage"] },
  { id: "growth", name: "Growth", price: 199, from: true, summary: "Three advertisements across multiple creative angles.", includes: ["Three advertisements", "Multiple creative angles", "Three opening hooks", "Scriptwriting", "Captions", "Two revision rounds", "Platform-ready exports"] },
  { id: "campaign", name: "Campaign", price: 349, from: true, summary: "Five advertisements with hook variations and planning.", includes: ["Five advertisements", "Multiple creative concepts", "Hook variations", "Creative planning", "Professional editing", "Two revision rounds", "Platform-ready delivery"] },
  { id: "partnership", name: "Monthly Creative Partnership", price: null, from: false, summary: "Recurring creative production on custom terms.", includes: ["Recurring creative production", "Monthly advertising concepts", "Multiple video variations", "Dedicated project coordination", "Custom deliverables"] },
];

export const pricingNote =
  "Creator fees, shipping, raw footage, extended licensing and paid advertising usage may be additional. Everything is confirmed in your quotation before work begins.";

/**
 * Calculator rules.
 * - Per-video rates come from the Starter and Creator packages.
 * - A style with rate null has no published price and is sent for quotation.
 * - An add-on with price null has no published price: it is listed under
 *   "requires a custom quotation" and never added to the total.
 *   Set a number here to have the calculator charge for it.
 */
export const calculator = {
  styles: [
    { id: "faceless", label: "Faceless", rate: 49 as number | null, from: false },
    { id: "creator", label: "Creator-style", rate: 79 as number | null, from: true },
    { id: "ai", label: "AI video", rate: null as number | null, from: false },
    { id: "saas", label: "SaaS / app demo", rate: null as number | null, from: false },
    { id: "commercial", label: "Product commercial", rate: null as number | null, from: false },
  ],
  durations: [
    { id: "15-30", label: "15–30 seconds", included: true },
    { id: "30-60", label: "30–60 seconds", included: false },
    { id: "60+", label: "Over 60 seconds", included: false },
  ],
  usage: [
    { id: "organic", label: "Organic only", included: true },
    { id: "paid-3", label: "Paid ads · 3 months", included: false },
    { id: "paid-6", label: "Paid ads · 6 months", included: false },
    { id: "paid-12", label: "Paid ads · 12 months", included: false },
  ],
  ratios: ["9:16", "1:1", "4:5", "16:9"],
  maxVideos: 20,
  /** Above this many videos the whole project is quoted as a partnership. */
  partnershipFrom: 10,
  bundles: [
    { videos: 3, packageId: "growth" },
    { videos: 5, packageId: "campaign" },
  ],
  addOnPrices: {
    extraHook: null as number | null,
    extraCreator: null as number | null,
    rawFootage: null as number | null,
    rush: null as number | null,
    extraLanguage: null as number | null,
    extraRatio: null as number | null,
  },
} as const;
