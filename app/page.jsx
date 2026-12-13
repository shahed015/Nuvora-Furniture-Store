import IntroStatement from "@/components/home/IntroStatement";
import Hero from "../components/home/Hero";
import Marquee from "@/components/home/Marquee";
import CategoriesSection from "@/components/home/CategoriesSection";
import CraftSection from "@/components/home/CraftSection";
import StatsSection from "@/components/home/StatsSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <IntroStatement />
      <Marquee />
      <CategoriesSection />
      <CraftSection />
      <StatsSection />
    </main>
  );
}
