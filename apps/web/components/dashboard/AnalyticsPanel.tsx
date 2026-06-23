"use client";

/**
 * NextPlay Collective — AnalyticsPanel component
 * Displays athlete analytics: followers, engagement, audience fit, match count, top score
 * Uses SVG and pure divs for spark/bar visuals (no chart library)
 */

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { formatNumber } from "@/lib/utils";
import type { AthleteProfile } from "@/lib/types";

interface AnalyticsPanelProps {
  profile: AthleteProfile;
  topScore?: number;
  totalMatches?: number;
  className?: string;
}

function StatCard({
  label,
  value,
  unit,
  color,
  sparkData
}: {
  label: string;
  value: string | number;
  unit?: string;
  color: "blaze" | "volt" | "azure" | "gold";
  sparkData?: number[];
}) {
  const colorClasses = {
    blaze: "text-blaze",
    volt: "text-volt",
    azure: "text-azure",
    gold: "text-gold"
  };

  const colorBgClasses = {
    blaze: "bg-blaze/10",
    volt: "bg-volt/10",
    azure: "bg-azure/10",
    gold: "bg-gold/10"
  };

  return (
    <motion.div
      className={cn(
        "p-4 rounded-xl border border-line bg-surface-2",
        colorBgClasses[color]
      )}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex justify-between items-start mb-2">
        <label className="text-xs font-semibold text-chalk-dim uppercase tracking-wider">
          {label}
        </label>
        {sparkData && sparkData.length > 0 && (
          <svg
            viewBox={`0 0 ${sparkData.length * 8} 40`}
            className="w-12 h-6"
            preserveAspectRatio="none"
          >
            <polyline
              points={sparkData
                .map(
                  (v, i) =>
                    `${i * 8},${40 - (v / 100) * 35}`
                )
                .join(" ")}
              fill="none"
              stroke={`rgb(var(--c-${color}))`}
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        )}
      </div>

      <div className="flex items-baseline gap-1">
        <motion.span
          className={cn("text-2xl font-bold", colorClasses[color])}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.3 }}
        >
          {value}
        </motion.span>
        {unit && (
          <span className={cn("text-xs", colorClasses[color])}>{unit}</span>
        )}
      </div>
    </motion.div>
  );
}

export const AnalyticsPanel = React.forwardRef<
  HTMLDivElement,
  AnalyticsPanelProps
>(({ profile, topScore = 0, totalMatches = 0, className }, ref) => {
  // Generate sparkline data for followers (simulated historical data)
  const followerSparkData = React.useMemo(() => {
    const max = profile.followers || 1;
    return Array.from({ length: 8 }, (_, i) => {
      const base = (i / 7) * 0.85 + 0.15; // 15-100% of current
      const noise = Math.random() * 0.15;
      return Math.min(100, (base + noise) * (profile.followers / max));
    });
  }, [profile.followers]);

  // Generate sparkline for engagement (simulated)
  const engagementSparkData = React.useMemo(() => {
    return Array.from({ length: 8 }, () => {
      return profile.engagementRate + (Math.random() - 0.5) * 2;
    });
  }, [profile.engagementRate]);

  return (
    <motion.div
      ref={ref}
      className={cn("space-y-6", className)}
    >
      <h2 className="headline text-xl">Analytics</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Followers"
          value={formatNumber(profile.followers)}
          color="volt"
          sparkData={followerSparkData}
        />

        <StatCard
          label="Engagement Rate"
          value={profile.engagementRate.toFixed(1)}
          unit="%"
          color="blaze"
          sparkData={engagementSparkData}
        />

        <StatCard
          label="Audience Fit"
          value={profile.audienceFit}
          unit="/100"
          color="azure"
        />

        <StatCard
          label="Top Match Score"
          value={Math.round(topScore)}
          unit="/100"
          color="gold"
        />
      </div>

      {/* Horizontal bar for total matches */}
      <motion.div
        className="p-4 rounded-xl border border-line bg-surface-2 bg-volt/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.3 }}
      >
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-semibold text-chalk-dim uppercase tracking-wider">
            Total Matches
          </label>
          <span className="text-sm font-semibold text-volt">
            {totalMatches} match{totalMatches !== 1 ? "es" : ""}
          </span>
        </div>

        <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-volt to-blaze rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(100, (totalMatches / 50) * 100)}%` }}
            transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
});

AnalyticsPanel.displayName = "AnalyticsPanel";
