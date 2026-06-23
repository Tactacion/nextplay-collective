"use client";

/**
 * NextPlay Collective — Stat Band
 * Animated marquee with growing counters for athletes, brands, matches, partnerships
 */

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { formatNumber } from "@/lib/utils";

interface StatItem {
  label: string;
  value: number;
}

const stats: StatItem[] = [
  { label: "Athletes", value: 342 },
  { label: "Brands", value: 87 },
  { label: "Avg Match Score", value: 78 },
  { label: "Active Partnerships", value: 156 }
];

export const StatBand: React.FC = () => {
  const [displayStats, setDisplayStats] = useState<StatItem[]>(stats.map(s => ({ ...s, value: 0 })));

  useEffect(() => {
    const duration = 1.5;
    const steps = 60;
    const interval = (duration * 1000) / steps;

    const timer = setInterval(() => {
      setDisplayStats(prev =>
        prev.map((stat, idx) => {
          const targetValue = stats[idx].value;
          const increment = targetValue / steps;
          const newValue = stat.value + increment;
          return {
            ...stat,
            value: newValue >= targetValue ? targetValue : newValue
          };
        })
      );
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full py-12 md:py-16 bg-surface border-y border-line overflow-hidden">
      {/* Gradient accent */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blaze/5 via-volt/5 to-azure/5"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="relative z-10">
        {/* Desktop: Grid layout */}
        <div className="hidden sm:grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 px-4 sm:px-6 md:px-8 max-w-6xl mx-auto">
          {displayStats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="text-center py-4 px-3"
            >
              <div className="text-3xl md:text-4xl font-display font-bold text-volt mb-2">
                {idx === 2 ? `${Math.round(stat.value)}%` : formatNumber(Math.round(stat.value))}
              </div>
              <div className="text-chalk-dim text-sm md:text-base">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Mobile: Marquee scroll */}
        <div className="sm:hidden overflow-hidden">
          <motion.div
            className="flex gap-8 whitespace-nowrap px-4"
            animate={{ x: "-100%" }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            {[...stats, ...stats].map((stat, idx) => (
              <div key={idx} className="flex-shrink-0 py-4">
                <div className="text-2xl font-display font-bold text-volt">
                  {idx < stats.length && idx === 2
                    ? `${Math.round(displayStats[idx].value)}%`
                    : formatNumber(Math.round(displayStats[idx % stats.length].value))}
                </div>
                <div className="text-chalk-dim text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
