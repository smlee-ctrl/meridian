import { OnboardingStep } from "@/components/onboarding/step";

/** Figma 2:2194 — Onboarding · Readiness. */
export default function OnboardingReadiness() {
  return (
    <OnboardingStep
      index={2}
      accent="#66d4cf"
      ring={{ src: "/figma/arc-ring-readiness.svg", width: 216.822, height: 218.4, left: -2.625, top: -4.2 }}
      metric="72"
      metricLabel="Train light"
      title="Readiness"
      body="One score each morning that tells you whether to push or recover."
      cards={[
        { label: "Biggest drag", value: "Sleep −6", caption: "7h behind after the flight" },
        { label: "Usual range", value: "74 – 86", bars: [32, 36, 30, 38, 34, 28, 24] },
      ]}
      next="/onboarding/activity"
    />
  );
}
