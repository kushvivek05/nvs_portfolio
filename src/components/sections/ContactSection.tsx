"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Clock, Loader2, Mail, MapPin } from "lucide-react";
import {
  ENGAGEMENT_MODELS,
  INQUIRY_BUDGETS,
  INQUIRY_PROJECT_TYPES,
  type SiteSettingsData,
} from "@/data/defaults";
import { FadeIn } from "@/components/MotionPrimitives";

interface ContactSectionProps {
  settings: SiteSettingsData;
  asPage?: boolean;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface SubmittedReceipt {
  reference: string;
  name: string;
  email: string;
  budgetRange: string;
  projectTypes: string[];
}

export function ContactSection({ settings, asPage = false }: ContactSectionProps) {
  const Heading = asPage ? "h1" : "h2";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([INQUIRY_PROJECT_TYPES[0]]);
  const [budgetRange, setBudgetRange] = useState<string>(INQUIRY_BUDGETS[1]);
  const [brief, setBrief] = useState("");
  const [website, setWebsite] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);

  const clearFieldError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const toggleProjectType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((item) => item !== type) : [...prev, type]
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = "Please enter a valid work email address.";
    }
    if (!budgetRange) {
      nextErrors.budgetRange = "Please choose an estimated budget range.";
    }
    if (brief.trim().length < 15) {
      nextErrors.brief = "Please share at least 15 characters describing your goals.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          projectTypes: selectedTypes,
          budgetRange,
          brief: brief.trim(),
          website,
        }),
      });

      const payload = (await response.json()) as {
        reference?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setSubmitError(payload.error ?? "Unable to submit your inquiry. Please try again.");
        return;
      }

      setReceipt({
        reference: payload.reference ?? "NVS-NEW",
        name: name.trim(),
        email: email.trim(),
        budgetRange,
        projectTypes: selectedTypes,
      });
    } catch {
      setSubmitError("Network error while saving your inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setCompany("");
    setSelectedTypes([INQUIRY_PROJECT_TYPES[0]]);
    setBudgetRange(INQUIRY_BUDGETS[1]);
    setBrief("");
    setWebsite("");
    setErrors({});
    setSubmitError(null);
    setReceipt(null);
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <FadeIn className="lg:col-span-5">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
              Start a Project
            </span>
            <Heading
              className={`mt-2 font-display font-bold tracking-tight text-ink ${
                asPage ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"
              }`}
            >
              Let’s build something durable together.
            </Heading>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Share your timeline, technical scope, or product vision. An engineering partner will
              respond directly with next steps.
            </p>

            <div className="mt-8 space-y-3 rounded-2xl border border-hairline bg-surface p-5 text-sm">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                <a
                  href={`mailto:${settings.email}`}
                  className="font-medium text-ink transition-colors hover:text-accent"
                >
                  {settings.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-ink-secondary">
                <Clock className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                <span>Response SLA: {settings.responseSla}</span>
              </div>
              <div className="flex items-center gap-3 text-ink-secondary">
                <MapPin className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                <span>{settings.location}</span>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                Engagement Models
              </h3>
              {ENGAGEMENT_MODELS.map((model) => (
                <div
                  key={model.title}
                  className="rounded-xl border border-hairline bg-surface p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-ink">{model.title}</span>
                    <span className="font-mono text-[10px] text-accent">{model.fit}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    {model.description}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl border border-hairline bg-surface p-6 shadow-xs sm:p-8">
              {receipt ? (
                <div className="flex flex-col items-start py-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-accent-border bg-accent-soft text-accent">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="mt-5 rounded-md border border-hairline bg-surface-subtle px-2.5 py-1 font-mono text-xs font-medium text-ink">
                    Inquiry Received · Ref #{receipt.reference}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink">
                    Thanks, {receipt.name}. We’ve received your brief.
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-secondary">
                    Your inquiry has been logged and assigned to our engineering team. We’ll follow
                    up at <span className="font-medium text-ink">{receipt.email}</span> within{" "}
                    {settings.responseSla.toLowerCase()}.
                  </p>

                  <div className="mt-6 w-full rounded-xl border border-hairline bg-canvas p-4 text-xs">
                    <div className="flex justify-between py-1">
                      <span className="text-ink-muted">Reference</span>
                      <span className="font-mono font-medium text-ink">{receipt.reference}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-ink-muted">Budget</span>
                      <span className="font-mono font-medium text-ink">{receipt.budgetRange}</span>
                    </div>
                    <div className="flex justify-between gap-4 py-1">
                      <span className="text-ink-muted">Scope</span>
                      <span className="text-right font-medium text-ink">
                        {receipt.projectTypes.length > 0
                          ? receipt.projectTypes.join(", ")
                          : "General Inquiry"}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-6 inline-flex h-10 items-center rounded-lg border border-hairline bg-canvas px-4 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Honeypot anti-spam field */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="inquiry-website">Website</label>
                    <input
                      id="inquiry-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold text-ink"
                      >
                        Full Name <span className="text-accent">*</span>
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          clearFieldError("name");
                        }}
                        placeholder="Alex Rivera"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-medium text-red-500">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-semibold text-ink"
                      >
                        Work Email <span className="text-accent">*</span>
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          clearFieldError("email");
                        }}
                        placeholder="alex@company.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-red-500">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-company"
                      className="block text-xs font-semibold text-ink"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="inquiry-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Acme Labs (optional)"
                      className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-ink">
                      What are we building?
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {INQUIRY_PROJECT_TYPES.map((type) => {
                        const selected = selectedTypes.includes(type);
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => toggleProjectType(type)}
                            aria-pressed={selected}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                              selected
                                ? "border border-accent-border bg-accent-soft text-accent"
                                : "border border-hairline bg-canvas text-ink-secondary hover:border-hairline-hover hover:text-ink"
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-ink">
                      Estimated Budget <span className="text-accent">*</span>
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {INQUIRY_BUDGETS.map((budget) => {
                        const selected = budgetRange === budget;
                        return (
                          <button
                            key={budget}
                            type="button"
                            onClick={() => setBudgetRange(budget)}
                            aria-pressed={selected}
                            className={`rounded-lg px-2.5 py-2 font-mono text-[11px] font-medium transition-colors ${
                              selected
                                ? "bg-cta-bg text-cta-text"
                                : "border border-hairline bg-canvas text-ink-secondary hover:border-hairline-hover hover:text-ink"
                            }`}
                          >
                            {budget}
                          </button>
                        );
                      })}
                    </div>
                    {errors.budgetRange && (
                      <p className="mt-1 text-xs font-medium text-red-500">{errors.budgetRange}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-brief"
                      className="block text-xs font-semibold text-ink"
                    >
                      Project Brief <span className="text-accent">*</span>
                    </label>
                    <textarea
                      id="inquiry-brief"
                      rows={4}
                      value={brief}
                      onChange={(e) => {
                        setBrief(e.target.value);
                        clearFieldError("brief");
                      }}
                      placeholder="Tell us about your product goals, timeline, and existing stack..."
                      aria-invalid={Boolean(errors.brief)}
                      className="mt-1.5 w-full resize-none rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent"
                    />
                    {errors.brief && (
                      <p className="mt-1 text-xs font-medium text-red-500">{errors.brief}</p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-500"
                    >
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-cta-bg px-6 text-sm font-medium text-cta-text transition-colors hover:bg-cta-hover disabled:opacity-60 sm:w-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Sending Inquiry...
                      </>
                    ) : (
                      <>
                        Send Project Inquiry
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
