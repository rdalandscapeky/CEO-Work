import { services } from "@/lib/site-config";

type Slug = (typeof services)[number]["slug"];

/** Search-page copy. Describe the work only: no prices, counts, or claims that need proof. */
export const servicePages: Record<Slug, { title: string; intro: string; ask: string }> = {
  landscaping: {
    title: "Landscaping in Louisville, KY",
    intro:
      "Overgrown beds and thin mulch are the first thing people notice. We design, install, and clean up beds, plantings, sod, and walkways around your home.",
    ask: "Send a photo of each bed or area and tell us what you want it to look like.",
  },
  "lawn-maintenance": {
    title: "Lawn Care and Mowing in Louisville, KY",
    intro:
      "Weekly or bi-weekly mowing with edging and trimming, plus fertilizing, aeration, overseeding, weed control, and leaf removal through the season.",
    ask: "Send a photo of the front and back yard and say how often you want us out.",
  },
  "snow-removal": {
    title: "Snow Removal in Louisville, KY",
    intro:
      "Driveway plowing, walkway clearing, and salting, either per storm or for the season. Set it up before the next snow so you are not searching during one.",
    ask: "Send a photo of your driveway and walks and say if you want per-storm or seasonal service.",
  },
  "junk-removal": {
    title: "Junk Removal in Louisville, KY",
    intro:
      "Furniture, appliances, brush, construction debris, and garage or basement cleanouts, from a single item to a full load.",
    ask: "Send a photo of the pile or items and say where they are (curb, garage, basement).",
  },
  "pressure-washing": {
    title: "Pressure Washing in Louisville, KY",
    intro:
      "Washing for driveways, walkways, siding, decks, patios, and fences to clear off built-up dirt and grime.",
    ask: "Send a photo of each surface you want washed.",
  },
  "window-cleaning": {
    title: "Window Cleaning in Louisville, KY",
    intro:
      "Inside and outside window washing for homes and storefronts, with screens, tracks, and sills.",
    ask: "Tell us roughly how many windows you have and whether you want inside, outside, or both.",
  },
};
