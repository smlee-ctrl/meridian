import { OnboardingStep } from "@/components/onboarding/step";

/** Figma 2:2302 — Onboarding · Stress. */
export default function OnboardingStress() {
  return (
    <OnboardingStep
      index={4}
      glow="107,47,42"
      accent="#f2917f"
      ring={{ src: "/figma/arc-ring-stress.svg", width: 214.195, height: 214.2, left: 0, top: -4.2 }}
      metric="Low"
      metricSize={64}
      metricLabel="STRESS TODAY"
      title="Stress"
      body="Track strain through the day from heart rate and HRV."
      cards={[
        { label: "HRV", value: "48 ms", caption: "Steady" },
        { label: "TODAY", value: "Calm", bars: [18, 26, 34, 22, 16, 20, 14] },
      ]}
      next="/signin"
    />
  );
}
