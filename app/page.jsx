import IntroStatement from "@/components/home/IntroStatement";
import Hero from "../components/home/Hero";
import Marquee from "@/components/home/Marquee";
import CategoriesSection from "@/components/home/CategoriesSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <IntroStatement />
      <Marquee />
      <CategoriesSection />
    </main>
  );
}
