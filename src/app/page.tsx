import HeroSection from "@/components/sections/HeroSection";
import TodayInAi from "@/components/sections/TodayInAi";
import TrendingNow from "@/components/sections/TrendingNow";
import TimelineSection from "@/components/sections/TimelineSection";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      <HeroSection />
      <TodayInAi />
      <TrendingNow />
      <TimelineSection />
    </main>
  );
}
