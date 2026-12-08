import { ArcRing } from "@/components/ring";
import { BottomInset, Pager, PrimaryButton, Screen, TopInset } from "@/components/ui";

export type PreviewCard = {
  label: string;
  value: string;
  caption?: string;
  bars?: number[];
};

export type OnboardingStepProps = {
  index: number;
  accent: string;
  ring: { src: string; width: number; height: number; left: number; top: number };
  metric: string;
  metricLabel: string;
  title: string;
  body: string;
  cards: [PreviewCard, PreviewCard];
  next: string;
};

/** Shared layout for onboarding steps 2–5 (Figma 2:2140, 2:2194, 2:2248, 2:2302). */
export function OnboardingStep(p: OnboardingStepProps) {
  return (
    <Screen>
      <TopInset />
      <div className="relative flex w-full flex-1 flex-col items-center gap-[28px] overflow-clip px-[16px] pt-[24px]">
        <ArcRing size={210} {...p.ring}>
          <p
            className="font-display text-[34px] leading-[40px] text-text"
          >
            {p.metric}
          </p>
          <p
            className="text-[13px] leading-[18px] font-medium"
            style={{ color: p.accent }}
          >
            {p.metricLabel}
          </p>
        </ArcRing>
        <div className="flex w-full flex-col items-start gap-[10px]">
          <h1 className="font-display text-[34px] leading-[40px] text-text">{p.title}</h1>
          <p className="w-full text-[16px] leading-[22px] text-muted">{p.body}</p>
        </div>
        <div className="flex w-full items-stretch gap-[12px]">
          {p.cards.map((c) => (
            <div
              key={c.label}
              className="flex min-w-px flex-1 flex-col items-start gap-[10px] overflow-clip rounded-[22px] border-[0.5px] border-line-strong bg-chip p-[16px] backdrop-blur-[12px]"
            >
              <p className="whitespace-nowrap text-[13px] leading-[18px] font-medium text-muted">
                {c.label}
              </p>
              <p className="whitespace-nowrap font-display text-[22px] leading-[28px] text-text">
                {c.value}
              </p>
              {c.caption && (
                <p className="text-[13px] leading-[18px] text-muted">{c.caption}</p>
              )}
              {c.bars && (
                <div className="flex items-end gap-[5px]">
                  {c.bars.map((h, i) => (
                    <div
                      key={i}
                      className="w-[12px] rounded-[4px]"
                      style={{
                        height: h,
                        background: i === c.bars!.length - 1 ? p.accent : "rgba(255,255,255,0.16)",
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="relative flex w-full flex-col items-center gap-[24px] px-[16px] pb-[8px] pt-[16px]">
        <Pager count={5} active={p.index} />
        <PrimaryButton href={p.next}>Continue</PrimaryButton>
      </div>
      <BottomInset />
    </Screen>
  );
}
