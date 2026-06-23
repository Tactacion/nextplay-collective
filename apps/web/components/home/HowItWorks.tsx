"use client";

/**
 * NextPlay Collective — How It Works
 * Step-by-step explainer with animated SVG sport icons and scroll reveal
 */

import React from "react";
import { motion } from "framer-motion";
import { SportIcon } from "@/components/ui/SportIcon";
import { ArrowRight } from "lucide-react";

interface Step {
  number: number;
  title: string;
  description: string;
  sport: string;
}

const steps: Step[] = [
  {
    number: 1,
    title: "Build Your Profile",
    description: "Tell us about your sport, audience, values, and what you're looking for in a partnership.",
    sport: "Basketball"
  },
  {
    number: 2,
    title: "Rule-Based Matching",
    description: "Our transparent algorithm scores matches across audience fit, geography, values, and budget.",
    sport: "Soccer"
  },
  {
    number: 3,
    title: "See the 'Why'",
    description: "Every match comes with a plain-language explanation of why you're a great fit.",
    sport: "Tennis"
  },
  {
    number: 4,
    title: "Partner Up",
    description: "Connect with brands or athletes you trust, and start building authentic partnerships.",
    sport: "Baseball"
  }
];

export const HowItWorks: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-ink">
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
            Simple Process
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase mb-4 tracking-headline">
            How It Works
          </h2>
          <p className="text-chalk-dim text-lg max-w-2xl mx-auto">
            From profile to partnership in four transparent steps
          </p>
        </motion.div>

        {/* Steps grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-4"
        >
          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              variants={itemVariants}
              className="relative"
            >
              {/* Card */}
              <div className="group relative p-6 md:p-5 rounded-xl border border-line bg-surface hover:bg-surface-2 transition-colors h-full flex flex-col">
                {/* Step number badge */}
                <div className="absolute -top-3 -left-3 w-10 h-10 rounded-full bg-blaze text-white flex items-center justify-center font-display font-bold text-lg">
                  {step.number}
                </div>

                {/* Sport icon */}
                <div className="mb-6 mt-2 inline-block">
                  <div className="p-3 rounded-lg bg-blaze/10 group-hover:bg-blaze/20 transition-colors">
                    <SportIcon sport={step.sport} size={28} className="text-blaze" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-display text-xl font-bold uppercase mb-3 text-chalk tracking-headline">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-chalk-dim text-sm leading-relaxed flex-grow mb-4">
                  {step.description}
                </p>

                {/* Arrow connector (except last) */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:flex absolute -right-7 top-1/2 -translate-y-1/2 z-20">
                    <motion.div
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <ArrowRight className="text-volt" size={24} />
                    </motion.div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile step connectors (between rows) */}
        <div className="lg:hidden mt-8 text-center">
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block"
          >
            <ArrowRight className="text-volt rotate-90" size={24} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
