import type { services } from "@/lib/site-config";

type Slug = (typeof services)[number]["slug"];

/**
 * General trade knowledge about each kind of job, for the service pages.
 * [OWNER TO REVIEW] Cut anything RDA Landscape doesn't actually do. Keep out
 * prices, response times, guarantees, and equipment claims.
 */
export interface ServiceDetail {
  jobs: { title: string; text: string }[];
  steps: string[];
  timing: string;
  faqs: { q: string; a: string }[];
}

export const serviceDetail: Record<Slug, ServiceDetail> = {
  landscaping: {
    jobs: [
      { title: "Beds and edging", text: "Old mulch and weeds come out, the edge is cut clean, and the bed is reshaped so it frames the house instead of crowding it." },
      { title: "Mulch", text: "Two to three inches holds moisture and slows weeds. It should be kept back from trunks and siding." },
      { title: "Planting", text: "Shrubs, trees, and perennials picked for the sun, shade, and drainage of the spot, spaced for their grown size." },
      { title: "Sod", text: "The ground is cleared and graded first, then sod is laid tight with staggered seams and watered in." },
      { title: "Walkways and walls", text: "Hardscaping lasts when the base under it is dug, leveled, and compacted properly." },
      { title: "Cleanups", text: "Spring and fall resets: leaves, dead growth, cutbacks, and fresh edges." },
    ],
    steps: ["Look at the space and hear what you want", "Agree on plants, materials, and the price", "Clear, prep, install, and clean up"],
    timing: "Spring and fall are the easiest seasons on new plantings. Hardscaping and cleanups can be done most of the year when the ground allows.",
    faqs: [
      { q: "How often should mulch be redone?", a: "Most beds look best topped up once a year, usually in spring." },
      { q: "When is the best time to plant?", a: "In Louisville, early fall and spring avoid the worst of the summer heat." },
      { q: "What should I have ready?", a: "Photos, rough sizes, and any picture of a yard you like." },
    ],
  },
  "lawn-maintenance": {
    jobs: [
      { title: "Mowing", text: "Cut on a regular schedule, never taking more than about a third of the blade at once." },
      { title: "Edging and trimming", text: "Clean lines along walks and drives, and trimming around beds, fences, and posts." },
      { title: "Fertilizing", text: "Timed feedings. Cool-season grass, common in Louisville, benefits most from fall applications." },
      { title: "Aeration and overseeding", text: "Pulling small plugs relieves compacted soil so seed, water, and air get in. Early fall is ideal." },
      { title: "Weed control", text: "Preventing crabgrass in early spring and spot-treating broadleaf weeds as they show." },
      { title: "Leaf removal", text: "Leaves left matted over winter smother grass, so they get cleared before they do." },
    ],
    steps: ["Walk the yard and set a schedule", "Mow, edge, trim, and blow off hard surfaces", "Adjust as the season changes"],
    timing: "Mowing runs roughly April through October. Aeration and seeding belong in early fall, pre-emergent in early spring.",
    faqs: [
      { q: "Weekly or every other week?", a: "Weekly suits spring growth. Every other week can work in a slow, dry summer." },
      { q: "How short should grass be cut?", a: "Tall fescue does well around three to four inches, which shades out weeds." },
      { q: "Do I need to be home?", a: "Usually not, as long as gates are open and pets are inside." },
    ],
  },
  "snow-removal": {
    jobs: [
      { title: "Driveway plowing", text: "Snow is pushed to agreed spots that don't block the garage, walks, or drainage." },
      { title: "Walks and entries", text: "Sidewalks, steps, and porches are cleared by shovel or blower where a plow can't go." },
      { title: "Salting and de-icing", text: "Applied to stop bonding and refreezing, with care around plants and new concrete." },
      { title: "Seasonal contracts", text: "For people who want their place on the list settled before winter. Never required." },
      { title: "Per-storm calls", text: "Book a single storm when you need it." },
      { title: "Commercial lots", text: "Ask about walks and small lots that need to be open before business hours." },
    ],
    steps: ["Tell us what needs clearing before the storm", "Agree where the snow goes", "Clear and treat once it falls"],
    timing: "Get on the list before the forecast. Calls are heaviest the morning of a storm.",
    faqs: [
      { q: "Do I need a contract?", a: "No. Contracts are available but not required." },
      { q: "Should I mark anything?", a: "Yes. Stake drive edges and point out curbs, drains, or raised spots." },
      { q: "Should parked cars be moved?", a: "If you can. A clear driveway gets a cleaner result." },
    ],
  },
  "junk-removal": {
    jobs: [
      { title: "Furniture and appliances", text: "Couches, mattresses, washers, and other bulky items carried out and hauled." },
      { title: "Yard waste", text: "Brush, limbs, and piles left from storms or cleanups." },
      { title: "Cleanouts", text: "Garages, basements, sheds, and move-out leftovers." },
      { title: "Construction debris", text: "Scrap from small remodels and demo." },
      { title: "Single items", text: "One thing too big for your car is a fine job." },
      { title: "What to ask about first", text: "Paint, chemicals, fuel, and tires have special disposal rules, so mention them up front." },
    ],
    steps: ["Send photos of the pile", "Agree on a price and a time", "Load it, haul it, and sweep up"],
    timing: "Any time of year. Spring cleanouts and moving season fill up first.",
    faqs: [
      { q: "Do I have to move it outside?", a: "No. Just say where it is and whether there are stairs." },
      { q: "What can't be taken?", a: "Hazardous materials generally need a dedicated disposal site. Ask if unsure." },
      { q: "How is it priced?", a: "Mostly by how much space it takes, plus weight and access." },
    ],
  },
  "pressure-washing": {
    jobs: [
      { title: "Driveways and walks", text: "Surface cleaning lifts dirt, algae, and many stains from concrete." },
      { title: "Siding", text: "Washed at low pressure with cleaner, so water isn't forced behind panels." },
      { title: "Decks", text: "Wood needs a gentle touch to clean without furring or gouging the boards." },
      { title: "Patios", text: "Pavers and slabs cleared of growth that gets slick when wet." },
      { title: "Fences", text: "Wood and vinyl fences brought back from gray and green." },
      { title: "Gutter faces", text: "Brightening the dark streaks on the outside of gutters." },
    ],
    steps: ["Check the surfaces and pick the right pressure", "Move or cover what shouldn't get wet", "Wash, rinse, and look it over with you"],
    timing: "Spring through fall, on days safely above freezing.",
    faqs: [
      { q: "Will it damage my siding or deck?", a: "Too much pressure can. The right method depends on the material." },
      { q: "Do you need my water?", a: "Usually an outdoor spigot is used. Let us know if yours is off or missing." },
      { q: "Will every stain come out?", a: "Not always. Oil and rust can leave a shadow." },
    ],
  },
  "window-cleaning": {
    jobs: [
      { title: "Exterior glass", text: "Washed and squeegeed to remove pollen, dust, and water spots." },
      { title: "Interior glass", text: "Cleaned with floors and sills protected." },
      { title: "Screens", text: "Removed, cleaned, and put back where they came from." },
      { title: "Tracks and sills", text: "The grime that stops windows sliding gets cleared out." },
      { title: "Storefronts", text: "Glass doors and display windows for small businesses." },
      { title: "After other work", text: "Pairs well with pressure washing: wash the house first, then the glass." },
    ],
    steps: ["Count windows and note any hard-to-reach ones", "Protect the inside and remove screens", "Wash, detail, and reinstall"],
    timing: "Spring and fall are popular, after pollen and before the holidays.",
    faqs: [
      { q: "How often should windows be cleaned?", a: "Once or twice a year suits most homes." },
      { q: "Should I move anything?", a: "Clear sills and a small space in front of inside windows." },
      { q: "Can hard water spots come off?", a: "Often, though old mineral etching may stay." },
    ],
  },
};
