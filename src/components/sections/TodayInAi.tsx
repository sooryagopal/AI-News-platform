"use client";

import { motion } from "framer-motion";
import { Clock, ExternalLink } from "lucide-react";

const newsItems = [
  {
    title: "OpenAI Announces Next-Gen GPT Architecture",
    summary: "The new model promises 100x efficiency and near-instant reasoning capabilities across multimodal inputs.",
    source: "TechCrunch",
    time: "2 hours ago",
    category: "LLMs"
  },
  {
    title: "Google DeepMind Solves Fusion Plasma Control",
    summary: "AI successfully controls plasma in a tokamak reactor, a major leap towards limitless clean energy.",
    source: "Nature",
    time: "5 hours ago",
    category: "Science"
  },
  {
    title: "Apple Intelligence Rolls Out Globally",
    summary: "Siri gets a massive upgrade with on-device generative AI, prioritizing user privacy and contextual awareness.",
    source: "The Verge",
    time: "8 hours ago",
    category: "Consumer AI"
  }
];

export default function TodayInAi() {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Today in AI</h2>
        <p className="text-gray-400 text-lg">The most critical updates from the last 24 hours.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {newsItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="glass-panel p-8 rounded-3xl flex flex-col h-full relative group cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-transparent to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 transition-colors duration-500 rounded-3xl pointer-events-none" />
            
            <div className="flex justify-between items-start mb-6 relative z-10">
              <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-blue-200">
                {item.category}
              </span>
              <ExternalLink size={16} className="text-gray-500 group-hover:text-white transition-colors" />
            </div>

            <h3 className="text-2xl font-semibold mb-4 leading-snug group-hover:text-blue-400 transition-colors duration-300 relative z-10">
              {item.title}
            </h3>
            
            <p className="text-gray-400 mb-8 flex-grow relative z-10 leading-relaxed">
              {item.summary}
            </p>

            <div className="flex items-center gap-4 text-xs text-gray-500 relative z-10 mt-auto border-t border-white/10 pt-4">
              <span className="font-medium text-gray-300">{item.source}</span>
              <div className="flex items-center gap-1">
                <Clock size={12} />
                {item.time}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
