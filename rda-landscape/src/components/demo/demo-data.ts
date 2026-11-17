/**
 * Content for the /demo scroll-story page. Everything here is demo copy —
 * Ryland should review wording and swap in real numbers/clips before any
 * of this replaces the live homepage.
 */

export const DEMO_TABS = [
  { id: "mowing", label: "Mowing" },
  { id: "edging", label: "Edging" },
  { id: "patterns", label: "Patterns" },
  { id: "equipment", label: "Equipment" },
  { id: "pricing", label: "Pricing" },
  { id: "service-area", label: "Service area" },
  { id: "faq", label: "FAQ" },
] as const;

export type ChapterVisual = "photo" | "blades";

export interface Chapter {
  /** Anchor id; tabs jump here. */
  id: string;
  step: string;
  title: string;
  body: string;
  visual: ChapterVisual;
  image?: string;
  /**
   * Optional clip in /public/demo/. When set, scrolling scrubs through the
   * video (the effect in the reference reel). Leave undefined until Ryland
   * films it so the page never requests a missing file.
   */
  video?: string;
  sheet: { label: string; value: string }[];
}

export const CHAPTERS: Chapter[] = [
  {
    id: "mowing",
    step: "Step 1 · The pass",
    title: "One straight line, edge to edge.",
    body: "Our Scag V-Ride XL stand-on runs a clean line every week. We alternate direction each visit — grass bent away from you reads light, grass bent toward you reads dark. That's the whole trick.",
    visual: "photo",
    image: "/hero/lawn-stripes.jpg",
    sheet: [
      { label: "Mower", value: "Scag V-Ride XL" },
      { label: "Tight spots", value: "Scag walk-behind" },
      { label: "Clippings", value: "Mulched in" },
    ],
  },
  {
    id: "blades",
    step: "Step 2 · Under the deck",
    title: "Sharp blades. Every single week.",
    body: "A dull blade tears the tip and leaves it brown and frayed. A sharp blade cuts clean, so the lawn stays green and healthy between visits.",
    visual: "blades",
    sheet: [
      { label: "Blades", value: "Sharpened often" },
      { label: "Cut", value: "Clean, not torn" },
      { label: "Result", value: "Greener tips" },
    ],
  },
  {
    id: "edging",
    step: "Step 3 · The edge",
    title: "Head flipped vertical, walking the seam.",
    body: "We turn the Shindaiwa trimmer head on its side and walk the joint between the concrete and the turf. Then the Echo blower clears the drive — nothing left behind.",
    visual: "photo",
    image: "/gallery/mulch-bed-after.jpg",
    sheet: [
      { label: "Trimmer", value: "Shindaiwa" },
      { label: "Blower", value: "Echo" },
      { label: "Debris", value: "Off the drive" },
    ],
  },
];

export const STATS = [
  { value: "Same day", label: "Every week, all season" },
  { value: "Hard edges", label: "Drive, walks & curb" },
  { value: "Blow-off", label: "Nothing left behind" },
  { value: "Free quotes", label: "Exact price on-site" },
];

export const EQUIPMENT = [
  {
    name: "Scag V-Ride XL",
    kind: "Stand-on zero-turn",
    use: "Open lawns and stripes. Fast, even, and light on the turf.",
  },
  {
    name: "Scag walk-behind",
    kind: "Commercial walk-behind",
    use: "Gated backyards, slopes, and spots a rider can't reach.",
  },
  {
    name: "Shindaiwa trimmers",
    kind: "Professional string trimmers",
    use: "Hard edges along drives, walks, and curbs — every visit.",
  },
  {
    name: "Echo blowers",
    kind: "Professional blowers",
    use: "Clippings off the drive, walks, and beds before we leave.",
  },
];

/**
 * [NEEDED FROM RYLAND] Placeholder numbers — not real RDA pricing.
 * Ranges are shown because every yard is different.
 */
export const DEMO_PRICES = {
  sizes: [
    { id: "quarter", label: "¼ acre", hint: "Townhome / small lot", perVisit: 45 },
    { id: "half", label: "½ acre", hint: "Typical single-family", perVisit: 60 },
    { id: "one", label: "1 acre", hint: "Big yard", perVisit: 95 },
    { id: "two", label: "2 acres +", hint: "Estate", perVisit: 160 },
  ],
  frequencies: [
    { id: "weekly", label: "Weekly", hint: "Best stripes", visitsPerMonth: 4.33, visitsPerSeason: 30, multiplier: 1 },
    { id: "biweekly", label: "Every 2 weeks", hint: "Budget pick", visitsPerMonth: 2.17, visitsPerSeason: 15, multiplier: 1.15 },
  ],
  addOns: [
    { id: "edges", label: "Hard edges every visit", hint: "Driveway, walks, curb", price: 10 },
    { id: "striping", label: "Pattern striping", hint: "Straight, checker or diamond", price: 10 },
    { id: "bagging", label: "Bag clippings", hint: "Instead of mulching them in", price: 20 },
  ],
  /** ± spread applied to the point estimate. */
  spread: 0.15,
} as const;

export const DEMO_FAQS = [
  {
    q: "Why a range instead of one price?",
    a: "Every yard is different — slopes, gates, beds and obstacles all change the time it takes. The calculator gets you close; we confirm the exact price after we see the lawn.",
  },
  {
    q: "What equipment do you use?",
    a: "A Scag V-Ride XL stand-on for open lawns, a Scag walk-behind for tight and gated areas, Shindaiwa trimmers for edging, and Echo blowers for cleanup. All professional grade.",
  },
  {
    q: "Can you stripe my lawn in a pattern?",
    a: "Yes — straight, diagonal, checkerboard or diamond. Use the pattern picker above to see how each one gets laid down.",
  },
  {
    q: "Do I need to be home?",
    a: "No. As long as we can get to the yard (unlock gates, pets inside), we'll take care of it and let you know when we're done.",
  },
];
