"use client";

/**
 * NextPlay Collective — Navbar component
 * Sticky translucent nav with Logo, links, ThemeToggle, and primary CTA
 * Mobile hamburger menu with animated drawer
 */

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/search", label: "Discover" },
    { href: "/join/athlete", label: "For Athletes" },
    { href: "/join/brand", label: "For Brands" }
  ];

  return (
    <>
      {/* Main navbar */}
      <motion.nav
        className={cn(
          "sticky top-0 z-40 w-full",
          "border-b-[3px] border-line bg-ink"
        )}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <Logo className="h-8 w-auto" variant="mark" />
            </Link>

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-5 py-2.5 text-sm font-bold uppercase rounded-brut",
                    "text-chalk border-b-[3px] border-transparent hover:border-blaze hover:text-blaze transition"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right side: theme toggle + CTA */}
            <div className="flex items-center gap-4">
              <ThemeToggle />

              <Link href="/join/athlete" className="hidden sm:block">
                <Button size="sm" variant="primary">
                  Get Started
                </Button>
              </Link>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={cn(
                  "md:hidden p-3 rounded-brut border-[3px] border-line text-chalk bg-surface shadow-brut transition focus:outline-none"
                )}
              >
                {isMobileMenuOpen ? (
                  <X size={24} />
                ) : (
                  <Menu size={24} />
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-30 bg-line/70 md:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className={cn(
                "fixed left-0 top-16 bottom-0 w-64 z-40 bg-surface border-r-[3px] border-line md:hidden",
                "flex flex-col shadow-brut-lg"
              )}
            >
              <nav className="flex flex-col gap-1 p-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "px-4 py-3 text-base font-bold uppercase rounded-brut border-b-[3px] border-transparent",
                      "text-chalk hover:border-blaze hover:text-blaze transition"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}

                <hr className="my-2 border-line" />

                <Link href="/join/athlete" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button
                    variant="primary"
                    size="md"
                    className="w-full justify-center"
                  >
                    Get Started
                  </Button>
                </Link>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
