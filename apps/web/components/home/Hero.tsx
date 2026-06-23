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
    <section className="relative w-full h-screen min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video background layer with fallback gradient */}
      <div className="absolute inset-0 -z-10">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1920 1080'%3E%3Crect fill='%231a1f2e' width='1920' height='1080'/%3E%3C/svg%3E"
          className="w-full h-full object-cover"
        >
          <source
            src="https://videos.pexels.com/video-files/3209803/3209803-sd_640_360_24fps.mp4"
            type="video/mp4"
          />
        </video>

        {/* Dark overlay for text contrast and brand mood */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/50 to-ink/80" />

        {/* Animated accent gradient overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-blaze/0 via-blaze/10 to-volt/0"
          animate={{
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>

      {/* Content container */}
      <div className="relative z-10 px-4 sm:px-6 md:px-8 max-w-5xl mx-auto text-center">
        {/* Animated kicker */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 md:mb-8"
        >
          <p className="text-volt text-sm md:text-base font-semibold uppercase tracking-kicker">
            Rule-Based NIL Matchmaking
          </p>
        </motion.div>

        {/* Staggered word reveal headline */}
        <motion.h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight uppercase mb-6 md:mb-8 tracking-headline">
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
              <span className={idx === 1 ? "bg-blaze-volt bg-clip-text text-transparent" : ""}>
                {word}
              </span>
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
            variant="outline"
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
          <div className="p-2 rounded-full border border-chalk/30 hover:border-chalk/60 transition-colors">
            <ChevronDown size={24} className="text-chalk" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
