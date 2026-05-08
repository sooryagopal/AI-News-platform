"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const timelineEvents = [
  {
    day: "Monday",
    date: "Oct 24",
    title: "Claude 3.5 Sonnet Updated",
    description: "Anthropic releases significant updates to Sonnet, improving coding benchmarks by 15% and reducing latency.",
  },
  {
    day: "Tuesday",
    date: "Oct 25",
    title: "Midjourney v6.5 Alpha",
    description: "New alpha testing begins for Midjourney v6.5, featuring unparalleled photorealism and text generation accuracy.",
  },
  {
    day: "Wednesday",
    date: "Oct 26",
    title: "Tesla Optimus Factory Integration",
    description: "Tesla deploys first wave of fully autonomous Optimus humanoid robots in their Texas Gigafactory.",
  },
  {
    day: "Thursday",
    date: "Oct 27",
    title: "OpenAI 'Strawberry' Rumors",
    description: "Leaked internal documents suggest OpenAI is close to releasing their secretive reasoning-focused model.",
  },
];

export default function TimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-32 px-6 max-w-5xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="mb-24 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">7-Day Timeline</h2>
        <p className="text-gray-400 text-lg">A look back at the week that changed everything.</p>
      </motion.div>

      <div className="relative">
        {/* Animated Timeline Line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2">
          <motion.div
            style={{ height: lineHeight }}
            className="w-full bg-gradient-to-b from-blue-500 to-purple-500 shadow-[0_0_10px_rgba(56,189,248,0.5)]"
          />
        </div>

        {timelineEvents.map((event, index) => {
          const isEven = index % 2 === 0;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={`relative flex items-center mb-16 ${
                isEven ? "md:flex-row-reverse" : "md:flex-row"
              } flex-row`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-black border-2 border-blue-500 md:-translate-x-1/2 -translate-x-[7px] z-10 shadow-[0_0_15px_rgba(56,189,248,0.8)]" />

              {/* Content */}
              <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${isEven ? "md:pr-16 md:text-right" : "md:pl-16 md:text-left"}`}>
                <div className="glass-panel p-8 rounded-3xl hover:scale-[1.02] transition-transform duration-500 group relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-transparent to-purple-500/0 group-hover:from-blue-500/5 group-hover:to-purple-500/5 transition-colors duration-500 pointer-events-none" />
                  
                  <div className={`flex items-baseline gap-3 mb-3 relative z-10 ${isEven ? "md:justify-end" : "justify-start"}`}>
                    <span className="text-sm font-bold text-blue-400 uppercase tracking-widest">{event.day}</span>
                    <span className="text-xs text-gray-500">{event.date}</span>
                  </div>
                  <h3 className="text-2xl font-semibold mb-4 text-white relative z-10">
                    {event.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed relative z-10">
                    {event.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
