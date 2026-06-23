"use client";

/**
 * NextPlay Collective — Field wrapper component
 * Combines label + tooltip hint + error + input
 * Provides consistent progressive disclosure and accessibility
 */

import React, { ReactNode } from "react";
import { Tooltip } from "@/components/ui/Tooltip";

interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
  required?: boolean;
  className?: string;
}

export const Field: React.FC<FieldProps> = ({
  label,
  hint,
  error,
  children,
  required = false,
  className
}) => {
  return (
    <div className={className}>
      <div className="flex items-center gap-2 mb-3">
        <label className="block text-sm font-semibold text-chalk">
          {label}
          {required && <span className="text-blaze">*</span>}
        </label>
        {hint && (
          <Tooltip
            content={hint}
            side="right"
            className="flex-shrink-0"
            triggerClassName="h-5 w-5 flex items-center justify-center"
          />
        )}
      </div>
      {children}
      {error && (
        <p className="mt-2 text-xs text-blaze" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
