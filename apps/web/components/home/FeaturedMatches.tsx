"use client";

/**
 * NextPlay Collective — Featured Matches
 * Client component that fetches example matches; gracefully handles offline state
 */

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { listAthletes, listBrands } from "@/lib/api";
import { type AthleteProfile, type BrandProfile } from "@/lib/types";
import { formatNumber } from "@/lib/utils";
import { SportIcon } from "@/components/ui/SportIcon";

interface MatchPreview {
  id: string;
  athlete: {
    id: string;
    name: string;
    photoUrl?: string;
    sports: string[];
    followers: number;
  };
  brand: {
    id: string;
    name: string;
    logoUrl?: string;
    industry?: string;
    budgetMin?: number;
  };
  reason: string;
}

const sampleMatches: MatchPreview[] = [
  {
    id: "sample-1",
    athlete: {
      id: "athlete-1",
      name: "Alex Johnson",
      photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      sports: ["Basketball"],
      followers: 45000
    },
    brand: {
      id: "brand-1",
      name: "SportTech Pro",
      logoUrl: "https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=200&h=200&fit=crop",
      industry: "Sports Technology",
      budgetMin: 2500
    },
    reason: "Strong Gen-Z fitness audience alignment in Southeast region with shared wellness values"
  },
  {
    id: "sample-2",
    athlete: {
      id: "athlete-2",
      name: "Jordan Chen",
      photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      sports: ["Soccer"],
      followers: 67000
    },
    brand: {
      id: "brand-2",
      name: "EcoGear Apparel",
      logoUrl: "https://images.unsplash.com/photo-1578987505472-66f9773c8c52?w=200&h=200&fit=crop",
      industry: "Sustainable Fashion",
      budgetMin: 3500
    },
    reason: "Perfect audience overlap with college sports fans; both prioritize sustainability and inclusion"
  },
  {
    id: "sample-3",
    athlete: {
      id: "athlete-3",
      name: "Taylor Rodriguez",
      photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      sports: ["Volleyball"],
      followers: 38000
    },
    brand: {
      id: "brand-3",
      name: "MindFul Wellness",
      logoUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&h=200&fit=crop",
      industry: "Health & Wellness",
      budgetMin: 2000
    },
    reason: "Strong mental health advocacy alignment; engaged young professional audience in Midwest"
  }
];

export const FeaturedMatches: React.FC = () => {
  const [matches, setMatches] = useState<MatchPreview[]>(sampleMatches);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setIsLoading(true);
        const [athletesRes, brandsRes] = await Promise.all([
          listAthletes({ take: 3 }),
          listBrands({ take: 3 })
        ]);

        if (athletesRes.items.length > 0 && brandsRes.items.length > 0) {
          // Build illustrative matches from fetched data
          const dynamicMatches: MatchPreview[] = [];
          const numMatches = Math.min(3, athletesRes.items.length, brandsRes.items.length);

          for (let i = 0; i < numMatches; i++) {
            const athlete = athletesRes.items[i];
            const brand = brandsRes.items[i];

            dynamicMatches.push({
              id: `match-${i}`,
              athlete: {
                id: athlete.id,
                name: athlete.name,
                photoUrl: athlete.photoUrl,
                sports: athlete.sports,
                followers: athlete.followers
              },
              brand: {
                id: brand.id,
                name: brand.name,
                logoUrl: brand.logoUrl,
                industry: brand.industry,
                budgetMin: brand.budgetMin
              },
              reason: `Perfect alignment on shared values and target audience demographics`
            });
          }

          setMatches(dynamicMatches.length > 0 ? dynamicMatches : sampleMatches);
        }
      } catch {
        // API offline or error; use sample data
        setMatches(sampleMatches);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMatches();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-surface">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16 text-center"
        >
          <p className="text-volt text-sm md:text-base font-semibold uppercase tracking-kicker mb-3">
            Real Connections
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase mb-4 tracking-headline">
            Featured Matches
          </h2>
          <p className="text-chalk-dim text-lg max-w-2xl mx-auto">
            See how athletes and brands are finding authentic partnerships
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {matches.map((match, idx) => (
            <motion.div
              key={match.id}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="group relative rounded-xl overflow-hidden border border-line bg-ink hover:border-blaze/50 transition-colors"
            >
              {/* Card content */}
              <div className="p-5 md:p-6 h-full flex flex-col">
                {/* Athletes and brands mini display */}
                <div className="flex items-start justify-between mb-5">
                  {/* Athlete */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      {match.athlete.photoUrl && (
                        <img
                          src={match.athlete.photoUrl}
                          alt={match.athlete.name}
                          className="w-12 h-12 rounded-full object-cover border border-line"
                        />
                      )}
                      <div className="flex-1">
                        <p className="text-chalk font-semibold text-sm">{match.athlete.name}</p>
                        <div className="flex items-center gap-1">
                          {match.athlete.sports[0] && (
                            <SportIcon sport={match.athlete.sports[0]} size={14} className="text-blaze" />
                          )}
                          <p className="text-chalk-dim text-xs">{match.athlete.sports[0]}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Brand logo */}
                  <div className="w-12 h-12 rounded-lg bg-surface border border-line flex items-center justify-center flex-shrink-0 ml-3">
                    {match.brand.logoUrl ? (
                      <img
                        src={match.brand.logoUrl}
                        alt={match.brand.name}
                        className="w-10 h-10 rounded object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded bg-blaze/20 flex items-center justify-center text-blaze text-xs font-bold">
                        {match.brand.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                  </div>
                </div>

                {/* Brand info */}
                <div className="mb-4 pb-4 border-b border-line/50">
                  <p className="text-chalk font-semibold text-sm">{match.brand.name}</p>
                  {match.brand.industry && (
                    <p className="text-chalk-dim text-xs">{match.brand.industry}</p>
                  )}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-5">
                  <div>
                    <p className="text-chalk-dim text-xs uppercase tracking-wider mb-1">Followers</p>
                    <p className="text-volt font-display font-bold text-lg">
                      {formatNumber(match.athlete.followers)}
                    </p>
                  </div>
                  {match.brand.budgetMin && (
                    <div>
                      <p className="text-chalk-dim text-xs uppercase tracking-wider mb-1">Budget</p>
                      <p className="text-azure font-display font-bold text-lg">
                        ${(match.brand.budgetMin / 1000).toFixed(1)}k+
                      </p>
                    </div>
                  )}
                </div>

                {/* Match reason */}
                <p className="text-chalk-dim text-sm leading-relaxed mb-4 flex-grow">
                  {match.reason}
                </p>

                {/* CTA */}
                <div className="pt-4 border-t border-line/50">
                  <a
                    href="#"
                    className="inline-flex text-blaze font-semibold text-sm hover:text-blaze/80 transition-colors group-hover:translate-x-1 transition-transform"
                  >
                    Explore Match →
                  </a>
                </div>
              </div>

              {/* Loading skeleton fallback */}
              {isLoading && (
                <div className="absolute inset-0 bg-ink/50 animate-pulse" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
