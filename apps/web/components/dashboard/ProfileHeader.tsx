"use client";

/**
 * NextPlay Collective — ProfileHeader component
 * Displays avatar/logo, name, role badge, key chips, edit affordance
 */

import React from "react";
import { motion } from "framer-motion";
import { Edit2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";
import type { AthleteProfile, BrandProfile } from "@/lib/types";

interface ProfileHeaderProps {
  profile: AthleteProfile | BrandProfile;
  isOwner?: boolean;
  onEdit?: () => void;
  className?: string;
}

function isAthleteProfile(
  profile: AthleteProfile | BrandProfile
): profile is AthleteProfile {
  return "sports" in profile && Array.isArray(profile.sports);
}

export const ProfileHeader = React.forwardRef<HTMLDivElement, ProfileHeaderProps>(
  ({ profile, isOwner = false, onEdit, className }, ref) => {
    const isAthlete = isAthleteProfile(profile);

    return (
      <motion.div
        ref={ref}
        className={cn(
          "relative flex flex-col md:flex-row gap-4 md:gap-6 items-start md:items-start p-6 rounded-brut border-[3px] border-line bg-surface",
          "shadow-brut",
          className
        )}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Avatar/Logo */}
        <div className="flex-shrink-0">
          {isAthlete ? (
            profile.photoUrl ? (
              <img
                src={profile.photoUrl}
                alt={profile.name}
                className="rounded-full object-cover border-4 border-blaze"
                style={{ width: "clamp(3rem, 20vw, 6rem)", height: "clamp(3rem, 20vw, 6rem)" }}
              />
            ) : (
              <div className="rounded-full bg-surface-2 border-4 border-blaze flex items-center justify-center" style={{ width: "clamp(3rem, 20vw, 6rem)", height: "clamp(3rem, 20vw, 6rem)" }}>
                <span className="font-bold text-chalk" style={{ fontSize: "clamp(1.5rem, 8vw, 2rem)" }}>
                  {profile.name[0]?.toUpperCase()}
                </span>
              </div>
            )
          ) : profile.logoUrl ? (
            <img
              src={profile.logoUrl}
              alt={profile.name}
              className="rounded-lg object-cover border-4 border-volt"
              style={{ width: "clamp(3rem, 20vw, 6rem)", height: "clamp(3rem, 20vw, 6rem)" }}
            />
          ) : (
            <div className="rounded-lg bg-surface-2 border-4 border-volt flex items-center justify-center" style={{ width: "clamp(3rem, 20vw, 6rem)", height: "clamp(3rem, 20vw, 6rem)" }}>
              <span className="font-bold text-chalk" style={{ fontSize: "clamp(1.5rem, 8vw, 2rem)" }}>
                {profile.name[0]?.toUpperCase()}
              </span>
            </div>
          )}
        </div>

        {/* Info section */}
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 md:gap-0 mb-3">
            <div className="flex-1">
              <h1 className="headline mb-1" style={{ fontSize: "clamp(1.5rem, 5vw, 1.875rem)" }}>{profile.name}</h1>
              <div className="flex flex-wrap items-center gap-3">
                <Tag
                  label={isAthlete ? "Athlete" : "Brand"}
                  variant="default"
                  accent={isAthlete ? "blaze" : "volt"}
                />
                {isAthlete && profile.school && (
                  <span className="text-sm text-chalk-dim">{profile.school}</span>
                )}
                {!isAthlete && profile.industry && (
                  <span className="text-sm text-chalk-dim">{profile.industry}</span>
                )}
              </div>
            </div>
            {isOwner && onEdit && (
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onEdit}
                  className="flex items-center gap-2 flex-shrink-0"
                >
                  <Edit2 size={16} />
                  Edit
                </Button>
              </motion.div>
            )}
          </div>

          {/* Bio/Description */}
          {isAthlete && profile.bio && (
            <p className="text-sm text-chalk mb-3">{profile.bio}</p>
          )}
          {!isAthlete && profile.description && (
            <p className="text-sm text-chalk mb-3">{profile.description}</p>
          )}

          {/* Key tags */}
          <div className="flex flex-wrap gap-2">
            {isAthlete ? (
              <>
                {profile.sports.slice(0, 3).map((sport) => (
                  <Tag key={sport} label={sport} accent="blaze" />
                ))}
                {profile.values.slice(0, 2).map((value) => (
                  <Tag key={value} label={value} accent="volt" />
                ))}
              </>
            ) : (
              <>
                {profile.interestAreas?.slice(0, 3).map((area) => (
                  <Tag key={area} label={area} accent="volt" />
                ))}
                {profile.values.slice(0, 2).map((value) => (
                  <Tag key={value} label={value} accent="azure" />
                ))}
              </>
            )}
          </div>
        </div>
      </motion.div>
    );
  }
);

ProfileHeader.displayName = "ProfileHeader";
