"use client";

/**
 * NextPlay Collective — Brand Interest Form
 * Multi-step form with progressive disclosure
 * Inline validation, tooltips, submit to /api/forms/brand
 * Links to /dashboard/brand/[id] with top matches
 */

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { submitBrandForm } from "@/lib/api";
import {
  type BrandForm,
  type ContractType,
  type OpportunityType,
  VALUES,
  AUDIENCE_SEGMENTS,
  GEO_SUGGESTIONS,
  CONTRACT_TYPE_OPTIONS,
  OPPORTUNITY_TYPE_OPTIONS,
  CONTRACT_TYPE_LABELS,
  OPPORTUNITY_TYPE_LABELS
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

type Step = 1 | 2 | 3 | 4;

interface Errors {
  name?: string;
  targetAudience?: string;
  contractTypes?: string;
  opportunityTypes?: string;
  budgetMin?: string;
  budgetMax?: string;
  email?: string;
  password?: string;
}

export default function BrandFormPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [isLoading, setIsLoading] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});

  // Form state
  const [form, setForm] = useState<BrandForm>({
    name: "",
    email: "",
    password: "",
    logoUrl: "",
    description: "",
    industry: "",
    campaignGoal: "",
    targetAudience: [],
    geographicFocus: [],
    interestAreas: [],
    interestFreeText: "",
    values: [],
    contractTypes: [],
    opportunityTypes: [],
    budgetMin: undefined,
    budgetMax: undefined
  });

  const validateStep = (stepNum: Step): boolean => {
    const newErrors: Errors = {};

    if (stepNum === 1) {
      if (!form.name.trim()) newErrors.name = "Brand name is required";
    }

    if (stepNum === 2) {
      if (form.targetAudience.length === 0)
        newErrors.targetAudience = "Select at least one target audience";
      if (form.contractTypes.length === 0)
        newErrors.contractTypes = "Select at least one contract type";
      if (form.opportunityTypes.length === 0)
        newErrors.opportunityTypes = "Select at least one opportunity type";
    }

    if (stepNum === 3) {
      if (form.budgetMin && form.budgetMax && form.budgetMin > form.budgetMax) {
        newErrors.budgetMax = "Max budget must be greater than or equal to min";
      }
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

    if (step === 4) {
      // Submit form
      setIsLoading(true);
      try {
        const response = await submitBrandForm(form);
        setSuccessId(response.brand.id);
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

  const updateForm = (updates: Partial<BrandForm>) => {
    setForm((prev) => ({ ...prev, ...updates }));
  };

  if (successId) {
    return (
      <FormShell
        title="Welcome to NextPlay Collective!"
        totalSteps={4}
        currentStep={4}
        onBack={() => {}}
        onNext={() => {}}
        successMessage={
          <div className="space-y-4">
            <p>
              Your brand profile has been created and we're finding the perfect athlete partners for
              you.
            </p>
            <p className="text-sm text-chalk-dim">
              Explore personalized matches that align with your brand values and campaign goals.
            </p>
          </div>
        }
        successCTA={{
          href: `/dashboard/brand/${successId}`,
          label: "Start Scouting"
        }}
      />
    );
  }

  return (
    <FormShell
      title="Brand Interest Form"
      description="Join the NextPlay Collective and discover authentic athlete partnerships"
      totalSteps={4}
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
              Tell Us About Your Brand
            </h2>
            <p className="text-chalk-dim text-sm">Step 1 of 4 — Brand Overview</p>
          </motion.div>

          <Field
            label="Brand Name"
            hint="Your company or brand name"
            error={errors.name}
            required
          >
            <Input
              type="text"
              value={form.name}
              onChange={(e) => updateForm({ name: e.target.value })}
              placeholder="e.g., Nike, Liquid IV, Warby Parker"
              autoFocus
            />
          </Field>

          <Field
            label="Industry (optional)"
            hint="e.g., Sportswear, Beverages, Eyewear, Tech"
          >
            <Input
              type="text"
              value={form.industry || ""}
              onChange={(e) => updateForm({ industry: e.target.value })}
              placeholder="e.g., Sportswear, Health & Wellness, Fintech"
            />
          </Field>

          <Field
            label="Brand Description (optional)"
            hint="Tell athletes about your brand mission and values"
          >
            <Textarea
              value={form.description || ""}
              onChange={(e) => updateForm({ description: e.target.value })}
              placeholder="Share your brand story, what you stand for, and why athletes should care..."
              rows={4}
            />
          </Field>

          <Field
            label="Campaign Goal (optional)"
            hint="What are you hoping to achieve with athlete partnerships?"
          >
            <Input
              type="text"
              value={form.campaignGoal || ""}
              onChange={(e) => updateForm({ campaignGoal: e.target.value })}
              placeholder="e.g., Build Gen-Z awareness, Drive product trials, Thought leadership"
            />
          </Field>

          <Field
            label="Logo URL (optional)"
            hint="Link to your brand logo or image"
          >
            <Input
              type="url"
              value={form.logoUrl || ""}
              onChange={(e) => updateForm({ logoUrl: e.target.value })}
              placeholder="https://example.com/logo.png"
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
              Partnership Criteria
            </h2>
            <p className="text-chalk-dim text-sm">Step 2 of 4 — Your Ideal Athletes</p>
          </motion.div>

          <Field
            label="Target Audience"
            hint="Which demographics are you trying to reach?"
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
            label="Brand Values"
            hint="Core values your brand represents (helps match with aligned athletes)"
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
              placeholder="e.g., California, Texas, National, Online"
            />
          </Field>

          <Field
            label="Interest Areas (tags)"
            hint="Sports, hobbies, or niches you care about (e.g., Soccer, Fitness, Gaming)"
          >
            <TagInput
              value={form.interestAreas}
              onChange={(value) => updateForm({ interestAreas: value })}
              placeholder="e.g., Soccer, Fitness, Sustainability"
            />
          </Field>

          <Field
            label="Additional Interest Details (optional)"
            hint="Elaborate on your brand interests and ideal athlete profiles"
          >
            <Textarea
              value={form.interestFreeText || ""}
              onChange={(e) => updateForm({ interestFreeText: e.target.value })}
              placeholder="Describe the type of athletes you're looking for, specific interests, or partnership goals..."
              rows={4}
            />
          </Field>

          <Field
            label="Contract Types"
            hint="Types of partnerships you're interested in"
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
            hint="Types of collaborations you're offering"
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

      {step === 3 && (
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl md:text-3xl font-display font-bold text-chalk mb-1">
              Budget & Account
            </h2>
            <p className="text-chalk-dim text-sm">Step 3 of 4 — Investment & Login</p>
          </motion.div>

          <Field
            label="Partnership Budget Range (optional)"
            hint="What you're willing to invest in athlete partnerships per deal"
            error={errors.budgetMin || errors.budgetMax}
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

          <div className="p-4 rounded-brut bg-volt border-[3px] border-line shadow-brut flex gap-3">
            <Info size={20} className="text-black flex-shrink-0 mt-0.5" />
            <div className="text-sm text-chalk">
              <p className="font-black uppercase text-black mb-1">Account Creation (Optional)</p>
              <p className="text-chalk-dim">
                To save your brand profile and manage partnerships, provide an email and password.
                You can also submit without creating an account.
              </p>
            </div>
          </div>

          <Field
            label="Email (optional)"
            hint="For account creation and athlete notifications"
            error={errors.email}
          >
            <Input
              type="email"
              value={form.email || ""}
              onChange={(e) => updateForm({ email: e.target.value })}
              placeholder="you@brand.com"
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
              Review & Submit
            </h2>
            <p className="text-chalk-dim text-sm">Step 4 of 4 — Confirm Details</p>
          </motion.div>

          <Card className="p-6 bg-surface-2">
            <h3 className="text-lg font-semibold text-chalk mb-4">Your Brand Profile</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-chalk-dim">Brand Name</span>
                <span className="text-chalk font-medium">{form.name}</span>
              </div>
              {form.industry && (
                <div className="flex justify-between">
                  <span className="text-chalk-dim">Industry</span>
                  <span className="text-chalk font-medium">{form.industry}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-chalk-dim">Target Audiences</span>
                <span className="text-chalk font-medium text-right max-w-xs">
                  {form.targetAudience.join(", ") || "—"}
                </span>
              </div>
              {form.campaignGoal && (
                <div className="flex justify-between">
                  <span className="text-chalk-dim">Campaign Goal</span>
                  <span className="text-chalk font-medium text-right max-w-xs">
                    {form.campaignGoal}
                  </span>
                </div>
              )}
              {form.budgetMin && form.budgetMax && (
                <div className="flex justify-between">
                  <span className="text-chalk-dim">Budget Range</span>
                  <span className="text-chalk font-medium">
                    ${form.budgetMin.toLocaleString()} - ${form.budgetMax.toLocaleString()}
                  </span>
                </div>
              )}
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
              Policy. Your profile will be used to match you with relevant athlete partners.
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
