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
    <section className="relative w-full py-12 md:py-16 bg-surface border-y border-[3px] border-line overflow-hidden">{/* No gradient accent, flat surface */}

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
              className="panel py-6 px-4 text-center"
            >
              <div className="font-display font-bold text-chalk mb-2" style={{ fontSize: "clamp(1.875rem, 5vw, 3.75rem)" }}>
                {idx === 2 ? `${Math.round(stat.value)}%` : formatNumber(Math.round(stat.value))}
              </div>
              <div className="text-chalk-dim text-sm md:text-base">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Mobile: Marquee scroll */}
        <div className="sm:hidden overflow-hidden">
          <motion.div
            className="flex gap-12 whitespace-nowrap px-4"
            animate={{ x: "-100%" }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            {[...stats, ...stats].map((stat, idx) => (
              <div key={idx} className="flex-shrink-0 py-4">
                <div className="font-display font-bold text-chalk" style={{ fontSize: "clamp(1.5rem, 4vw, 2.5rem)" }}>
                  {idx < stats.length && idx === 2
                    ? `${Math.round(displayStats[idx].value)}%`
                    : formatNumber(Math.round(displayStats[idx % stats.length].value))}
                </div>
                <div className="text-chalk-dim text-base mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
