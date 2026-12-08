import { BottomInset, Chip, Glow, Pager, PrimaryButton, Screen, TopInset } from "@/components/ui";

/** Figma 2:2093 — Onboarding · Meet Meridian. */
export default function MeetMeridian() {
  return (
    <Screen>
      <Glow
        height={460}
        cy="78.6%"
        ry="35.7%"
        stops="rgba(10,132,255,0.22) 0%, rgba(10,132,255,0) 100%"
      />
      <TopInset />
      <div className="relative flex w-full flex-1 flex-col items-center gap-[28px] overflow-clip px-[16px] pt-[24px]">
        <div className="relative size-[210px] shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/figma/arc-ring-meet.svg"
            alt=""
            width={218.4}
            height={218.4}
            className="absolute left-[-4.2px] top-[-4.2px] max-w-none"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/figma/logo-mark-64.svg"
            alt=""
            width={64}
            height={64}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          />
        </div>
        <div className="flex w-full flex-col items-start gap-[10px]">
          <h1 className="font-display text-[34px] leading-[41px] text-text">Meet Meridian</h1>
          <p className="w-full text-[17px] leading-[22px] text-muted">
            A coach for sleep, recovery and training, built on the devices you already wear.
          </p>
        </div>
        <div className="flex w-full flex-wrap items-center gap-[8px]">
          <Chip>Oura</Chip>
          <Chip>Apple Watch</Chip>
          <Chip>WHOOP</Chip>
          <Chip>Garmin</Chip>
        </div>
      </div>
      <div className="relative flex w-full flex-col items-center gap-[24px] px-[16px] pb-[8px] pt-[16px]">
        <Pager count={5} active={0} />
        <PrimaryButton href="/onboarding/sleep">Continue</PrimaryButton>
      </div>
      <BottomInset />
    </Screen>
  );
}
