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
          "relative flex gap-6 items-start p-6 rounded-2xl border border-line bg-gradient-to-r from-surface to-surface-2",
          "shadow-md",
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
                className="w-24 h-24 rounded-full object-cover border-4 border-blaze"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-surface-2 border-4 border-blaze flex items-center justify-center">
                <span className="text-3xl font-bold text-chalk">
                  {profile.name[0]?.toUpperCase()}
                </span>
              </div>
            )
          ) : profile.logoUrl ? (
            <img
              src={profile.logoUrl}
              alt={profile.name}
              className="w-24 h-24 rounded-lg object-cover border-4 border-volt"
            />
          ) : (
            <div className="w-24 h-24 rounded-lg bg-surface-2 border-4 border-volt flex items-center justify-center">
              <span className="text-2xl font-bold text-chalk">
                {profile.name[0]?.toUpperCase()}
              </span>
            </div>
          )}
        </div>

        {/* Info section */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h1 className="headline text-3xl mb-1">{profile.name}</h1>
              <div className="flex items-center gap-3">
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
                  className="flex items-center gap-2"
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
