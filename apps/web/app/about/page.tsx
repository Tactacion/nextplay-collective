"use client";

/**
 * NextPlay Collective — About page
 * Mission-driven, trust-first copy approved tone with privacy disclaimer and GDPR-style consent
 */

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Target, Shield, Lock, Users } from "lucide-react";

interface ValueItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const values: ValueItem[] = [
  {
    icon: <Heart size={28} />,
    title: "Authentic Partnerships",
    description: "We believe in genuine connections between athletes and brands that share values and goals."
  },
  {
    icon: <Target size={28} />,
    title: "Empowering Athletes",
    description: "Athletes deserve transparent tools to find partnerships aligned with their vision and values."
  },
  {
    icon: <Shield size={28} />,
    title: "Transparency First",
    description: "No hidden algorithms. Every match is explainable, auditable, and built on clear criteria."
  },
  {
    icon: <Users size={28} />,
    title: "Community Trust",
    description: "We're committed to building a platform where athletes and brands trust each other completely."
  }
];

export default function AboutPage() {
  const [consentAgreed, setConsentAgreed] = useState(false);

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <div className="bg-ink">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 px-4 sm:px-6 md:px-8 border-b border-line overflow-hidden">
        {/* Animated accent */}
        <motion.div
          className="absolute inset-0 -z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 1 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blaze/10 via-transparent to-volt/10" />
        </motion.div>

        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-volt text-sm md:text-base font-semibold uppercase tracking-kicker mb-3">
            About Us
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-bold uppercase mb-6 tracking-headline">
            Authentic Partnerships at Scale
          </h1>
          <p className="text-chalk-dim text-lg md:text-xl leading-relaxed">
            NextPlay Collective exists to connect college and early-career athletes with brands
            through transparent, rule-based matching. We believe in partnerships built on alignment,
            not algorithms.
          </p>
        </motion.div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 border-b border-line">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12 md:mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold uppercase mb-6 tracking-headline">
              Our Mission
            </h2>
            <p className="text-chalk-dim text-lg leading-relaxed mb-6">
              We're building the trust infrastructure for authentic NIL partnerships. While the NIL landscape
              has created unprecedented opportunities for athletes, it's also flooded the market with noise—
              mass-blast outreach, vague matching, and partnerships that don't reflect athlete values.
            </p>
            <p className="text-chalk-dim text-lg leading-relaxed mb-6">
              NextPlay Collective puts transparency and alignment first. Our rule-based matching system
              ensures every athlete finds brands they genuinely believe in, and every brand connects with
              authentic voices who truly understand their mission.
            </p>
            <p className="text-chalk-dim text-lg leading-relaxed">
              No ML black boxes. No algorithmic guesswork. Just clear criteria, explainable matches,
              and partnerships built on real shared values.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 border-b border-line bg-surface">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl md:text-5xl font-bold uppercase mb-12 tracking-headline text-center"
          >
            Our Values
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.1 }}
          >
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="p-6 md:p-8 rounded-xl border border-line bg-ink hover:border-blaze/50 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 p-3 rounded-lg bg-blaze/10">
                    <div className="text-blaze">{value.icon}</div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-bold uppercase mb-2 tracking-headline">
                      {value.title}
                    </h3>
                    <p className="text-chalk-dim text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Privacy & Security Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 border-b border-line">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold uppercase mb-6 tracking-headline flex items-center gap-3">
              <Lock size={40} className="text-volt" />
              Privacy & Security
            </h2>
            <p className="text-chalk-dim text-lg leading-relaxed">
              We take your trust seriously. Here's how we protect your data:
            </p>
          </motion.div>

          {/* DoIT Disclaimer */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-8 p-6 md:p-8 rounded-xl border-2 border-volt/50 bg-volt/5"
          >
            <div className="flex items-start gap-3 mb-4">
              <Shield size={24} className="text-volt flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-display text-lg font-bold uppercase mb-3 tracking-headline text-volt">
                  DoIT Privacy & Cybersecurity Review
                </h3>
                <p className="text-chalk-dim text-sm leading-relaxed">
                  This platform is undergoing a privacy and cybersecurity review coordinated with the Division of
                  Information Technology (DoIT). Sensitive personal information is encrypted at rest using
                  AES-256-GCM encryption. Access to user data is role-restricted and auditable. Demographic data
                  (gender identity, race, ethnicity) is collected only with explicit, revocable consent and stored
                  encrypted, never in plaintext.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Data Protection Details */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
          >
            {[
              {
                title: "Encryption at Rest",
                description:
                  "All sensitive demographic data is encrypted using AES-256-GCM before storage."
              },
              {
                title: "Role-Based Access",
                description:
                  "Sensitive data is only accessible to authorized roles with explicit need-to-know."
              },
              {
                title: "Demographic Consent",
                description:
                  "Gender identity, race, and ethnicity are only collected and stored with your opt-in consent."
              },
              {
                title: "Transparent Handling",
                description:
                  "We never log sensitive data. Your information is never used for list-building or third-party sharing."
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="p-4 rounded-lg border border-line bg-surface"
              >
                <h4 className="font-display font-bold uppercase mb-2 text-chalk tracking-tight text-sm">
                  {item.title}
                </h4>
                <p className="text-chalk-dim text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* GDPR-Style Consent Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 border-b border-line bg-surface">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-8"
          >
            <h3 className="font-display text-2xl md:text-3xl font-bold uppercase mb-6 tracking-headline">
              Your Data, Your Choice
            </h3>
            <p className="text-chalk-dim text-base leading-relaxed mb-6">
              Following GDPR-style privacy principles, we give you full control over your personal data.
              You can:
            </p>

            <ul className="space-y-4 mb-8">
              {[
                "Opt in or opt out of demographic data collection at any time",
                "Request access to all data we hold about you",
                "Withdraw consent and request deletion of demographic information",
                "Export your profile data at any time",
                "Learn exactly how your data is used in matching decisions"
              ].map((item, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  className="flex items-start gap-3 text-chalk-dim text-base"
                >
                  <span className="text-volt font-bold text-lg flex-shrink-0 mt-1">✓</span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Consent checkbox */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="p-6 rounded-lg border border-volt/30 bg-volt/5"
          >
            <label className="flex items-start gap-4 cursor-pointer group">
              <motion.input
                type="checkbox"
                checked={consentAgreed}
                onChange={(e) => setConsentAgreed(e.target.checked)}
                className="mt-1 w-5 h-5 rounded border-2 border-volt cursor-pointer accent-volt flex-shrink-0"
                whileHover={{ scale: 1.05 }}
              />
              <span className="text-chalk text-sm leading-relaxed group-hover:text-chalk/80 transition-colors">
                <span className="font-semibold">I understand and consent</span> to the collection and use of my
                data as described above. I can withdraw this consent at any time by updating my account settings.
              </span>
            </label>
          </motion.div>
        </div>
      </section>

      {/* Team / Vision Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold uppercase mb-6 tracking-headline">
              Built by Believers
            </h2>
            <p className="text-chalk-dim text-lg leading-relaxed mb-8 max-w-3xl mx-auto">
              NextPlay Collective is built by people who believe in authentic athlete-brand partnerships.
              Our team spans NIL advisory, technology, and athletics — we understand the ecosystem and
              we're committed to raising the standard for partnership transparency.
            </p>
            <p className="text-chalk-dim text-lg leading-relaxed">
              Questions about our approach, data practices, or privacy? Reach out anytime at{" "}
              <span className="text-blaze font-semibold">support@nextplay.collective</span>.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
