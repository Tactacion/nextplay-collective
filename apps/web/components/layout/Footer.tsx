"use client";

/**
 * NextPlay Collective — Footer component
 * Footer with DoIT privacy line, nav links, tagline, copyright
 * Never uses "smaller market" — frames as "authentic partnership"
 */

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={cn("bg-surface border-t-[3px] border-line mt-16 py-12 shadow-brut-lg")}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand info */}
          <div>
            <h3 className="text-sm font-black uppercase text-chalk mb-4">NextPlay</h3>
            <p className="text-sm text-chalk-dim leading-relaxed">
              Where authentic partnerships connect athletes with brands they believe in.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-black uppercase text-chalk mb-4">Company</h4>
            <nav className="flex flex-col gap-2">
              <Link
                href="/"
                className="text-sm text-chalk-dim hover:text-chalk hover:border-b-[3px] border-blaze transition pb-0.5"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-sm text-chalk-dim hover:text-chalk hover:border-b-[3px] border-blaze transition pb-0.5"
              >
                About
              </Link>
              <Link
                href="/search"
                className="text-sm text-chalk-dim hover:text-chalk hover:border-b-[3px] border-blaze transition pb-0.5"
              >
                Discover
              </Link>
            </nav>
          </div>

          {/* For Athletes */}
          <div>
            <h4 className="text-sm font-black uppercase text-chalk mb-4">For Athletes</h4>
            <nav className="flex flex-col gap-2">
              <Link
                href="/join/athlete"
                className="text-sm text-chalk-dim hover:text-chalk hover:border-b-[3px] border-blaze transition pb-0.5"
              >
                Join
              </Link>
              <a
                href="#dashboard"
                className="text-sm text-chalk-dim hover:text-chalk hover:border-b-[3px] border-blaze transition pb-0.5"
              >
                Dashboard
              </a>
            </nav>
          </div>

          {/* For Brands */}
          <div>
            <h4 className="text-sm font-black uppercase text-chalk mb-4">For Brands</h4>
            <nav className="flex flex-col gap-2">
              <Link
                href="/join/brand"
                className="text-sm text-chalk-dim hover:text-chalk hover:border-b-[3px] border-blaze transition pb-0.5"
              >
                Start Scouting
              </Link>
              <a
                href="#campaigns"
                className="text-sm text-chalk-dim hover:text-chalk hover:border-b-[3px] border-blaze transition pb-0.5"
              >
                Campaigns
              </a>
            </nav>
          </div>
        </div>

        <hr className="border-line mb-8" />

        {/* Privacy & legal */}
        <div className="space-y-6 mb-8">
          <div className="text-xs text-chalk-dim leading-relaxed">
            <p className="font-semibold text-chalk mb-2">Privacy & Security</p>
            <p>
              This platform is undergoing a privacy and cybersecurity review coordinated
              with the Division of Information Technology (DoIT). Sensitive personal
              information is encrypted at rest, access is role-restricted, and demographic
              data is collected only with explicit, revocable consent.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-chalk-dim">
          <p>
            © {currentYear} NextPlay Collective. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-chalk hover:border-b-[3px] border-blaze transition pb-0.5">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-chalk hover:border-b-[3px] border-blaze transition pb-0.5">
              Terms of Service
            </a>
            <a href="#contact" className="hover:text-chalk hover:border-b-[3px] border-blaze transition pb-0.5">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
