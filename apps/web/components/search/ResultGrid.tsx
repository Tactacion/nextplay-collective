"use client";

/**
 * NextPlay Collective — ResultGrid component
 * Responsive grid of search result cards (reusing Card + chips + SportIcon)
 * Shows both athletes and brands with compact profile preview
 */

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { SportIcon } from "@/components/ui/SportIcon";
import { formatNumber } from "@/lib/utils";
import type { AthleteProfile, BrandProfile } from "@/lib/types";

type ResultItem = AthleteProfile | BrandProfile;

interface ResultGridProps {
  athletes: AthleteProfile[];
  brands: BrandProfile[];
  loading?: boolean;
  className?: string;
}

function isAthlete(item: ResultItem): item is AthleteProfile {
  return "sports" in item && Array.isArray(item.sports);
}

function ResultCard({ item }: { item: ResultItem }) {
  const isAthlete_ = isAthlete(item);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -2, x: -2 }}
    >
      <Card className="p-4 h-full transition-shadow cursor-pointer brut-hover">
        <div className="flex gap-4">
          {/* Avatar/Logo */}
          <div className="flex-shrink-0">
            {isAthlete_ ? (
              item.photoUrl ? (
                <img
                  src={item.photoUrl}
                  alt={item.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-blaze"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-surface-2 border-2 border-blaze flex items-center justify-center">
                  <span className="font-bold text-chalk">
                    {item.name[0]?.toUpperCase()}
                  </span>
                </div>
              )
            ) : item.logoUrl ? (
              <img
                src={item.logoUrl}
                alt={item.name}
                className="w-16 h-16 rounded-lg object-cover border-2 border-volt"
              />
            ) : (
              <div className="w-16 h-16 rounded-lg bg-surface-2 border-2 border-volt flex items-center justify-center">
                <span className="font-bold text-chalk">
                  {item.name[0]?.toUpperCase()}
                </span>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-chalk truncate">{item.name}</h3>
                <p className="text-xs text-chalk-dim">
                  {isAthlete_ ? item.school || "Athlete" : item.industry || "Brand"}
                </p>
              </div>
              <Tag
                label={isAthlete_ ? "Athlete" : "Brand"}
                variant="default"
                accent={isAthlete_ ? "blaze" : "volt"}
                className="flex-shrink-0 text-xs"
              />
            </div>

            {/* Key info */}
            {isAthlete_ ? (
              <>
                <div className="flex gap-3 mb-3 text-xs">
                  <div>
                    <span className="text-chalk-dim">Followers: </span>
                    <span className="font-semibold text-chalk">
                      {formatNumber(item.followers)}
                    </span>
                  </div>
                  <div>
                    <span className="text-chalk-dim">Engagement: </span>
                    <span className="font-semibold text-blaze">
                      {item.engagementRate.toFixed(1)}%
                    </span>
                  </div>
                </div>

                {/* Sports + Values */}
                <div className="flex flex-wrap gap-1">
                  {item.sports.slice(0, 2).map((sport) => (
                    <span
                      key={sport}
                      className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-blaze/10 text-blaze"
                    >
                      <SportIcon sport={sport} size={12} />
                      {sport}
                    </span>
                  ))}
                  {item.values.length > 0 && (
                    <Tag
                      label={item.values[0]}
                      variant="default"
                      accent="volt"
                      className="text-xs"
                    />
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="flex gap-3 mb-3 text-xs">
                  {item.budgetMin && item.budgetMax && (
                    <div>
                      <span className="text-chalk-dim">Budget: </span>
                      <span className="font-semibold text-chalk">
                        ${Math.round((item.budgetMin + item.budgetMax) / 2000)}k
                      </span>
                    </div>
                  )}
                </div>

                {/* Interest Areas + Values */}
                <div className="flex flex-wrap gap-1">
                  {item.interestAreas?.slice(0, 2).map((area) => (
                    <Tag
                      key={area}
                      label={area}
                      variant="default"
                      accent="volt"
                      className="text-xs"
                    />
                  ))}
                  {item.values.length > 0 && (
                    <Tag
                      label={item.values[0]}
                      variant="default"
                      accent="azure"
                      className="text-xs"
                    />
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

export const ResultGrid = React.forwardRef<HTMLDivElement, ResultGridProps>(
  ({ athletes, brands, loading = false, className }, ref) => {
    const totalResults = athletes.length + brands.length;

    return (
      <motion.div
        ref={ref}
        className={cn("space-y-4", className)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Results count */}
        {totalResults > 0 && (
          <p className="text-sm text-chalk-dim">
            Found <strong className="text-chalk">{totalResults}</strong> result
            {totalResults !== 1 ? "s" : ""}
          </p>
        )}

        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-24 rounded-xl bg-surface-2 border border-line animate-pulse"
              />
            ))}
          </div>
        ) : totalResults === 0 ? (
          <div className="text-center py-16">
            <p className="text-chalk-dim mb-2">No results found</p>
            <p className="text-xs text-chalk-dim">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Athletes */}
            {athletes.length > 0 && (
              <div>
                <h3 className="kicker text-xs mb-3">
                  Athletes ({athletes.length})
                </h3>
                <div className="space-y-3">
                  {athletes.map((athlete) => (
                    <ResultCard key={athlete.id} item={athlete} />
                  ))}
                </div>
              </div>
            )}

            {/* Brands */}
            {brands.length > 0 && (
              <div>
                {athletes.length > 0 && <div className="my-6" />}
                <h3 className="kicker text-xs mb-3">Brands ({brands.length})</h3>
                <div className="space-y-3">
                  {brands.map((brand) => (
                    <ResultCard key={brand.id} item={brand} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </motion.div>
    );
  }
);

ResultGrid.displayName = "ResultGrid";
