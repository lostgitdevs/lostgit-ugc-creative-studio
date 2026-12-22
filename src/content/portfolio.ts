/**
 * Portfolio content. Every project is an original spec advertisement.
 * To replace artwork with real media, set `video` (and `poster`) on a project.
 */
export type Scene = { time: string; title: string; note: string };
export type Project = {
  slug: string;
  n: string;
  title: string;
  industry: string;
  category: "Beauty" | "Electronics" | "Fragrance" | "SaaS" | "Fitness" | "Workspace";
  format: string;
  duration: number;
  objective: string;
  hook: string;
  storyboard: Scene[];
  script: string[];
  /** A real, hosted video file. Leave undefined to show the storyboard. */
  video?: string;
  /** "player" projects have a coded, playable concept. */
  playable?: boolean;
};

export const projects: Project[] = [
  {
    slug: "keep-it-simple", n: "01", title: "Keep It Simple", industry: "Skincare", category: "Beauty", format: "Creator-style UGC", duration: 25,
    objective: "Introduce a facial serum as the one step worth keeping in a simplified routine.",
    hook: "I cut my routine down to one step. This is the one I kept.",
    storyboard: [
      { time: "0–4s", title: "Creator holding facial serum", note: "Eye-level, natural window light. Hook delivered to camera." },
      { time: "4–9s", title: "Dropper close-up", note: "Macro of the dropper lifting from the bottle." },
      { time: "9–14s", title: "Texture demonstration", note: "A single drop on the back of the hand, spread once." },
      { time: "14–20s", title: "Product application", note: "Applied to the cheek in two calm strokes." },
      { time: "20–25s", title: "Final product presentation", note: "Bottle placed on the shelf, label to camera." },
    ],
    script: ["I cut my routine down to one step.", "This is the one I kept.", "It's light, it sinks in fast and it doesn't feel sticky.", "Two drops, morning and night.", "Simple is working for me."],
  },
  {
    slug: "everyday-audio", n: "02", title: "Everyday Audio", industry: "Consumer Electronics", category: "Electronics", format: "Problem-solution UGC", duration: 25,
    objective: "Position wireless earbuds as the fix for an everyday frustration.",
    hook: "If this is still in your pocket, watch this.",
    storyboard: [
      { time: "0–4s", title: "Tangled wired earphones", note: "Pulled from a pocket in a knot." },
      { time: "4–9s", title: "Wireless earbuds reveal", note: "Case placed on the table, one clean move." },
      { time: "9–13s", title: "Charging case opening", note: "Close-up of the lid and the status light." },
      { time: "13–18s", title: "Bluetooth pairing", note: "Phone screen confirms the connection." },
      { time: "18–25s", title: "Lifestyle demonstration", note: "Walking outside, hands free." },
    ],
    script: ["If this is still in your pocket, watch this.", "No wires. Open the case and they connect.", "That's it. That's the setup.", "Pocket to playing in a few seconds."],
  },
  {
    slug: "make-an-impression", n: "03", title: "Make an Impression", industry: "Luxury Fragrance", category: "Fragrance", format: "Cinematic faceless commercial", duration: 20,
    objective: "Present a fragrance with a premium, atmospheric product film.",
    hook: "No voiceover. Light, glass and one line of text.",
    storyboard: [
      { time: "0–4s", title: "Dramatic bottle silhouette", note: "Backlit bottle against darkness." },
      { time: "4–8s", title: "Golden lighting", note: "Warm light sweeps across the glass." },
      { time: "8–12s", title: "Perfume cap removal", note: "Slow lift, shallow depth of field." },
      { time: "12–16s", title: "Slow-motion fragrance mist", note: "Mist catches the light." },
      { time: "16–20s", title: "Final product hero shot", note: "Bottle centred, title appears." },
    ],
    script: ["[On-screen text] Some things are noticed before a word is said.", "[On-screen text] Make an impression."],
  },
  {
    slug: "organize-your-day", n: "04", title: "Organize Your Day", industry: "SaaS", category: "SaaS", format: "Screen recording and motion graphics", duration: 30, playable: true,
    objective: "Show a productivity app turning scattered notes into an organized day.",
    hook: "Your to-do list is in six different places.",
    storyboard: [
      { time: "0–5s", title: "Scattered notes", note: "Sticky notes drift across the screen." },
      { time: "5–10s", title: "Productivity application", note: "The app window opens." },
      { time: "10–15s", title: "Task creation", note: "A task is typed and added." },
      { time: "15–20s", title: "Priority selection", note: "Priority set to high." },
      { time: "20–25s", title: "Completed tasks", note: "Tasks are checked off one by one." },
      { time: "25–30s", title: "Organized dashboard", note: "The finished day, in one view." },
    ],
    script: ["Your to-do list is in six different places.", "Put it in one.", "Add a task in seconds.", "Decide what matters first.", "Then get it done.", "Organize your day."],
  },
  {
    slug: "ready-for-your-routine", n: "05", title: "Ready for Your Routine", industry: "Fitness", category: "Fitness", format: "Lifestyle UGC", duration: 25,
    objective: "Show a reusable water bottle as part of a daily workout routine.",
    hook: "Everything in my gym bag has to earn its place.",
    storyboard: [
      { time: "0–5s", title: "Preparing a workout bag", note: "Items packed one by one." },
      { time: "5–9s", title: "Reusable water bottle", note: "Bottle goes in last, held to camera." },
      { time: "9–14s", title: "Filling demonstration", note: "Filled at the tap, ice added." },
      { time: "14–19s", title: "Lid demonstration", note: "Lid closed, bottle turned upside down." },
      { time: "19–25s", title: "Outdoor lifestyle footage", note: "A run, then a drink." },
    ],
    script: ["Everything in my gym bag has to earn its place.", "This one comes everywhere.", "Fill it, close it, it doesn't leak.", "Ready when I am."],
  },
  {
    slug: "upgrade-your-workspace", n: "06", title: "Upgrade Your Workspace", industry: "Technology and Lifestyle", category: "Workspace", format: "Before-and-after demonstration", duration: 25,
    objective: "Demonstrate a desk accessory set through a clear before-and-after.",
    hook: "Same desk. Ten minutes apart.",
    storyboard: [
      { time: "0–4s", title: "Cluttered workspace", note: "Overhead shot of the desk before." },
      { time: "4–9s", title: "Desk accessories", note: "Accessories laid out in a row." },
      { time: "9–14s", title: "Keyboard and mouse placement", note: "Placed on the desk mat." },
      { time: "14–19s", title: "Cable organization", note: "Cables clipped and routed." },
      { time: "19–25s", title: "Final workspace transformation", note: "Overhead match cut to the finished desk." },
    ],
    script: ["Same desk. Ten minutes apart.", "A mat, a stand and a few cable clips.", "Everything has a place now.", "This is the upgrade."],
  },
];

export const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))] as const;
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
