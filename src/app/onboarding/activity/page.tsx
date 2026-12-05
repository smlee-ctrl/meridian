import { OnboardingStep } from "@/components/onboarding/step";

/** Figma 2:2248 — Onboarding · Activity. */
export default function OnboardingActivity() {
  return (
    <OnboardingStep
      index={3}
      glow="107,79,31"
      accent="#e8c37a"
      ring={{ src: "/figma/arc-ring-activity.svg", width: 214.206, height: 218.4, left: 0, top: -4.2 }}
      metric="38 min"
      metricSize={46}
      metricLabel="ZONE 2"
      title="Activity"
      body="Workouts are spotted automatically and synced to your plan or your own workout sheet."
      cards={[
        { label: "DETECTED", value: "Ride · 46 min", caption: "Yesterday 18:12" },
        { label: "THIS WEEK", value: "4 of 5", bars: [22, 0, 30, 26, 0, 34, 28] },
      ]}
      next="/onboarding/stress"
    />
  );
}
