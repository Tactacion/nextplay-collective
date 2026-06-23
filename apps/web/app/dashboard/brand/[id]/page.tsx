"use client";

/**
 * NextPlay Collective — Brand Dashboard Page
 * Fetch getBrandDashboard(id); ProfileHeader + MatchList + CampaignTracker
 * Loading + error + empty states. Graceful offline handling.
 */

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { getBrandDashboard, healthCheck } from "@/lib/api";
import { ProfileHeader } from "@/components/dashboard/ProfileHeader";
import { MatchList } from "@/components/dashboard/MatchList";
import { CampaignTracker } from "@/components/dashboard/CampaignTracker";
import { Card } from "@/components/ui/Card";
import type { DashboardBrand } from "@/lib/types";

export default function BrandDashboardPage() {
  const params = useParams();
  const id = params?.id as string;

  const [data, setData] = useState<DashboardBrand | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [apiOnline, setApiOnline] = useState(true);

  useEffect(() => {
    if (!id) return;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        // Check API health first
        try {
          await healthCheck();
          setApiOnline(true);
        } catch {
          setApiOnline(false);
        }

        const dashboard = await getBrandDashboard(id);
        setData(dashboard);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to load dashboard";
        setError(message);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [id]);

  if (!id) {
    return (
      <div className="min-h-screen bg-ink flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center p-8">
          <AlertCircle className="w-12 h-12 mx-auto mb-4 text-chalk-dim" />
          <h2 className="headline text-lg mb-2">Invalid URL</h2>
          <p className="text-chalk-dim">Brand ID is missing from URL.</p>
        </Card>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-ink p-6">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="h-32 rounded-2xl bg-surface-2 border border-line animate-pulse" />
          <div className="h-96 rounded-2xl bg-surface-2 border border-line animate-pulse" />
          <div className="h-80 rounded-2xl bg-surface-2 border border-line animate-pulse" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-ink flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center p-8">
          <AlertCircle className="w-12 h-12 mx-auto mb-4 text-blaze" />
          <h2 className="headline text-lg mb-2">Error Loading Dashboard</h2>
          <p className="text-chalk-dim mb-4">{error}</p>
          {!apiOnline && (
            <p className="text-xs text-chalk-dim italic">
              The API server appears to be offline. Please try again later.
            </p>
          )}
        </Card>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-ink flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center p-8">
          <AlertCircle className="w-12 h-12 mx-auto mb-4 text-chalk-dim" />
          <h2 className="headline text-lg mb-2">No Data</h2>
          <p className="text-chalk-dim">Could not load brand profile.</p>
        </Card>
      </div>
    );
  }

  return (
    <motion.div
      className="min-h-screen bg-ink"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="p-6 max-w-6xl mx-auto space-y-8">
        {/* Profile Header */}
        <ProfileHeader
          profile={data.profile}
          isOwner={false}
        />

        {/* Matched Athletes */}
        <MatchList
          matches={data.matches}
          title="Scouted Athletes"
          emptyMessage="No athlete matches yet. Refine your preferences to discover talent."
        />

        {/* Campaign Tracker */}
        <CampaignTracker
          campaigns={data.campaigns}
        />
      </div>
    </motion.div>
  );
}
