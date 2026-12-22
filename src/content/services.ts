import type { Faq } from "./faq";

export type Service = {
  slug: string;
  n: string;
  name: string;
  short: string;
  headline: string;
  description: string;
  problems: string[];
  deliverables: string[];
  concepts: { title: string; text: string }[];
  pricing: string;
  faqs: Faq[];
  /** id of the portfolio artwork used as this service's visual */
  art: string;
  seoTitle: string;
  seoDescription: string;
};

export const services: Service[] = [
  {
    slug: "ugc-ads", n: "01", name: "Creator-Style UGC Ads", short: "Relatable, creator-led advertisements filmed around your product.",
    headline: "Ads that feel like a recommendation.",
    description: "Creator-style UGC puts your product in a real person's hands. We script the story, brief the creator and edit the footage into a short advertisement built around one clear message.",
    problems: ["Polished brand ads are being scrolled past.", "You need a steady supply of fresh creative to test.", "Finding, briefing and managing creators takes time you don't have."],
    deliverables: ["Talking-head advertisements", "Product demonstrations", "Unboxing videos", "Lifestyle content", "Problem-solution advertisements", "Authentic creator experiences"],
    concepts: [{ title: "First impressions", text: "A creator opens the product for the first time and reacts to one standout detail." }, { title: "The routine", text: "The product shown inside an everyday routine, start to finish." }, { title: "Problem, then solution", text: "A familiar frustration, followed by a simple demonstration of the fix." }],
    pricing: "Creator-style advertisements start from $79 per video. Creator fees and product shipping may be additional.",
    faqs: [{ q: "Do I need to send my product?", a: "For creator-led filming, yes. Shipping is arranged with you and may be an additional cost." }, { q: "Can I choose the creator?", a: "Tell us your preferences in the brief. Where we can, we share suitable creator options before filming." }],
    art: "keep-it-simple",
    seoTitle: "UGC Ads — Creator-Style UGC Video Production", seoDescription: "Creator-style UGC ads for ecommerce and DTC brands: talking-head ads, product demonstrations, unboxings and problem-solution videos.",
  },
  {
    slug: "ai-video-ads", n: "02", name: "AI Video Advertisements", short: "AI-assisted concepts, visuals and variations, reviewed by people.",
    headline: "More creative variations, with human judgment.",
    description: "We use AI to speed up ideation, generate product environments and produce variations and localized versions of an advertisement. Every asset uses authorized likenesses and licensed voices, and is reviewed before delivery.",
    problems: ["Testing many variations is slow and expensive to produce.", "You need the same advertisement in several languages.", "A full shoot isn't practical for every idea."],
    deliverables: ["AI-assisted advertising concepts", "Authorized AI avatars", "AI-generated product environments", "Licensed AI voiceovers", "Multilingual advertising creatives", "AI-assisted ad variations", "Creative localization"],
    concepts: [{ title: "One script, five openings", text: "The same advertisement with different opening hooks for testing." }, { title: "Localized cut", text: "A single creative adapted with licensed voiceovers for additional markets." }, { title: "Product in a new setting", text: "Your product placed in AI-generated environments that match the campaign." }],
    pricing: "AI video advertisements are quoted per project, based on the number of variations and languages.",
    faqs: [{ q: "Will the ad say it was made with AI?", a: "We tell you which parts are AI-assisted so you can follow the disclosure rules of each advertising platform." }, { q: "Do you use real people's likenesses?", a: "Only with authorization. We do not create misleading endorsements." }],
    art: "make-an-impression",
    seoTitle: "AI Video Ads — AI Video Advertising Agency", seoDescription: "AI-assisted video advertisements: concepts, authorized AI avatars, licensed voiceovers, multilingual creatives and ad variations with human review.",
  },
  {
    slug: "faceless-ugc", n: "03", name: "Faceless UGC", short: "Product-first videos with hands, screens and voiceover.",
    headline: "The product is the main character.",
    description: "Faceless UGC keeps attention on the product: hands-only demonstrations, close-ups, screen recordings and voiceover. It is quick to produce and a practical way to start testing video advertising.",
    problems: ["You want video ads without on-camera talent.", "Your product needs to be shown, not described.", "You want a low-cost way to test an idea."],
    deliverables: ["Hands-only demonstrations", "Product-focused videos", "Screen recordings", "Voiceover advertisements", "Lifestyle B-roll", "Product comparisons using accurate information"],
    concepts: [{ title: "Hands-only demo", text: "A close, overhead demonstration of how the product is used." }, { title: "Three reasons", text: "Three short product moments, each with one caption." }, { title: "Side by side", text: "A fair comparison built only on accurate product information." }],
    pricing: "Faceless advertisements start at $49 per video with the Starter package.",
    faqs: [{ q: "Is a voiceover included?", a: "Captions are included. Voiceover can be added to your quotation." }],
    art: "ready-for-your-routine",
    seoTitle: "Faceless UGC Videos — Product-Focused Video Ads", seoDescription: "Faceless UGC videos: hands-only demonstrations, product-focused videos, screen recordings and voiceover advertisements from $49.",
  },
  {
    slug: "product-videos", n: "04", name: "Product Commercials", short: "Cinematic short-form commercials for launches and stores.",
    headline: "Give the product its moment.",
    description: "Short commercials that present your product with considered lighting, movement and sound. Suited to launches, store pages and premium positioning.",
    problems: ["Your product pages rely on still images.", "A launch needs a centrepiece video.", "Premium products need premium presentation."],
    deliverables: ["Cinematic product advertisements", "E-commerce product videos", "Product launches", "Luxury product presentations", "Short-form commercial storytelling"],
    concepts: [{ title: "The reveal", text: "Silhouette to full product in a single lit move." }, { title: "Detail study", text: "Macro shots of material, finish and function." }, { title: "Launch teaser", text: "A short countdown-style cut for a release date." }],
    pricing: "Product commercials are quoted per project, based on the production approach.",
    faqs: [{ q: "Can this be made without shipping the product?", a: "Some concepts can use AI-generated environments with your product images. We'll tell you what is realistic for your product." }],
    art: "make-an-impression",
    seoTitle: "Product Video Production — Product Commercials", seoDescription: "Cinematic product commercials and ecommerce product videos for launches, store pages and premium product presentation.",
  },
  {
    slug: "app-saas-ads", n: "05", name: "SaaS and Mobile Application Ads", short: "Screen-led advertisements that show what the product does.",
    headline: "Show the product working.",
    description: "We turn software into short, clear advertisements: screen recordings, motion graphics and captions that walk a viewer through one valuable action.",
    problems: ["Your product is hard to explain in a sentence.", "Feature lists aren't converting.", "You need onboarding and advertising content from the same footage."],
    deliverables: ["Software walkthroughs", "App demonstrations", "Feature explanations", "Screen-recording advertisements", "Product onboarding videos", "AI tool demonstrations"],
    concepts: [{ title: "One task, start to finish", text: "A single job completed in the product in under thirty seconds." }, { title: "Before and after", text: "The messy way, then the way your product handles it." }, { title: "Feature spotlight", text: "One feature, explained with motion graphics and captions." }],
    pricing: "SaaS and app advertisements are quoted per project. See our playable concept, Organize Your Day, in the portfolio.",
    faqs: [{ q: "Do you need access to our product?", a: "A demo account or screen recordings are enough. We can also rebuild key screens as motion graphics." }],
    art: "organize-your-day",
    seoTitle: "SaaS Video Advertising & Mobile App Video Ads", seoDescription: "SaaS and mobile app video ads: software walkthroughs, app demonstrations, feature explainers and screen-recording advertisements.",
  },
  {
    slug: "video-editing", n: "06", name: "Short-Form Video Editing", short: "Your footage, edited for Reels, Shorts and TikTok-style feeds.",
    headline: "Footage in. Feed-ready out.",
    description: "Send us your footage and we edit it into short-form videos with captions, cleaned audio and motion graphics, including cut-downs from long-form content.",
    problems: ["Raw footage is sitting unused.", "Long videos aren't being repurposed.", "Edits lack captions and pacing."],
    deliverables: ["Instagram Reels", "YouTube Shorts", "TikTok-style videos", "Captions", "Audio enhancement", "Motion graphics", "Long-form content repurposing"],
    concepts: [{ title: "Long to short", text: "One long video cut into several standalone clips." }, { title: "Caption-led cut", text: "An edit that reads clearly with the sound off." }, { title: "Series format", text: "A repeatable template for recurring content." }],
    pricing: "Editing is quoted by the number of videos and the amount of source footage.",
    faqs: [{ q: "What do I need to send?", a: "Your source footage, brand guidelines and any references you like." }],
    art: "everyday-audio",
    seoTitle: "Short-Form Video Editing — Reels, Shorts & TikTok", seoDescription: "Short-form video editing for Instagram Reels, YouTube Shorts and TikTok-style videos with captions, audio enhancement and motion graphics.",
  },
  {
    slug: "creative-strategy", n: "07", name: "Creative Strategy", short: "Research, hooks, scripts and storyboards before you film.",
    headline: "Decide what to say before you shoot.",
    description: "Strategy work for teams that produce in-house or want direction first: advertising research, hook development, scripts, storyboards and a plan of variations to test.",
    problems: ["You're producing content without a clear angle.", "Every ad opens the same way.", "You need scripts your own team or creators can film."],
    deliverables: ["Advertising research", "Hook development", "Scriptwriting", "Storyboarding", "Creative testing variations", "Campaign ideation"],
    concepts: [{ title: "Hook bank", text: "A set of opening lines organised by angle." }, { title: "Script pack", text: "Ready-to-film scripts with shot notes." }, { title: "Testing plan", text: "Which variations to produce first, and why." }],
    pricing: "Creative strategy is quoted per project. Try the Creative Lab for a free starting concept.",
    faqs: [{ q: "Can strategy be bought without production?", a: "Yes. You can take the scripts and storyboards to your own team or creators." }],
    art: "upgrade-your-workspace",
    seoTitle: "Creative Strategy for Video Advertising", seoDescription: "Advertising research, hook development, scriptwriting, storyboarding and creative testing plans for short-form video campaigns.",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
