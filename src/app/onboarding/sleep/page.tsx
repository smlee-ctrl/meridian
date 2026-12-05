import { OnboardingStep } from "@/components/onboarding/step";

/** Figma 2:2140 — Onboarding · Sleep. */
export default function OnboardingSleep() {
  return (
    <OnboardingStep
      index={1}
      glow="38,58,224"
      accent="#8c9bff"
      ring={{ src: "/figma/arc-ring-sleep.svg", width: 218.4, height: 218.4, left: -4.2, top: -4.2 }}
      metric="6h 12m"
      metricSize={46}
      metricLabel="TIME ASLEEP"
      title="Sleep"
      body="See how long and how deeply you slept, and what changed it."
      cards={[
        { label: "DEEP SLEEP", value: "1h 21m", caption: "REM 1h 18m" },
        { label: "LAST 7 NIGHTS", value: "Steady", bars: [30, 38, 26, 40, 34, 22, 36] },
      ]}
      next="/onboarding/readiness"
    />
  );
}
