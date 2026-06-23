"use client";

/**
 * NextPlay Collective — Value Props
 * Grid of key value propositions with icons and descriptions
 */

import React from "react";
import { motion } from "framer-motion";
import { Eye, Shield, Lock, CheckCircle2 } from "lucide-react";

interface ValueProp {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const valueProps: ValueProp[] = [
  {
    icon: <Eye size={32} />,
    title: "Transparent Matching",
    description: "No ML black box. Every match is scored with six transparent criteria that you can understand and trust."
  },
  {
    icon: <Shield size={32} />,
    title: "Trust via Explanations",
    description: "Get a plain-language 'why this matched' sentence with every connection so you know exactly how you align."
  },
  {
    icon: <Lock size={32} />,
    title: "Privacy-First",
    description: "Sensitive demographics are encrypted at rest, role-restricted, and only shared with your consent."
  },
  {
    icon: <CheckCircle2 size={32} />,
    title: "Authentic Partnerships",
    description: "Connect with engaged, values-aligned audiences. Real fit. Real partnerships. No shortcuts."
  }
];

export const ValueProps: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
            Why NextPlay Collective
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase mb-4 tracking-headline">
            Built on Trust
          </h2>
          <p className="text-chalk-dim text-lg max-w-2xl mx-auto">
            A platform designed for authenticity, transparency, and partnership
          </p>
        </motion.div>

        {/* Values grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {valueProps.map((prop, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="group relative p-6 rounded-xl border border-line bg-surface hover:bg-surface-2 transition-colors"
            >
              {/* Icon background */}
              <div className="absolute -top-6 left-6 w-16 h-16 rounded-xl bg-blaze/10 group-hover:bg-blaze/20 transition-colors flex items-center justify-center">
                <motion.div
                  className="text-blaze"
                  whileHover={{ scale: 1.1, rotate: 8 }}
                  transition={{ duration: 0.3 }}
                >
                  {prop.icon}
                </motion.div>
              </div>

              {/* Content */}
              <div className="pt-8">
                <h3 className="font-display text-xl font-bold uppercase mb-3 text-chalk tracking-headline">
                  {prop.title}
                </h3>
                <p className="text-chalk-dim text-sm leading-relaxed">
                  {prop.description}
                </p>
              </div>

              {/* Accent border on hover */}
              <motion.div
                className="absolute inset-0 rounded-xl border-2 border-blaze pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.5 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
