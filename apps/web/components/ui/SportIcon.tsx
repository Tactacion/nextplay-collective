"use client";

/**
 * NextPlay Collective — SportIcon component
 * Maps sport name to animated inline SVG with subtle bounce/spin micro-animation
 */

import React from "react";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

interface SportIconProps {
  sport: string;
  className?: string;
  size?: number;
}

const sportIcons: Record<string, React.ReactNode> = {
  "American Football": (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <ellipse cx="12" cy="12" rx="8" ry="6" />
      <line x1="12" y1="6" x2="12" y2="18" stroke="currentColor" strokeWidth="1" />
      <circle cx="6" cy="12" r="1" fill="white" />
      <circle cx="12" cy="12" r="1" fill="white" />
      <circle cx="18" cy="12" r="1" fill="white" />
    </svg>
  ),
  Baseball: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <path d="M 7 8 Q 12 5 17 8" />
      <path d="M 7 16 Q 12 19 17 16" />
    </svg>
  ),
  Basketball: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M 2 12 L 22 12" />
      <path d="M 12 2 Q 12 12 12 22" />
      <path d="M 4 6 Q 12 10 20 6" />
      <path d="M 4 18 Q 12 14 20 18" />
    </svg>
  ),
  "Cross Country": (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <circle cx="8" cy="5" r="1.5" />
      <path d="M 8 7 L 5 15" strokeWidth="1.5" stroke="currentColor" fill="none" />
      <path d="M 8 7 L 11 15" strokeWidth="1.5" stroke="currentColor" fill="none" />
      <path d="M 11 15 L 10 20" strokeWidth="1.5" stroke="currentColor" />
      <path d="M 5 15 L 6 20" strokeWidth="1.5" stroke="currentColor" />
    </svg>
  ),
  "Field Hockey": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="18" cy="8" r="2" />
      <path d="M 6 18 Q 10 8 18 8" />
      <line x1="6" y1="18" x2="6" y2="20" />
    </svg>
  ),
  Golf: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="4" r="1.5" />
      <line x1="12" y1="5.5" x2="12" y2="20" stroke="currentColor" strokeWidth="1" />
      <path d="M 10 20 Q 12 22 14 20" strokeWidth="1.5" stroke="currentColor" fill="none" />
    </svg>
  ),
  "Ice Hockey": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="10" y="8" width="4" height="8" />
      <line x1="8" y1="16" x2="16" y2="16" />
      <circle cx="12" cy="20" r="2" />
    </svg>
  ),
  Lacrosse: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="8" cy="10" r="4" />
      <path d="M 8 6 L 18 14" />
      <circle cx="18" cy="14" r="1.5" />
    </svg>
  ),
  Soccer: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <path d="M 12 3 L 12 21 M 3 12 L 21 12" />
      <path d="M 6 8 L 8 10 M 16 8 L 18 10 M 6 14 L 8 16 M 16 14 L 18 16" />
    </svg>
  ),
  Softball: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="8" />
      <line x1="6" y1="9" x2="18" y2="9" />
      <line x1="6" y1="15" x2="18" y2="15" />
    </svg>
  ),
  "Swimming & Diving": (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M 2 10 Q 6 6 10 10 T 18 10" strokeWidth="2" stroke="currentColor" fill="none" />
      <circle cx="16" cy="6" r="1.5" />
      <path d="M 10 14 L 14 20" strokeWidth="1.5" stroke="currentColor" />
      <path d="M 14 14 L 10 20" strokeWidth="1.5" stroke="currentColor" />
    </svg>
  ),
  Tennis: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="6" />
      <line x1="12" y1="6" x2="12" y2="18" />
      <path d="M 6 12 Q 12 8 18 12" />
    </svg>
  ),
  "Track & Field": (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <circle cx="8" cy="6" r="1.5" />
      <path d="M 8 8 L 6 18" strokeWidth="1.5" stroke="currentColor" />
      <path d="M 8 8 L 10 18" strokeWidth="1.5" stroke="currentColor" />
      <path d="M 6 18 L 4 22" strokeWidth="1.5" stroke="currentColor" />
      <path d="M 10 18 L 12 22" strokeWidth="1.5" stroke="currentColor" />
      <ellipse cx="16" cy="14" rx="3" ry="5" />
    </svg>
  ),
  Volleyball: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="7" />
      <path d="M 7 10 Q 12 8 17 10" />
      <path d="M 7 12 Q 12 14 17 12" />
      <path d="M 8 14 Q 12 16 16 14" />
    </svg>
  ),
  "Water Polo": (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="10" r="2" />
      <path d="M 8 14 L 6 20 M 12 14 L 12 20 M 16 14 L 18 20" strokeWidth="1.5" stroke="currentColor" />
      <circle cx="12" cy="6" r="1" />
    </svg>
  ),
  Wrestling: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <circle cx="8" cy="8" r="2" />
      <circle cx="16" cy="8" r="2" />
      <path d="M 8 10 L 6 16 L 10 14" strokeWidth="1.5" stroke="currentColor" fill="currentColor" />
      <path d="M 16 10 L 18 16 L 14 14" strokeWidth="1.5" stroke="currentColor" fill="currentColor" />
    </svg>
  ),
  Gymnastics: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="4" r="2" />
      <path d="M 12 6 L 10 10 L 8 18" strokeWidth="1.5" stroke="currentColor" />
      <path d="M 12 6 L 14 10 L 16 18" strokeWidth="1.5" stroke="currentColor" />
      <line x1="10" y1="10" x2="14" y2="10" strokeWidth="1.5" stroke="currentColor" />
    </svg>
  ),
  Cheerleading: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="5" r="2" />
      <path d="M 12 7 L 8 12 L 6 20" strokeWidth="1.5" stroke="currentColor" />
      <path d="M 12 7 L 16 12 L 18 20" strokeWidth="1.5" stroke="currentColor" />
      <path d="M 10 12 L 14 12" strokeWidth="1.5" stroke="currentColor" />
    </svg>
  ),
  Rowing: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M 2 6 L 22 6" />
      <circle cx="12" cy="6" r="1" fill="currentColor" />
      <path d="M 6 8 L 8 18" />
      <path d="M 18 8 L 16 18" />
      <line x1="8" y1="18" x2="16" y2="18" />
    </svg>
  ),
  Skiing: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="4" r="1.5" />
      <path d="M 11 6 L 8 14 L 7 20" strokeWidth="1.5" stroke="currentColor" />
      <path d="M 13 6 L 16 14 L 17 20" strokeWidth="1.5" stroke="currentColor" />
      <circle cx="7" cy="22" r="0.5" fill="currentColor" />
      <circle cx="17" cy="22" r="0.5" fill="currentColor" />
    </svg>
  ),
  Skateboarding: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <rect x="4" y="12" width="16" height="4" rx="2" />
      <circle cx="6" cy="18" r="1.5" />
      <circle cx="18" cy="18" r="1.5" />
      <circle cx="8" cy="8" r="1" />
    </svg>
  ),
  Surfing: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M 6 8 Q 12 4 18 8 Q 15 14 12 18 Q 9 14 6 8" fill="currentColor" />
      <circle cx="14" cy="6" r="1" fill="white" />
    </svg>
  ),
  "Mixed Martial Arts": (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <circle cx="6" cy="6" r="2" />
      <circle cx="18" cy="6" r="2" />
      <path d="M 6 8 L 4 14 L 8 16 L 6 20" strokeWidth="1.5" stroke="currentColor" fill="none" />
      <path d="M 18 8 L 20 14 L 16 16 L 18 20" strokeWidth="1.5" stroke="currentColor" fill="none" />
    </svg>
  ),
  Esports: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="12" rx="1" />
      <line x1="6" y1="20" x2="18" y2="20" />
      <line x1="8" y1="20" x2="8" y2="24" />
      <line x1="16" y1="20" x2="16" y2="24" />
    </svg>
  )
};

export const SportIcon = React.forwardRef<SVGSVGElement, SportIconProps>(
  ({ sport, className, size = 20 }, ref) => {
    const icon = sportIcons[sport];

    return (
      <motion.svg
        ref={ref}
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={cn("text-blaze", className)}
        initial="rest"
        whileHover="hover"
      >
        <motion.g
          variants={{
            rest: { scale: 1, rotate: 0 },
            hover: { scale: 1.15, rotate: 8 }
          }}
          transition={{ duration: 0.3, type: "spring", stiffness: 400 }}
          origin="center"
        >
          {icon || <Trophy size={size} />}
        </motion.g>
      </motion.svg>
    );
  }
);

SportIcon.displayName = "SportIcon";
