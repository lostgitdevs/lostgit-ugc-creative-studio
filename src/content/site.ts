/** Central site configuration. Edit brand, contact and navigation here. */
export const site = {
  name: "LostGit Creative",
  parent: { name: "LostGit Solutions", url: "https://lostgit.com" },
  tagline: "Create. Connect. Convert.",
  description:
    "LostGit Creative is an AI-assisted UGC advertising and creative production studio making UGC ads, product videos and short-form advertising creatives for brands worldwide.",
  /** Shown publicly and used for user-initiated email drafts. */
  email: "creative@lostgit.com",
  /** Add entries like { label: "Instagram", url: "https://…" } once accounts exist. */
  socials: [] as { label: string; url: string }[],
  /** A booking link (e.g. a calendar tool). Leave empty to show the call request form. */
  bookingUrl: "",
} as const;

export const primaryNav = [
  { label: "Work", to: "/portfolio" },
  { label: "Services", to: "/services" },
  { label: "Process", to: "/process" },
  { label: "Pricing", to: "/pricing" },
  { label: "About", to: "/about" },
] as const;

export const secondaryNav = [
  { label: "Creative Lab", to: "/creative-lab" },
  { label: "FAQ", to: "/faq" },
  { label: "Become a Creator", to: "/creators" },
  { label: "Contact", to: "/contact" },
  { label: "Book a Call", to: "/book-a-call" },
] as const;

export const marqueeItems = [
  "UGC Ads",
  "AI Video Ads",
  "Product Videos",
  "SaaS Demos",
  "Short-Form Content",
  "Creative Strategy",
] as const;

export const industries = [
  { name: "Beauty and Skincare", note: "Texture, routine and result-led storytelling." },
  { name: "Fashion", note: "Try-ons, styling and fit-focused content." },
  { name: "Consumer Electronics", note: "Unboxings and feature demonstrations." },
  { name: "SaaS and AI", note: "Clear walkthroughs of what the product does." },
  { name: "Mobile Applications", note: "Screen-led ads built around one core action." },
  { name: "Fitness", note: "Routine-based lifestyle content." },
  { name: "Food and Beverages", note: "Preparation, pour and first-taste moments." },
  { name: "E-commerce", note: "Product-first creatives for store traffic." },
  { name: "Lifestyle", note: "Everyday use in real settings." },
  { name: "Home and Living", note: "Before-and-after and how-it-fits content." },
] as const;

export const processSteps = [
  { n: "01", title: "Discover", text: "Understand the brand, audience and campaign objective.", detail: "We read your brief, study the product and agree what the advertisement needs to achieve before anything is written." },
  { n: "02", title: "Strategize", text: "Develop hooks, scripts and creative concepts.", detail: "You receive opening hooks, a script and a creative direction to approve before production begins." },
  { n: "03", title: "Produce", text: "Create footage, demonstrations and approved AI assets.", detail: "Creator-led filming, screen recordings and authorized AI-assisted visuals are produced against the approved script." },
  { n: "04", title: "Edit", text: "Add captions, sound design, motion graphics and branding.", detail: "Each cut is paced for short-form viewing, captioned and finished to your brand guidelines." },
  { n: "05", title: "Review", text: "Collect feedback and complete agreed revisions.", detail: "You review the edit and we complete the revision rounds included in your package." },
  { n: "06", title: "Deliver", text: "Deliver optimized advertising creatives with agreed usage rights.", detail: "Final files are exported in the agreed aspect ratios, with usage terms confirmed in writing." },
] as const;

export const blend = [
  { title: "Human creative direction", by: "Human" },
  { title: "AI-assisted ideation", by: "AI-assisted" },
  { title: "Advertising research", by: "Human + AI" },
  { title: "Script development", by: "Human + AI" },
  { title: "Creator-led filming", by: "Human" },
  { title: "Authorized AI-generated visuals", by: "AI-assisted" },
  { title: "Video editing", by: "Human + AI" },
  { title: "Human quality control", by: "Human" },
] as const;
