"use client";

/**
 * NextPlay Collective — Multi-step form wizard shell
 * Animated progress bar, step transitions, validation gating, success state
 * Links to dashboard with freshly computed top matches
 */

import React, { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

interface FormShellProps {
  title: string;
  description?: string;
  totalSteps: number;
  currentStep: number;
  onBack: () => void;
  onNext: () => void;
  isNextDisabled?: boolean;
  isLoading?: boolean;
  children?: ReactNode;
  onSuccess?: (id: string) => void;
  successMessage?: ReactNode;
  successCTA?: {
    href: string;
    label: string;
  };
}

export const FormShell: React.FC<FormShellProps> = ({
  title,
  description,
  totalSteps,
  currentStep,
  onBack,
  onNext,
  isNextDisabled = false,
  isLoading = false,
  children,
  onSuccess,
  successMessage,
  successCTA
}) => {
  const isSuccess = successMessage !== undefined;
  const progress = ((currentStep) / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-ink flex flex-col">
      {/* Header with progress */}
      <div className="sticky top-0 z-40 bg-ink border-b border-line">
        <div className="max-w-2xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-chalk tracking-tight leading-tight">
                {title}
              </h1>
              {description && (
                <p className="text-chalk-dim text-base mt-2 max-w-lg leading-relaxed">{description}</p>
              )}
            </div>
            <motion.div
              className="text-sm text-chalk font-semibold whitespace-nowrap ml-4"
              animate={{ opacity: progress > 50 ? 1 : 0.7 }}
              transition={{ duration: 0.3 }}
            >
              Step {currentStep}/{totalSteps}
            </motion.div>
          </div>

          {/* Progress bar */}
          <div className="h-2.5 bg-surface-2 rounded-brut border-2 border-line overflow-hidden shadow-brut">
            <motion.div
              className="h-full bg-blaze relative"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      {/* Content area */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto px-4 py-8">
          <AnimatePresence mode="wait">
            {isSuccess ? (
              /* Success state */
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center py-12"
              >
                <motion.div
                  className="mb-6 flex justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 10,
                    delay: 0.2
                  }}
                >
                  <div className="relative p-4 bg-volt border-[3px] border-line rounded-brut shadow-brut-lg">
                    <CheckCircle2 size={80} className="text-black" />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <h2 className="text-3xl font-display font-bold text-chalk mb-4">
                    Success!
                  </h2>
                  <div className="text-chalk-dim mb-8 max-w-md mx-auto">
                    {successMessage}
                  </div>

                  {successCTA && (
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={() => {
                        window.location.href = successCTA.href;
                      }}
                    >
                      {successCTA.label}
                    </Button>
                  )}
                </motion.div>
              </motion.div>
            ) : (
              /* Form content */
              <motion.div
                key={`step-${currentStep}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {children}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Sticky footer with navigation */}
      {!isSuccess && (
        <div className="sticky bottom-0 bg-ink border-t border-line">
          <div className="max-w-2xl mx-auto px-4 py-6 flex gap-4 justify-between">
            <Button
              variant="ghost"
              size="md"
              onClick={onBack}
              disabled={currentStep === 1 || isLoading}
              className="flex items-center gap-2"
            >
              <ChevronLeft size={18} />
              Back
            </Button>

            <Button
              variant="primary"
              size="md"
              onClick={onNext}
              disabled={isNextDisabled || isLoading}
              className="flex items-center gap-2 min-w-32"
            >
              {isLoading && (
                <motion.div
                  className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              )}
              {isLoading ? "Submitting..." : currentStep === totalSteps ? "Complete" : "Next"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
