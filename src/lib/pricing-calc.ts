import { calculator, packages } from "@/content/pricing";

export type CalcInput = {
  videos: number;
  style: string;
  duration: string;
  hooks: number;
  creators: number;
  rawFootage: boolean;
  rush: boolean;
  usage: string;
  languages: number;
  ratios: string[];
};

export type CalcLine = { label: string; amount: number };

export type CalcResult = {
  base: number | null;
  baseLabel: string;
  from: boolean;
  addOns: CalcLine[];
  total: number | null;
  quoteItems: string[];
  suggestion: string | null;
};

export const defaultCalcInput: CalcInput = {
  videos: 1,
  style: "faceless",
  duration: "15-30",
  hooks: 1,
  creators: 1,
  rawFootage: false,
  rush: false,
  usage: "organic",
  languages: 1,
  ratios: ["9:16"],
};

export function calculateEstimate(input: CalcInput): CalcResult {
  const style = calculator.styles.find((s) => s.id === input.style) ?? calculator.styles[0];
  const videos = Math.max(1, Math.min(calculator.maxVideos, Math.round(input.videos)));
  const quoteItems: string[] = [];
  const addOns: CalcLine[] = [];
  const prices = calculator.addOnPrices;

  let base: number | null = null;
  let baseLabel = `${videos} × ${style.label}`;
  if (videos >= calculator.partnershipFrom) {
    quoteItems.push(`${videos} videos — quoted as a Monthly Creative Partnership`);
    baseLabel = "Monthly Creative Partnership";
  } else if (style.rate === null) {
    quoteItems.push(`${style.label} production`);
  } else {
    base = style.rate * videos;
    baseLabel = `${videos} × ${style.label} at $${style.rate}`;
  }

  const addOn = (count: number, price: number | null, label: string) => {
    if (count <= 0) return;
    if (price === null) quoteItems.push(label);
    else addOns.push({ label, amount: price * count });
  };

  const duration = calculator.durations.find((d) => d.id === input.duration);
  if (duration && !duration.included) quoteItems.push(`Video duration: ${duration.label}`);
  const usage = calculator.usage.find((u) => u.id === input.usage);
  if (usage && !usage.included) quoteItems.push(`Advertising usage: ${usage.label}`);

  const extraHooks = Math.max(0, input.hooks - 1);
  addOn(extraHooks, prices.extraHook, `${extraHooks} additional hook${extraHooks === 1 ? "" : "s"} per video`);
  const extraCreators = Math.max(0, input.creators - 1);
  addOn(extraCreators, prices.extraCreator, `${extraCreators} additional creator${extraCreators === 1 ? "" : "s"}`);
  addOn(input.rawFootage ? 1 : 0, prices.rawFootage, "Raw footage");
  addOn(input.rush ? 1 : 0, prices.rush, "Rush delivery");
  const extraLang = Math.max(0, input.languages - 1);
  addOn(extraLang, prices.extraLanguage, `${extraLang} additional language${extraLang === 1 ? "" : "s"}`);
  const extraRatios = Math.max(0, input.ratios.length - 1);
  addOn(extraRatios, prices.extraRatio, `${extraRatios} additional aspect ratio${extraRatios === 1 ? "" : "s"}`);

  const bundle = calculator.bundles.find((b) => b.videos === videos);
  const pkg = bundle ? packages.find((p) => p.id === bundle.packageId) : undefined;
  const suggestion =
    pkg && pkg.price !== null
      ? `The ${pkg.name} package covers ${videos} advertisements from $${pkg.price}, with extra hooks and two revision rounds.`
      : null;

  const total = base === null ? null : base + addOns.reduce((sum, l) => sum + l.amount, 0);
  return { base, baseLabel, from: style.from, addOns, total, quoteItems, suggestion };
}

export function summarizeCalc(input: CalcInput, result: CalcResult): string {
  const style = calculator.styles.find((s) => s.id === input.style)?.label ?? input.style;
  const lines = [
    `Videos: ${input.videos}`,
    `Style: ${style}`,
    `Duration: ${calculator.durations.find((d) => d.id === input.duration)?.label ?? input.duration}`,
    `Hooks per video: ${input.hooks}`,
    `Creators: ${input.creators}`,
    `Languages: ${input.languages}`,
    `Aspect ratios: ${input.ratios.join(", ") || "9:16"}`,
    `Usage: ${calculator.usage.find((u) => u.id === input.usage)?.label ?? input.usage}`,
    `Raw footage: ${input.rawFootage ? "Yes" : "No"}`,
    `Rush delivery: ${input.rush ? "Yes" : "No"}`,
    result.total === null ? "Estimate: custom quotation" : `Estimate: ${result.from ? "from " : ""}$${result.total}`,
  ];
  if (result.quoteItems.length) lines.push(`To be quoted: ${result.quoteItems.join("; ")}`);
  return lines.join("\n");
}
