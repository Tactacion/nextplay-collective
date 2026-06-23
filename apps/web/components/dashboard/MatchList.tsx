"use client";

/**
 * NextPlay Collective — MatchList component
 * Responsive grid of MatchCards from a MatchView[]
 */

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { MatchCard } from "@/components/match/MatchCard";
import type { MatchView } from "@/lib/types";

interface MatchListProps {
  matches: MatchView[];
  title?: string;
  loading?: boolean;
  className?: string;
  emptyMessage?: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 }
  }
};

export const MatchList = React.forwardRef<HTMLDivElement, MatchListProps>(
  (
    {
      matches,
      title,
      loading = false,
      className,
      emptyMessage = "No matches yet"
    },
    ref
  ) => {
    return (
      <div ref={ref} className={cn("space-y-6", className)}>
        {title && <h2 className="headline text-xl">{title}</h2>}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-80 rounded-2xl bg-surface-2 border border-line animate-pulse"
              />
            ))}
          </div>
        ) : matches.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-chalk-dim">{emptyMessage}</p>
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {matches.map((match) => (
              <motion.div key={match.id} variants={itemVariants}>
                <MatchCard match={match} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    );
  }
);

MatchList.displayName = "MatchList";
