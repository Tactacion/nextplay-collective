"use client";

/**
 * NextPlay Collective — Hero section
 * Full-bleed hero with dynamic video background, animated headline, and CTAs
 */

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ChevronDown } from "lucide-react";

export const Hero: React.FC = () => {
  const words = ["Find Your", "Authentic", "Partnership"];

  return (
    <section className="relative w-full h-screen min-h-screen flex items-center justify-center overflow-hidden bg-ink">
      {/* Flat solid color background with no gradients */}
      <div className="absolute inset-0 -z-10 bg-ink" />

      {/* Content container */}
      <div className="relative z-10 px-4 sm:px-6 md:px-8 max-w-5xl mx-auto text-center">
        {/* Animated kicker */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 md:mb-8"
        >
          <span className="kicker">Rule-Based NIL Matchmaking</span>
        </motion.div>

        {/* Staggered word reveal headline */}
        <motion.h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.1] uppercase mb-6 md:mb-8 tracking-headline text-chalk" style={{ fontSize: "clamp(3rem, 8vw, 5rem)" }}>
          {words.map((word, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.2 + idx * 0.15,
                ease: [0.34, 1.56, 0.64, 1]
              }}
              className="inline-block"
            >
              {idx === 1 ? (
                <span className="bg-volt text-black px-2 py-1">
                  {word}
                </span>
              ) : (
                word
              )}
              {idx < words.length - 1 && " "}
            </motion.div>
          ))}
        </motion.h1>

        {/* Supporting copy */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="text-chalk-dim text-lg md:text-xl max-w-3xl mx-auto mb-8 md:mb-12 leading-relaxed"
        >
          Connect with engaged, values-aligned audiences through transparent, rule-based matching.
          No algorithms. No guesswork. Just authentic partnerships built on real alignment.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12 md:mb-20"
        >
          <Button
            variant="primary"
            size="lg"
            asChild
            className="px-8 md:px-10"
          >
            <a href="/join/athlete">Find Your Match</a>
          </Button>
          <Button
            variant="volt"
            size="lg"
            asChild
            className="px-8 md:px-10"
          >
            <a href="/join/brand">Start Scouting</a>
          </Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="flex justify-center"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="p-2 rounded-brut border-2 border-line hover:border-line transition-colors">
            <ChevronDown size={24} className="text-chalk" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
