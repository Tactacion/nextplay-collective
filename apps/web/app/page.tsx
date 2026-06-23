/**
 * NextPlay Collective — Landing page
 * Home page composed from Hero, StatBand, HowItWorks, FeaturedMatches, ValueProps
 */

import React from "react";
import { Hero } from "@/components/home/Hero";
import { StatBand } from "@/components/home/StatBand";
import { HowItWorks } from "@/components/home/HowItWorks";
import { FeaturedMatches } from "@/components/home/FeaturedMatches";
import { ValueProps } from "@/components/home/ValueProps";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatBand />
      <HowItWorks />
      <ValueProps />
      <FeaturedMatches />

      {/* CTA Section before footer */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-gradient-to-b from-ink to-surface border-t border-line">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase mb-4 tracking-headline">
            Ready to Find Your Match?
          </h2>
          <p className="text-chalk-dim text-lg mb-8 leading-relaxed">
            Whether you're an athlete looking for the right brand or a brand seeking authentic voices,
            let's connect you with opportunities that matter.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/join/athlete"
              className="px-8 py-3 rounded-lg bg-blaze text-white font-semibold hover:shadow-glow transition-all inline-block text-center"
            >
              I'm an Athlete
            </a>
            <a
              href="/join/brand"
              className="px-8 py-3 rounded-lg border-2 border-blaze text-blaze font-semibold hover:bg-blaze/10 transition-all inline-block text-center"
            >
              I'm a Brand
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
