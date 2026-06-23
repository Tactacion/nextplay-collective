"use client";

/**
 * NextPlay Collective — Athlete Interest Form
 * Multi-step form with progressive disclosure (demographics section)
 * Inline validation, tooltips, submit to /api/forms/athlete
 * Links to /dashboard/athlete/[id] with top matches
 */

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { submitAthleteForm } from "@/lib/api";
import {
  type AthleteForm,
  type ContractType,
  type OpportunityType,
  type IncomeRange,
  SPORTS,
  VALUES,
  AUDIENCE_SEGMENTS,
  GEO_SUGGESTIONS,
  CONTRACT_TYPE_OPTIONS,
  OPPORTUNITY_TYPE_OPTIONS,
  INCOME_RANGE_OPTIONS,
  CONTRACT_TYPE_LABELS,
  OPPORTUNITY_TYPE_LABELS,
  INCOME_RANGE_LABELS
} from "@/lib/types";
import { FormShell } from "@/components/forms/FormShell";
import { Field } from "@/components/forms/Field";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { MultiSelect } from "@/components/ui/MultiSelect";
import { TagInput } from "@/components/ui/TagInput";
import { Select } from "@/components/ui/Select";
import { Card } from "@/components/ui/Card";

type Step = 1 | 2 | 3 | 4 | 5;

interface Errors {
  name?: string;
  sports?: string;
  followers?: string;
  engagementRate?: string;
  audienceFit?: string;
  targetAudience?: string;
  contractTypes?: string;
  opportunityTypes?: string;
  email?: string;
  password?: string;
}

export default function AthleteFormPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [isLoading, setIsLoading] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});

  // Form state
  const [form, setForm] = useState<AthleteForm>({
    name: "",
    email: "",
    password: "",
    photoUrl: "",
    bio: "",
    school: "",
    sports: [],
    degrees: [],
    values: [],
    geographicFocus: [],
    targetAudience: [],
    contractTypes: [],
    opportunityTypes: [],
    audienceFit: 50,
    followers: 0,
    engagementRate: 0,
    incomeRange: undefined,
    budgetMin: undefined,
    budgetMax: undefined,
    demographicsConsent: false,
    genderIdentity: undefined,
    race: undefined,
    ethnicity: undefined
  });

  const validateStep = (stepNum: Step): boolean => {
    const newErrors: Errors = {};

    if (stepNum === 1) {
      if (!form.name.trim()) newErrors.name = "Name is required";
      if (form.sports.length === 0) newErrors.sports = "Select at least one sport";
    }

    if (stepNum === 2) {
      if (form.followers < 0) newErrors.followers = "Followers must be ≥ 0";
      if (form.engagementRate < 0 || form.engagementRate > 100)
        newErrors.engagementRate = "Engagement rate must be 0-100%";
    }

    if (stepNum === 3) {
      if (form.targetAudience.length === 0)
        newErrors.targetAudience = "Select at least one target audience";
      if (form.contractTypes.length === 0)
        newErrors.contractTypes = "Select at least one contract type";
      if (form.opportunityTypes.length === 0)
        newErrors.opportunityTypes = "Select at least one opportunity type";
    }

    if (stepNum === 4) {
      if (form.email && !form.email.includes("@")) {
        newErrors.email = "Enter a valid email";
      }
      if (form.password && form.password.length < 8) {
        newErrors.password = "Password must be at least 8 characters";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = async () => {
    if (!validateStep(step)) return;

    if (step === 5) {
      // Submit form
      setIsLoading(true);
      try {
        const response = await submitAthleteForm(form);
        setSuccessId(response.athlete.id);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Submission failed";
        setErrors({ name: message });
        setIsLoading(false);
      }
    } else {
      setStep((step + 1) as Step);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((step - 1) as Step);
      setErrors({});
    }
  };

  const updateForm = (updates: Partial<AthleteForm>) => {
    setForm((prev) => ({ ...prev, ...updates }));
  };

  if (successId) {
    return (
      <FormShell
        title="Welcome to NextPlay Collective!"
        totalSteps={5}
        currentStep={5}
        onBack={() => {}}
        onNext={() => {}}
        successMessage={
          <div className="space-y-4">
            <p>
              Your profile has been created and our matching engine is finding your top brand partners.
            </p>
            <p className="text-sm text-chalk-dim">
              Explore personalized matches that align with your values, audience, and goals.
            </p>
          </div>
        }
        successCTA={{
          href: `/dashboard/athlete/${successId}`,
          label: "View Your Matches"
        }}
      />
    );
  }

  return (
    <FormShell
      title="Athlete Interest Form"
      description="Join the NextPlay Collective and find authentic brand partnerships"
      totalSteps={5}
      currentStep={step}
      onBack={handleBack}
      onNext={handleNext}
      isNextDisabled={Object.keys(errors).length > 0}
      isLoading={isLoading}
    >
      {step === 1 && (
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl md:text-3xl font-display font-bold text-chalk mb-1">
              Tell Us About You
            </h2>
            <p className="text-chalk-dim text-sm">Step 1 of 5 — Profile Basics</p>
          </motion.div>

          <Field
            label="Name"
            hint="Your full name as it should appear on your profile"
            error={errors.name}
            required
          >
            <Input
              type="text"
              value={form.name}
              onChange={(e) => updateForm({ name: e.target.value })}
              placeholder="e.g., Alex Johnson"
              autoFocus
            />
          </Field>

          <Field
            label="Sports"
            hint="All sports you compete in or represent (multi-select)"
            error={errors.sports}
            required
          >
            <MultiSelect
              options={SPORTS}
              value={form.sports}
              onChange={(value) => updateForm({ sports: value })}
            />
          </Field>

          <Field
            label="School (optional)"
            hint="College or institution you represent"
          >
            <Input
              type="text"
              value={form.school || ""}
              onChange={(e) => updateForm({ school: e.target.value })}
              placeholder="e.g., Stanford University"
            />
          </Field>

          <Field
            label="Degrees / Academic Focus (optional)"
            hint="Comma-separated or press Enter to add"
          >
            <TagInput
              value={form.degrees}
              onChange={(value) => updateForm({ degrees: value })}
              placeholder="e.g., Business Administration, Engineering"
            />
          </Field>

          <Field
            label="Bio (optional)"
            hint="Tell brands about yourself in a few sentences"
          >
            <Textarea
              value={form.bio || ""}
              onChange={(e) => updateForm({ bio: e.target.value })}
              placeholder="Highlight your achievements, passions, and brand fit..."
              rows={4}
            />
          </Field>

          <Field
            label="Photo URL (optional)"
            hint="Link to your headshot or profile photo"
          >
            <Input
              type="url"
              value={form.photoUrl || ""}
              onChange={(e) => updateForm({ photoUrl: e.target.value })}
              placeholder="https://example.com/photo.jpg"
            />
          </Field>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl md:text-3xl font-display font-bold text-chalk mb-1">
              Reach & Engagement
            </h2>
            <p className="text-chalk-dim text-sm">Step 2 of 5 — Your Social Impact</p>
          </motion.div>

          <Field
            label="Followers"
            hint="Total follower count across your social media"
            error={errors.followers}
            required
          >
            <Input
              type="number"
              value={form.followers}
              onChange={(e) => updateForm({ followers: Math.max(0, parseInt(e.target.value) || 0) })}
              placeholder="0"
              min="0"
            />
          </Field>

          <Field
            label="Engagement Rate (%)"
            hint="Average engagement % (likes, comments, shares / followers)"
            error={errors.engagementRate}
            required
          >
            <div className="flex items-center gap-4">
              <Input
                type="number"
                value={form.engagementRate}
                onChange={(e) => updateForm({ engagementRate: Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)) })}
                placeholder="0"
                min="0"
                max="100"
                step="0.1"
                className="flex-1"
              />
              <span className="text-chalk-dim text-sm font-medium">%</span>
            </div>
          </Field>

          <Field
            label="Audience Fit (self-rated)"
            hint="How well your audience aligns with brand partnerships (0-100)"
            required
          >
            <div className="space-y-4">
              <input
                type="range"
                min="0"
                max="100"
                value={form.audienceFit}
                onChange={(e) => updateForm({ audienceFit: parseInt(e.target.value) })}
                className="w-full h-2 bg-surface-2 rounded-brut appearance-none cursor-pointer accent-blaze border-2 border-line"
              />
              <div className="flex justify-between text-xs text-chalk-dim">
                <span>Poor (0)</span>
                <span className="font-semibold text-chalk">{form.audienceFit}</span>
                <span>Excellent (100)</span>
              </div>
            </div>
          </Field>

          <Field
            label="Income Range (optional)"
            hint="Your estimated annual income (helps with budget alignment)"
          >
            <Select
              options={INCOME_RANGE_OPTIONS.map((opt) => ({
                value: opt,
                label: INCOME_RANGE_LABELS[opt as IncomeRange]
              }))}
              value={form.incomeRange || ""}
              onChange={(e) =>
                updateForm({
                  incomeRange: e.target.value ? (e.target.value as IncomeRange) : undefined
                })
              }
              placeholder="Select income range"
            />
          </Field>

          <Field
            label="Desired Deal Value (optional)"
            hint="Budget range you're seeking for partnerships"
          >
            <div className="flex gap-4">
              <Input
                type="number"
                value={form.budgetMin || ""}
                onChange={(e) =>
                  updateForm({ budgetMin: e.target.value ? parseInt(e.target.value) : undefined })
                }
                placeholder="Min ($)"
                min="0"
              />
              <Input
                type="number"
                value={form.budgetMax || ""}
                onChange={(e) =>
                  updateForm({ budgetMax: e.target.value ? parseInt(e.target.value) : undefined })
                }
                placeholder="Max ($)"
                min="0"
              />
            </div>
          </Field>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl md:text-3xl font-display font-bold text-chalk mb-1">
              Partnership Preferences
            </h2>
            <p className="text-chalk-dim text-sm">Step 3 of 5 — Your Ideal Partners</p>
          </motion.div>

          <Field
            label="Target Audience"
            hint="Who do you primarily reach and engage?"
            error={errors.targetAudience}
            required
          >
            <MultiSelect
              options={AUDIENCE_SEGMENTS}
              value={form.targetAudience}
              onChange={(value) => updateForm({ targetAudience: value })}
            />
          </Field>

          <Field
            label="Values"
            hint="Causes and values you care about (helps align with brands)"
          >
            <MultiSelect
              options={VALUES}
              value={form.values}
              onChange={(value) => updateForm({ values: value })}
            />
          </Field>

          <Field
            label="Geographic Focus"
            hint="States, regions, or 'National'/'Online' for your reach"
          >
            <TagInput
              value={form.geographicFocus}
              onChange={(value) => updateForm({ geographicFocus: value })}
              placeholder="e.g., California, Texas, National"
            />
          </Field>

          <Field
            label="Contract Types"
            hint="Partnerships you're interested in"
            error={errors.contractTypes}
            required
          >
            <MultiSelect
              options={CONTRACT_TYPE_OPTIONS.map((opt) => CONTRACT_TYPE_LABELS[opt as ContractType])}
              value={form.contractTypes.map((ct) => CONTRACT_TYPE_LABELS[ct as ContractType])}
              onChange={(labels) => {
                const types = labels.map((label) => {
                  const entry = Object.entries(CONTRACT_TYPE_LABELS).find(
                    ([, lbl]) => lbl === label
                  );
                  return entry ? (entry[0] as ContractType) : null;
                }).filter(Boolean) as ContractType[];
                updateForm({ contractTypes: types });
              }}
            />
          </Field>

          <Field
            label="Opportunity Types"
            hint="Types of brand collaborations you're open to"
            error={errors.opportunityTypes}
            required
          >
            <MultiSelect
              options={OPPORTUNITY_TYPE_OPTIONS.map((opt) => OPPORTUNITY_TYPE_LABELS[opt as OpportunityType])}
              value={form.opportunityTypes.map((ot) => OPPORTUNITY_TYPE_LABELS[ot as OpportunityType])}
              onChange={(labels) => {
                const types = labels.map((label) => {
                  const entry = Object.entries(OPPORTUNITY_TYPE_LABELS).find(
                    ([, lbl]) => lbl === label
                  );
                  return entry ? (entry[0] as OpportunityType) : null;
                }).filter(Boolean) as OpportunityType[];
                updateForm({ opportunityTypes: types });
              }}
            />
          </Field>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl md:text-3xl font-display font-bold text-chalk mb-1">
              Secure Your Account
            </h2>
            <p className="text-chalk-dim text-sm">Step 4 of 5 — Login & Profile</p>
          </motion.div>

          <div className="p-4 rounded-brut bg-volt border-[3px] border-line shadow-brut flex gap-3">
            <Info size={20} className="text-black flex-shrink-0 mt-0.5" />
            <div className="text-sm text-chalk">
              <p className="font-black uppercase text-black mb-1">Account Creation (Optional)</p>
              <p className="text-chalk-dim">
                To save your profile and receive match notifications, provide an email and password.
                You can also submit without creating an account.
              </p>
            </div>
          </div>

          <Field
            label="Email (optional)"
            hint="For account creation and match alerts"
            error={errors.email}
          >
            <Input
              type="email"
              value={form.email || ""}
              onChange={(e) => updateForm({ email: e.target.value })}
              placeholder="you@example.com"
            />
          </Field>

          <Field
            label="Password (optional)"
            hint="At least 8 characters. Required if you provide an email."
            error={errors.password}
          >
            <Input
              type="password"
              value={form.password || ""}
              onChange={(e) => updateForm({ password: e.target.value })}
              placeholder="••••••••"
            />
          </Field>

          {/* Demographics disclosure */}
          <Card className="p-4 border border-line/50">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.demographicsConsent}
                onChange={(e) => updateForm({ demographicsConsent: e.target.checked })}
                className="mt-1.5 w-4 h-4 accent-blaze cursor-pointer"
              />
              <div className="flex-1">
                <p className="font-medium text-chalk text-sm">
                  Opt-in to Demographics Collection (Optional)
                </p>
                <p className="text-xs text-chalk-dim mt-1">
                  You can share your gender identity, race, and ethnicity to help brands find more
                  authentic partnerships. This information is encrypted, stored securely, and never
                  shared with brands. You may withdraw consent at any time.
                </p>
              </div>
            </label>
          </Card>

          {/* Demographics fields (progressive disclosure) */}
          {form.demographicsConsent && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-4 pt-4 border-t border-line"
            >
              <p className="text-xs text-chalk-dim font-medium">
                ENCRYPTED & CONFIDENTIAL — This data is never visible to brands or shared publicly.
              </p>

              <Field label="Gender Identity (optional)">
                <Input
                  type="text"
                  value={form.genderIdentity || ""}
                  onChange={(e) => updateForm({ genderIdentity: e.target.value })}
                  placeholder="e.g., Woman, Man, Non-binary, Prefer to describe"
                />
              </Field>

              <Field label="Race/Ethnicity (optional)">
                <Input
                  type="text"
                  value={form.race || ""}
                  onChange={(e) => updateForm({ race: e.target.value })}
                  placeholder="e.g., Asian American, Black, Latina/o, etc."
                />
              </Field>

              <Field label="Ethnicity (optional)">
                <Input
                  type="text"
                  value={form.ethnicity || ""}
                  onChange={(e) => updateForm({ ethnicity: e.target.value })}
                  placeholder="e.g., Mexican, Korean, Puerto Rican, etc."
                />
              </Field>
            </motion.div>
          )}
        </div>
      )}

      {step === 5 && (
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl md:text-3xl font-display font-bold text-chalk mb-1">
              Review & Submit
            </h2>
            <p className="text-chalk-dim text-sm">Step 5 of 5 — Confirm Details</p>
          </motion.div>

          <Card className="p-6 bg-surface-2">
            <h3 className="text-lg font-semibold text-chalk mb-4">Your Profile</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-chalk-dim">Name</span>
                <span className="text-chalk font-medium">{form.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-chalk-dim">Sports</span>
                <span className="text-chalk font-medium">{form.sports.join(", ")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-chalk-dim">Followers</span>
                <span className="text-chalk font-medium">{form.followers.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-chalk-dim">Engagement Rate</span>
                <span className="text-chalk font-medium">{form.engagementRate.toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-chalk-dim">Target Audiences</span>
                <span className="text-chalk font-medium text-right max-w-xs">
                  {form.targetAudience.join(", ")}
                </span>
              </div>
              {form.email && (
                <div className="flex justify-between">
                  <span className="text-chalk-dim">Email</span>
                  <span className="text-chalk font-medium">{form.email}</span>
                </div>
              )}
            </div>
          </Card>

          <div className="p-4 rounded-brut bg-azure border-[3px] border-line shadow-brut flex gap-3">
            <Info size={20} className="text-white flex-shrink-0 mt-0.5" />
            <p className="text-sm text-white">
              By submitting, you agree to the NextPlay Collective's Terms of Service and Privacy
              Policy. Your profile will be used to match you with relevant brand partnerships.
            </p>
          </div>

          {errors.name && (
            <div className="p-3 rounded-brut bg-blaze border-[3px] border-line shadow-brut">
              <p className="text-sm text-black font-bold">{errors.name}</p>
            </div>
          )}
        </div>
      )}
    </FormShell>
  );
}
