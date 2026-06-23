"use client";

/**
 * NextPlay Collective — MatchCard component
 * 3D flip card showing match score on front, breakdown + explanation on back
 * Uses .flip-perspective/.flip-inner/.flip-face/.flip-back from globals.css
 * Accessible (aria-pressed, keyboard Enter/Space), respects prefers-reduced-motion
 */

import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Tag } from "@/components/ui/Tag";
import { SportIcon } from "@/components/ui/SportIcon";
import { Tooltip } from "@/components/ui/Tooltip";
import type { MatchView } from "@/lib/types";
import { formatNumber } from "@/lib/utils";

interface MatchCardProps {
  match: MatchView;
  className?: string;
}

const BREAKDOWN_LABELS = {
  audienceFit: "Audience Fit",
  sport: "Sport Alignment",
  geography: "Geography",
  values: "Values",
  budget: "Budget Match",
  opportunity: "Opportunity"
} as const;

const BREAKDOWN_TOOLTIPS = {
  audienceFit:
    "Overlap between your target audience and the brand/athlete's audience",
  sport: "How well the brand/athlete's interests match with your sports focus",
  geography:
    "Alignment of geographic focus areas (national/online brands match anywhere)",
  values: "Shared values and social mission alignment",
  budget: "Range overlap between deal budget expectations",
  opportunity:
    "Match of preferred contract types and opportunity types (e.g. social posts, appearances)"
} as const;

function ScoreGauge({ score }: { score: number }) {
  const percentage = score / 100;
  const circumference = 2 * Math.PI * 45; // r=45
  const strokeDashoffset = circumference * (1 - percentage);

  // Color gradient: blaze (low) -> volt (high)
  const getGaugeColor = (s: number) => {
    if (s >= 80) return "text-volt";
    if (s >= 60) return "text-azure";
    if (s >= 40) return "text-blaze";
    return "text-chalk-dim";
  };

  return (
    <div className="relative inline-flex items-center justify-center w-32 h-32">
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
        {/* Background circle */}
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="rgb(var(--c-line))"
          strokeWidth="6"
        />
        {/* Progress circle */}
        <motion.circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={cn("transition-colors", getGaugeColor(score))}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.div
          className="text-3xl font-bold text-chalk"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {Math.round(score)}
        </motion.div>
        <div className="text-xs text-chalk-dim">match</div>
      </div>
    </div>
  );
}

function BreakdownBar({
  label,
  value,
  tooltip
}: {
  label: string;
  value: number;
  tooltip: string;
}) {
  const getBarColor = (v: number) => {
    if (v >= 80) return "bg-volt";
    if (v >= 60) return "bg-azure";
    if (v >= 40) return "bg-blaze";
    return "bg-chalk-dim";
  };

  return (
    <div className="flex items-center gap-2">
      <div className="text-xs font-medium text-chalk-dim w-16 flex-shrink-0">
        {label}
      </div>
      <div className="flex-1 relative">
        <div className="w-full h-2 bg-surface-2 rounded-full overflow-hidden">
          <motion.div
            className={cn("h-full rounded-full", getBarColor(value))}
            initial={{ width: 0 }}
            animate={{ width: `${value}%` }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        </div>
      </div>
      <Tooltip
        content={tooltip}
        side="right"
        className="flex-shrink-0"
        triggerClassName="text-xs"
      />
    </div>
  );
}

export const MatchCard = React.forwardRef<HTMLDivElement, MatchCardProps>(
  ({ match, className }, ref) => {
    const [isFlipped, setIsFlipped] = useState(false);
    const isAthlete = !!match.athlete;
    const profile = match.athlete || match.brand;

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setIsFlipped(!isFlipped);
      }
    };

    if (!profile) return null;

    const topSports = isAthlete ? match.athlete?.sports.slice(0, 2) : undefined;

    return (
      <div
        ref={ref}
        className={cn(
          "flip-perspective h-80 cursor-pointer",
          className
        )}
        onClick={() => setIsFlipped(!isFlipped)}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-pressed={isFlipped}
        aria-label={`Match card for ${profile.name}, score ${Math.round(
          match.score
        )}`}
      >
        <motion.div
          className="flip-inner w-full h-full"
          animate={{
            rotateY: isFlipped ? 180 : 0
          }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* FRONT: Photo/Logo + Stats */}
          <div
            className={cn(
              "flip-face w-full h-full rounded-2xl border border-line bg-gradient-to-b from-surface-2 to-surface p-6 flex flex-col justify-between",
              "shadow-lg"
            )}
            style={{ backfaceVisibility: "hidden" }}
          >
            {/* Photo/Logo */}
            <div className="flex justify-center mb-4">
              {isAthlete && match.athlete?.photoUrl ? (
                <img
                  src={match.athlete.photoUrl}
                  alt={match.athlete.name}
                  className="w-24 h-24 rounded-full object-cover border-2 border-blaze"
                />
              ) : !isAthlete && match.brand?.logoUrl ? (
                <img
                  src={match.brand.logoUrl}
                  alt={match.brand.name}
                  className="w-24 h-24 rounded-lg object-cover border-2 border-volt"
                />
              ) : (
                <div className="w-24 h-24 rounded-lg bg-surface-2 border-2 border-chalk-dim flex items-center justify-center">
                  <span className="text-chalk-dim text-2xl">
                    {profile.name[0]?.toUpperCase()}
                  </span>
                </div>
              )}
            </div>

            {/* Name */}
            <h3 className="text-xl font-bold text-center text-chalk mb-2 truncate">
              {profile.name}
            </h3>

            {/* Key stats */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              {isAthlete && match.athlete ? (
                <>
                  <div className="bg-surface rounded-lg p-2 text-center">
                    <div className="text-xs text-chalk-dim">Followers</div>
                    <div className="text-sm font-semibold text-volt">
                      {formatNumber(match.athlete.followers)}
                    </div>
                  </div>
                  <div className="bg-surface rounded-lg p-2 text-center">
                    <div className="text-xs text-chalk-dim">Engagement</div>
                    <div className="text-sm font-semibold text-blaze">
                      {match.athlete.engagementRate.toFixed(1)}%
                    </div>
                  </div>
                </>
              ) : !isAthlete && match.brand ? (
                <>
                  <div className="bg-surface rounded-lg p-2 text-center">
                    <div className="text-xs text-chalk-dim">Budget</div>
                    <div className="text-sm font-semibold text-volt">
                      {match.brand.budgetMin && match.brand.budgetMax
                        ? `$${formatNumber(
                            (match.brand.budgetMin +
                              match.brand.budgetMax) /
                              2
                          )}`
                        : "TBD"}
                    </div>
                  </div>
                  <div className="bg-surface rounded-lg p-2 text-center">
                    <div className="text-xs text-chalk-dim">Industry</div>
                    <div className="text-sm font-semibold text-azure truncate">
                      {match.brand.industry || "—"}
                    </div>
                  </div>
                </>
              ) : null}
            </div>

            {/* Top sport/value chips */}
            <div className="flex flex-wrap gap-2 justify-center">
              {topSports && topSports.length > 0 && (
                <>
                  {topSports.map((sport) => (
                    <Tag
                      key={sport}
                      label={sport}
                      variant="default"
                      accent="blaze"
                      className="text-xs"
                    />
                  ))}
                </>
              )}
              {profile.values && profile.values.length > 0 && (
                <Tag
                  label={profile.values[0]}
                  variant="default"
                  accent="volt"
                  className="text-xs"
                />
              )}
            </div>

            {/* Score gauge positioned at bottom */}
            <div className="mt-4 flex justify-center">
              <ScoreGauge score={match.score} />
            </div>

            <div className="text-center text-xs text-chalk-dim mt-2">
              Click to see why
            </div>
          </div>

          {/* BACK: Explanation + Breakdown */}
          <div
            className={cn(
              "flip-back flip-face w-full h-full rounded-2xl border border-line bg-gradient-to-b from-surface-2 to-surface p-6 flex flex-col justify-between",
              "shadow-lg"
            )}
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)"
            }}
          >
            {/* Explanation */}
            <div className="mb-4">
              <p className="text-sm leading-relaxed text-chalk">
                {match.explanation}
              </p>
            </div>

            {/* Breakdown bars */}
            <div className="space-y-3 flex-1">
              {Object.entries(match.breakdown).map(([key, value]) => (
                <BreakdownBar
                  key={key}
                  label={
                    BREAKDOWN_LABELS[key as keyof typeof match.breakdown]
                  }
                  value={value as number}
                  tooltip={
                    BREAKDOWN_TOOLTIPS[key as keyof typeof match.breakdown]
                  }
                />
              ))}
            </div>

            <div className="text-center text-xs text-chalk-dim mt-4">
              Click to flip back
            </div>
          </div>
        </motion.div>
      </div>
    );
  }
);

MatchCard.displayName = "MatchCard";
