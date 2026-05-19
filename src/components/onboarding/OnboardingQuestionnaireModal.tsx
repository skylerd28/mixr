import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/cn";

const INTEREST_OPTIONS = ["Songwriting", "Collabs", "Drumming", "Mixing", "Other"] as const;

const OPEN_TO_OPTIONS = [
  { id: "gig", label: "Gig offers" },
  { id: "brand", label: "Brand deals" },
  { id: "collab", label: "Collaborating" },
] as const;

type OpenToId = (typeof OPEN_TO_OPTIONS)[number]["id"];

const STEP_TITLES = [
  "What are you most interested in?",
  "Tell us about yourself",
  "What are you open to?",
] as const;

export function OnboardingQuestionnaireModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const titleId = useId();
  const [step, setStep] = useState(0);
  const [interest, setInterest] = useState<(typeof INTEREST_OPTIONS)[number] | "">("");
  const [interestOther, setInterestOther] = useState("");
  const [bio, setBio] = useState("");
  const [openTo, setOpenTo] = useState<Record<OpenToId, boolean>>({
    gig: false,
    brand: false,
    collab: false,
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    setStep(0);
    setInterest("");
    setInterestOther("");
    setBio("");
    setOpenTo({ gig: false, brand: false, collab: false });
  }, [open]);

  if (!open) return null;

  const canNextStep0 = interest !== "" && (interest !== "Other" || interestOther.trim().length > 0);
  const canFinish =
    openTo.gig || openTo.brand || openTo.collab;

  const toggleOpenTo = (id: OpenToId) => {
    setOpenTo((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleFinish = () => {
    onClose();
  };

  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6">
      <button
        type="button"
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        aria-label="Close dialog"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          "relative z-[1] flex max-h-[88vh] w-full max-w-md flex-col overflow-hidden rounded-card border border-mixr-border bg-mixr-surface",
          "shadow-2xl shadow-black/60"
        )}
      >
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-mixr-border px-4 py-3 sm:px-5">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mixr-accent">
              Step {step + 1} of 3
            </p>
            <h2 id={titleId} className="mt-1 text-base font-semibold tracking-tight text-white">
              {STEP_TITLES[step]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-lg p-2 text-neutral-400 transition hover:bg-white/10 hover:text-white"
            aria-label="Close"
          >
            <X className="h-5 w-5" strokeWidth={1.5} aria-hidden />
          </button>
        </div>

        <div className="flex gap-1.5 border-b border-mixr-border px-4 py-2.5 sm:px-5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={cn(
                "h-1 flex-1 rounded-full transition-colors",
                i <= step ? "bg-mixr-accent" : "bg-white/10"
              )}
              aria-hidden
            />
          ))}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-5 sm:py-5">
          {step === 0 ? (
            <div className="space-y-3">
              <p className="text-[13px] leading-relaxed text-mixr-muted">
                Choose one — you can always update this later.
              </p>
              <fieldset className="space-y-0">
                <legend className="sr-only">Primary interest</legend>
                <div className="flex flex-col gap-2">
                  {INTEREST_OPTIONS.map((opt) => {
                    const selected = interest === opt;
                    return (
                      <label
                        key={opt}
                        className={cn(
                          "flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-[13px] font-medium transition-colors",
                          selected
                            ? "border-mixr-accent/60 bg-mixr-accent/10 text-white"
                            : "border-mixr-border bg-black/20 text-neutral-200 hover:border-white/15"
                        )}
                      >
                        <input
                          type="radio"
                          name="mixr-onboarding-interest"
                          value={opt}
                          checked={selected}
                          onChange={() => setInterest(opt)}
                          className="h-4 w-4 shrink-0 accent-[rgb(var(--mixr-accent-rgb))]"
                        />
                        {opt}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              {interest === "Other" ? (
                <label className="block">
                  <span className="mb-1.5 block text-[12px] text-mixr-muted">Describe briefly</span>
                  <input
                    type="text"
                    value={interestOther}
                    onChange={(e) => setInterestOther(e.target.value)}
                    placeholder="e.g. A&R, live sound…"
                    className="w-full rounded-lg border border-mixr-border bg-black/25 px-3 py-2 text-[13px] text-white outline-none ring-mixr-accent/30 placeholder:text-mixr-muted focus:border-mixr-accent/40 focus:ring-2"
                  />
                </label>
              ) : null}
            </div>
          ) : null}

          {step === 1 ? (
            <div className="space-y-2">
              <p className="text-[13px] leading-relaxed text-mixr-muted">
                A short bio helps others find common ground.
              </p>
              <label htmlFor="mixr-onboarding-bio" className="sr-only">
                Your bio
              </label>
              <textarea
                id="mixr-onboarding-bio"
                rows={5}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Genres, goals, what you're working on…"
                className="w-full resize-y rounded-lg border border-mixr-border bg-black/25 px-3 py-2.5 text-[13px] leading-relaxed text-white outline-none ring-mixr-accent/30 placeholder:text-mixr-muted focus:border-mixr-accent/40 focus:ring-2"
              />
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-3">
              <p className="text-[13px] leading-relaxed text-mixr-muted">
                Select everything that applies. You can refine this later on your profile.
              </p>
              <fieldset className="space-y-0">
                <legend className="sr-only">Open to</legend>
                <div className="flex flex-col gap-2">
                  {OPEN_TO_OPTIONS.map(({ id, label }) => (
                    <label
                      key={id}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-[13px] font-medium transition-colors",
                        openTo[id]
                          ? "border-mixr-accent/60 bg-mixr-accent/10 text-white"
                          : "border-mixr-border bg-black/20 text-neutral-200 hover:border-white/15"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={openTo[id]}
                        onChange={() => toggleOpenTo(id)}
                        className="h-4 w-4 shrink-0 rounded border-mixr-border accent-[rgb(var(--mixr-accent-rgb))]"
                      />
                      {label}
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          ) : null}
        </div>

        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-mixr-border px-4 py-3 sm:px-5">
          <button
            type="button"
            onClick={() => (step === 0 ? onClose() : setStep((s) => s - 1))}
            className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[13px] font-medium text-mixr-muted transition hover:bg-white/[0.06] hover:text-white"
          >
            {step === 0 ? (
              "Cancel"
            ) : (
              <>
                <ChevronLeft className="h-4 w-4" aria-hidden />
                Back
              </>
            )}
          </button>
          {step < 2 ? (
            <button
              type="button"
              disabled={step === 0 && !canNextStep0}
              onClick={() => setStep((s) => s + 1)}
              className={cn(
                "inline-flex items-center gap-1 rounded-lg px-4 py-2 text-[13px] font-semibold text-white transition",
                "bg-mixr-accent shadow-sm shadow-black/30 hover:brightness-110",
                "disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:brightness-100"
              )}
            >
              Next
              <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
          ) : (
            <button
              type="button"
              disabled={!canFinish}
              onClick={handleFinish}
              className={cn(
                "rounded-lg px-4 py-2 text-[13px] font-semibold text-white transition",
                "bg-mixr-accent shadow-sm shadow-black/30 hover:brightness-110",
                "disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:brightness-100"
              )}
            >
              Done
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
