"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Flame } from "lucide-react";

const trendingTopics = [
  { rank: "01", title: "AGI Timelines Accelerated", tags: ["AGI", "Predictions"] },
  { rank: "02", title: "Open Source Models Close the Gap", tags: ["Open Source", "Meta", "Mistral"] },
  { rank: "03", title: "EU AI Act Takes Effect", tags: ["Regulation", "Policy"] },
  { rank: "04", title: "Robotics meets Foundation Models", tags: ["Robotics", "Embodied AI"] },
  { rank: "05", title: "AI in Drug Discovery Breakthroughs", tags: ["Healthcare", "Biology"] },
];

export default function TrendingNow() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <section ref={targetRef} className="relative h-[200vh] bg-black">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="px-6 md:px-12 max-w-[100vw] mx-auto w-full mb-12 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
            <Flame className="text-red-500" size={24} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Trending Now</h2>
        </div>

        <motion.div style={{ x }} className="flex gap-8 px-6 md:px-12 w-[250vw] md:w-[200vw]">
          {trendingTopics.map((topic, index) => (
            <div
              key={index}
              className="w-[300px] md:w-[500px] shrink-0 glass-panel p-8 md:p-10 rounded-3xl group relative overflow-hidden hover:scale-[1.02] transition-transform duration-500"
            >
              <div className="absolute top-0 right-0 p-8 text-7xl md:text-8xl font-black text-white/5 group-hover:text-white/10 transition-colors pointer-events-none">
                {topic.rank}
              </div>
              <h3 className="text-2xl md:text-4xl font-semibold mb-6 mt-12 md:mt-16 group-hover:text-blue-400 transition-colors duration-300">
                {topic.title}
              </h3>
              <div className="flex flex-wrap gap-2 relative z-10">
                {topic.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-white/10 bg-white/5 text-xs md:text-sm text-gray-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
