"use client";

/**
 * NextPlay Collective — Athlete Dashboard Page
 * Fetch getAthleteDashboard(id); render ProfileHeader + AnalyticsPanel + MatchList + submissions summary
 * Loading + error + empty states. Graceful offline handling.
 */

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { getAthleteDashboard, healthCheck } from "@/lib/api";
import { ProfileHeader } from "@/components/dashboard/ProfileHeader";
import { AnalyticsPanel } from "@/components/dashboard/AnalyticsPanel";
import { MatchList } from "@/components/dashboard/MatchList";
import { Card } from "@/components/ui/Card";
import type { DashboardAthlete } from "@/lib/types";

export default function AthleteDashboardPage() {
  const params = useParams();
  const id = params?.id as string;

  const [data, setData] = useState<DashboardAthlete | null>(null);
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

        const dashboard = await getAthleteDashboard(id);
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
          <p className="text-chalk-dim">Athlete ID is missing from URL.</p>
        </Card>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-ink p-6">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="h-32 rounded-2xl bg-surface-2 border border-line animate-pulse" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-24 rounded-xl bg-surface-2 border border-line animate-pulse"
              />
            ))}
          </div>
          <div className="h-96 rounded-2xl bg-surface-2 border border-line animate-pulse" />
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
          <p className="text-chalk-dim">Could not load athlete profile.</p>
        </Card>
      </div>
    );
  }

  const topScore = data.matches?.[0]?.score ?? 0;
  const totalMatches = data.matches?.length ?? 0;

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

        {/* Analytics Panel */}
        <AnalyticsPanel
          profile={data.profile}
          topScore={topScore}
          totalMatches={totalMatches}
        />

        {/* Matches */}
        <MatchList
          matches={data.matches}
          title="Matched Brands"
          emptyMessage="No brand matches yet. Complete your profile to get matched."
        />

        {/* Interest Submissions Summary */}
        {data.submissions && data.submissions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <h2 className="headline text-xl">Form Submissions</h2>
            <Card className="p-6">
              <p className="text-chalk-dim mb-4">
                You have submitted <strong className="text-chalk">{data.submissions.length}</strong> form{" "}
                {data.submissions.length === 1 ? "entry" : "entries"}.
              </p>
              <p className="text-sm text-chalk-dim">
                Each submission triggers an automatic match computation. Your matches update in real-time.
              </p>
            </Card>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
