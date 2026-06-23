"use client";

/**
 * NextPlay Collective — Card component
 * Panel wrapper using .panel class from globals.css
 */

import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("panel", className)}
      {...props}
    >
      {children}
    </div>
  )
);

Card.displayName = "Card";
