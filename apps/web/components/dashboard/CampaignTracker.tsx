"use client";

/**
 * NextPlay Collective — CampaignTracker component
 * Brand campaign tracker: list/column by status (DRAFT/ACTIVE/PAUSED/COMPLETED/CANCELLED)
 * with budget + dates, tasteful card layout
 */

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/utils";
import { Tag } from "@/components/ui/Tag";
import { Card } from "@/components/ui/Card";
import type { Campaign } from "@/lib/types";
import { CampaignStatus } from "@/lib/types";

interface CampaignTrackerProps {
  campaigns: Campaign[];
  loading?: boolean;
  className?: string;
}

const STATUS_COLORS = {
  DRAFT: "azure" as const,
  ACTIVE: "volt" as const,
  PAUSED: "blaze" as const,
  COMPLETED: "gold" as const,
  CANCELLED: "chalk-dim" as const
};

// Proper color mapping without type issues
function getStatusColor(status: CampaignStatus): "blaze" | "volt" | "azure" | "gold" {
  const colors: Record<CampaignStatus, "blaze" | "volt" | "azure" | "gold"> = {
    [CampaignStatus.DRAFT]: "azure",
    [CampaignStatus.ACTIVE]: "volt",
    [CampaignStatus.PAUSED]: "blaze",
    [CampaignStatus.COMPLETED]: "gold",
    [CampaignStatus.CANCELLED]: "azure"
  };
  return colors[status] || "azure";
}

function CampaignCard({ campaign }: { campaign: Campaign }) {
  const statusColor = getStatusColor(campaign.status);
  const startDate = campaign.startDate
    ? new Date(campaign.startDate).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      })
    : undefined;
  const endDate = campaign.endDate
    ? new Date(campaign.endDate).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      })
    : undefined;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="p-4 hover:shadow-lg transition-shadow">
        <div className="flex items-start justify-between mb-3">
          <h4 className="font-semibold text-chalk flex-1 pr-2">{campaign.name}</h4>
          <Tag
            label={campaign.status}
            variant="default"
            accent={statusColor}
            className="flex-shrink-0"
          />
        </div>

        {campaign.notes && (
          <p className="text-sm text-chalk-dim mb-3">{campaign.notes}</p>
        )}

        <div className="space-y-2 text-sm">
          {campaign.budget && (
            <div className="flex justify-between">
              <span className="text-chalk-dim">Budget</span>
              <span className="font-semibold text-volt">
                {formatCurrency(campaign.budget)}
              </span>
            </div>
          )}

          {(startDate || endDate) && (
            <div className="flex justify-between">
              <span className="text-chalk-dim">Duration</span>
              <span className="font-semibold text-azure">
                {startDate && endDate
                  ? `${startDate} — ${endDate}`
                  : startDate
                    ? `From ${startDate}`
                    : endDate
                      ? `Until ${endDate}`
                      : "TBD"}
              </span>
            </div>
          )}

          {campaign.athleteId && (
            <div className="flex justify-between">
              <span className="text-chalk-dim">Athlete Assigned</span>
              <span className="font-semibold text-blaze">Yes</span>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}

export const CampaignTracker = React.forwardRef<
  HTMLDivElement,
  CampaignTrackerProps
>(({ campaigns, loading = false, className }, ref) => {
  const groupedByStatus = React.useMemo(() => {
    const groups: Record<CampaignStatus, Campaign[]> = {
      DRAFT: [],
      ACTIVE: [],
      PAUSED: [],
      COMPLETED: [],
      CANCELLED: []
    };

    campaigns.forEach((campaign) => {
      groups[campaign.status].push(campaign);
    });

    return groups;
  }, [campaigns]);

  const statusOrder: CampaignStatus[] = [
    CampaignStatus.ACTIVE,
    CampaignStatus.DRAFT,
    CampaignStatus.PAUSED,
    CampaignStatus.COMPLETED,
    CampaignStatus.CANCELLED
  ];

  return (
    <div ref={ref} className={cn("space-y-6", className)}>
      <h2 className="headline text-xl">Campaigns</h2>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-24 rounded-xl bg-surface-2 border border-line animate-pulse"
            />
          ))}
        </div>
      ) : campaigns.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-chalk-dim">No campaigns yet</p>
        </div>
      ) : (
        <div className="space-y-6">
          {statusOrder.map((status) => {
            const items = groupedByStatus[status];
            if (items.length === 0) return null;

            return (
              <motion.div
                key={status}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-3">
                  <span className="kicker text-xs">{status}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {items.map((campaign) => (
                    <CampaignCard key={campaign.id} campaign={campaign} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
});

CampaignTracker.displayName = "CampaignTracker";
