"use client";

/**
 * NextPlay Collective — FilterRail component
 * Collapsible/expandable filter sidebar with:
 * - Type (athlete/brand/all)
 * - Sport
 * - Geography
 * - Audience size min
 * - Budget min/max
 * - Values
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Tag } from "@/components/ui/Tag";
import { Input } from "@/components/ui/Input";
import { MultiSelect } from "@/components/ui/MultiSelect";
import {
  SPORTS,
  VALUES,
  GEO_SUGGESTIONS,
} from "@/lib/types";

export interface FilterState {
  type: "athlete" | "brand" | "all";
  sport?: string;
  geo?: string;
  audienceMin?: string;
  budgetMin?: number;
  budgetMax?: number;
  values?: string[];
}

interface FilterRailProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  className?: string;
}

interface FilterSectionProps {
  label: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function FilterSection({ label, children, defaultOpen = true }: FilterSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-line py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-sm font-semibold text-chalk hover:text-blaze transition"
      >
        {label}
        <motion.div
          animate={{ rotate: isOpen ? 0 : -90 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden mt-3"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export const FilterRail = React.forwardRef<HTMLDivElement, FilterRailProps>(
  ({ filters, onFiltersChange, className }, ref) => {
    const updateFilter = (key: keyof FilterState, value: any) => {
      onFiltersChange({ ...filters, [key]: value });
    };

    return (
      <motion.div
        ref={ref}
        className={cn(
          "w-full md:w-64 flex-shrink-0 space-y-4",
          className
        )}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="bg-surface border-[3px] border-line rounded-brut p-4 shadow-brut">
          {/* Type Filter */}
          <FilterSection label="Type">
            <div className="flex flex-wrap gap-2">
              {["all", "athlete", "brand"].map((t) => (
                <Tag
                  key={t}
                  label={t.charAt(0).toUpperCase() + t.slice(1)}
                  variant="selectable"
                  isSelected={filters.type === t}
                  accent={
                    t === "athlete"
                      ? "blaze"
                      : t === "brand"
                        ? "volt"
                        : "azure"
                  }
                  onSelect={() =>
                    updateFilter("type", t as "athlete" | "brand" | "all")
                  }
                />
              ))}
            </div>
          </FilterSection>

          {/* Sport Filter (only for athletes) */}
          {filters.type !== "brand" && (
            <FilterSection label="Sport">
              <div className="flex flex-wrap gap-2">
                {SPORTS.slice(0, 8).map((sport) => (
                  <Tag
                    key={sport}
                    label={sport}
                    variant="selectable"
                    isSelected={filters.sport === sport}
                    accent="blaze"
                    onSelect={() =>
                      updateFilter("sport", filters.sport === sport ? undefined : sport)
                    }
                  />
                ))}
              </div>
            </FilterSection>
          )}

          {/* Geography Filter */}
          <FilterSection label="Geography">
            <MultiSelect
              options={GEO_SUGGESTIONS}
              value={filters.geo ? [filters.geo] : []}
              onChange={(values) =>
                updateFilter("geo", values.length > 0 ? values[0] : undefined)
              }
              placeholder="Select region..."
              maxSelections={1}
            />
          </FilterSection>

          {/* Audience Size (athletes only) */}
          {filters.type !== "brand" && (
            <FilterSection label="Audience Size Min" defaultOpen={false}>
              <Input
                type="number"
                value={filters.audienceMin || ""}
                onChange={(e) =>
                  updateFilter("audienceMin", e.target.value || undefined)
                }
                placeholder="e.g., 10000"
              />
            </FilterSection>
          )}

          {/* Budget Range */}
          <FilterSection label="Budget" defaultOpen={false}>
            <div className="space-y-3">
              <Input
                type="number"
                value={filters.budgetMin || ""}
                onChange={(e) =>
                  updateFilter("budgetMin", e.target.value ? Number(e.target.value) : undefined)
                }
                placeholder="Min..."
              />
              <Input
                type="number"
                value={filters.budgetMax || ""}
                onChange={(e) =>
                  updateFilter("budgetMax", e.target.value ? Number(e.target.value) : undefined)
                }
                placeholder="Max..."
              />
            </div>
          </FilterSection>

          {/* Values Filter */}
          <FilterSection label="Values" defaultOpen={false}>
            <div className="flex flex-wrap gap-2">
              {VALUES.slice(0, 8).map((value) => (
                <Tag
                  key={value}
                  label={value}
                  variant="selectable"
                  isSelected={filters.values?.includes(value) || false}
                  accent="volt"
                  onSelect={() => {
                    const current = filters.values || [];
                    const updated = current.includes(value)
                      ? current.filter((v) => v !== value)
                      : [...current, value];
                    updateFilter("values", updated.length > 0 ? updated : undefined);
                  }}
                />
              ))}
            </div>
          </FilterSection>

          {/* Clear Filters Button */}
          {(filters.sport ||
            filters.geo ||
            filters.audienceMin ||
            filters.budgetMin ||
            filters.budgetMax ||
            filters.values) && (
            <motion.button
              onClick={() =>
                onFiltersChange({
                  type: "all",
                  sport: undefined,
                  geo: undefined,
                  audienceMin: undefined,
                  budgetMin: undefined,
                  budgetMax: undefined,
                  values: undefined
                })
              }
              className="w-full mt-4 px-3 py-2 text-sm font-semibold text-chalk bg-surface-2 rounded-brut border-[2px] border-line transition"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Clear Filters
            </motion.button>
          )}
        </div>
      </motion.div>
    );
  }
);

FilterRail.displayName = "FilterRail";
