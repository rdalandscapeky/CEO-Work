import { SeasonPlanner } from "@/components/season-planner";
import { Steps } from "@/components/sections/steps";
import { Ticker } from "@/components/sections/ticker";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Gallery } from "@/components/sections/gallery";
import { About } from "@/components/sections/about";
import { Reviews } from "@/components/sections/reviews";
import { FAQ } from "@/components/sections/faq";
import { QuoteTool } from "@/components/sections/quote-tool";

export default function Home() {
  // Spring = 0. Fixed at build time.
  const season = Math.floor(((new Date().getMonth() + 10) % 12) / 3);
  return (
    <>
      <Hero />
      <Ticker />
      <Services />
      <Gallery />
      <SeasonPlanner initial={season} />
      <Steps />
      <QuoteTool />
      <About />
      <Reviews />
      <FAQ />
    </>
  );
}
