"use client";

/**
 * NextPlay Collective — Global Search Page
 * "use client" search across athletes & brands using lib/api.search
 * FilterRail filters; debounced query; responsive grid of result cards
 * Empty/loading/offline states; works gracefully if API offline
 */

import React, { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { search, healthCheck } from "@/lib/api";
import { SearchBar } from "@/components/search/SearchBar";
import { FilterRail, type FilterState } from "@/components/search/FilterRail";
import { ResultGrid } from "@/components/search/ResultGrid";
import { Card } from "@/components/ui/Card";
import type { AthleteProfile, BrandProfile, SearchResponse } from "@/lib/types";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<FilterState>({
    type: "all"
  });

  const [athletes, setAthletes] = useState<AthleteProfile[]>([]);
  const [brands, setBrands] = useState<BrandProfile[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiOnline, setApiOnline] = useState(true);
  const [hasSearched, setHasSearched] = useState(false);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (!query.trim() && !hasSearched) {
        // Empty initial state
        return;
      }

      setLoading(true);
      setError(null);

      try {
        // Check API health
        try {
          await healthCheck();
          setApiOnline(true);
        } catch {
          setApiOnline(false);
        }

        const response = await search({
          q: query,
          type: filters.type,
          sport: filters.sport,
          geo: filters.geo,
          audienceMin: filters.audienceMin,
          budgetMin: filters.budgetMin,
          budgetMax: filters.budgetMax,
          values: filters.values ? filters.values.join(",") : undefined
        });

        setAthletes(response.athletes || []);
        setBrands(response.brands || []);
        setHasSearched(true);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Search failed";
        setError(message);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query, filters, hasSearched]);

  const handleQueryChange = useCallback((q: string) => {
    setQuery(q);
    setHasSearched(true);
  }, []);

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  return (
    <motion.div
      className="min-h-screen bg-ink"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="bg-surface-2 p-6 border-b-[3px] border-line">
        <div className="max-w-6xl mx-auto space-y-4">
          <div>
            <h1 className="headline text-5xl md:text-6xl mb-2">Find Your Match</h1>
            <p className="text-chalk-dim max-w-xl leading-relaxed">
              Search and discover athletes or brands that align with your values
              and goals.
            </p>
          </div>

          <SearchBar
            placeholder="Search athletes or brands by name, sport, value, location..."
            onSearch={handleQueryChange}
            debounceMs={300}
            initialValue={query}
          />
        </div>
      </div>

      {/* Content */}
      <div className="p-6 max-w-6xl mx-auto">
        <div className="flex gap-6">
          {/* Filter Rail */}
          <FilterRail
            filters={filters}
            onFiltersChange={handleFilterChange}
          />

          {/* Results */}
          <div className="flex-1 min-w-0">
            {error ? (
              <Card className="p-8 text-center max-w-md">
                <AlertCircle className="w-12 h-12 mx-auto mb-4 text-blaze" />
                <h3 className="headline text-lg mb-2">Search Error</h3>
                <p className="text-chalk-dim mb-4">{error}</p>
                {!apiOnline && (
                  <p className="text-xs text-chalk-dim italic">
                    The API server appears to be offline. Please try again later.
                  </p>
                )}
              </Card>
            ) : (
              <ResultGrid
                athletes={athletes}
                brands={brands}
                loading={loading}
              />
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
