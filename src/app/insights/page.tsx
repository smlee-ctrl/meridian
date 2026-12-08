import Link from "next/link";
import { Card, Overline } from "@/components/card";
import { LineChart } from "@/components/charts";
import { TabBar } from "@/components/tab-bar";
import { IconButton, LargeTitle } from "@/components/ui";

/* eslint-disable @next/next/no-img-element */

const chips = [
  { label: "HRV", href: null },
  { label: "Sleep", href: "/today/sleep" },
  { label: "Resting HR", href: "/today/heart" },
  { label: "Readiness", href: "/today/readiness" },
];

type Confidence = "mint" | "amber" | "coral";
const tagStyles: Record<Confidence, { bg: string; text: string; icon: string }> = {
  mint: { bg: "bg-[rgba(48,209,88,0.11)]", text: "text-[#30d158]", icon: "/figma/icon-check.svg" },
  amber: { bg: "bg-[rgba(255,214,10,0.11)]", text: "text-[#ffd60a]", icon: "/figma/icon-check-amber.svg" },
  coral: { bg: "bg-[rgba(255,69,58,0.12)]", text: "text-[#ff453a]", icon: "/figma/icon-info-coral.svg" },
};

const correlations: { cause: string; effect: string; confidence: string; tone: Confidence; n: string }[] = [
  { cause: "Asleep after 23:30", effect: "HRV −12% next morning", confidence: "Medium–high confidence", tone: "mint", n: "n = 38 nights" },
  { cause: "Alcohol on 3+ nights a week", effect: "Deep sleep −22%", confidence: "High confidence", tone: "mint", n: "n = 12 weeks" },
  { cause: "Eastbound long-haul flight", effect: "Resting HR +3 bpm for ~2 days", confidence: "Medium confidence", tone: "amber", n: "n = 14 flights" },
  { cause: "Training before 07:00", effect: "Readiness +4 next day", confidence: "Low confidence", tone: "coral", n: "n = 9 sessions" },
];

/** Figma 2:820 — Insights. */
export default function Insights() {
  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center gap-[16px] pb-[120px]">
      <div className="relative flex w-full flex-col items-center">
        <LargeTitle title="Insights" action={<IconButton icon="/figma/icon-user.svg" label="Profile" href="/you" transitionTypes={["nav-forward"]} />} />
      </div>

      <nav aria-label="Metric" className="no-scrollbar relative flex w-full items-start gap-[8px] overflow-x-auto px-[16px] pt-[14px]">
        {chips.map((c) =>
          c.href ? (
            <Link transitionTypes={["nav-forward"]} key={c.label} href={c.href} className="flex h-[36px] shrink-0 items-center rounded-full bg-chip px-[14px] text-[15px] leading-[20px] text-text hover:bg-surface-2">
              {c.label}
            </Link>
          ) : (
            <span key={c.label} aria-current="page" className="flex h-[36px] shrink-0 items-center rounded-full bg-white px-[14px] text-[15px] leading-[20px] font-semibold text-on-light">
              {c.label}
            </span>
          ),
        )}
      </nav>

      <div className="relative flex w-full flex-col items-center gap-[12px]">
        <Card className="gap-[16px] p-[20px]">
          <p className="w-full text-[17px] leading-[22px] text-text">
            HRV held inside your range, except two dips — both the day after a long-haul flight.
          </p>
          <div className="flex w-full items-baseline gap-[8px] whitespace-nowrap">
            <p className="font-display text-[34px] leading-[41px] text-text">49 ms</p>
            <p className="text-[15px] leading-[20px] text-muted">30-day average</p>
          </div>
          <LineChart values={[50, 49, 51, 52, 50, 48, 49, 51, 53, 52, 50, 39, 46, 49, 51, 52, 50, 49, 51, 50, 52, 53, 51, 50, 40, 45, 48, 50, 49, 48]} band={[44, 55]} min={34} max={58} height={120} color="#ff375f" markLabel="48 ms" labels={["4 Nov", "Today"]} />
          <p className="w-full text-[13px] leading-[18px] text-dim">Shaded: your usual range, 44–55 ms</p>
        </Card>

        <div className="flex w-full items-end justify-between whitespace-nowrap px-[20px] pb-[10px] pt-[28px] text-muted">
          <Overline>Correlations</Overline>
          <p className="text-[13px] leading-[18px]">Patterns, not causes</p>
        </div>

        {correlations.map((c) => {
          const t = tagStyles[c.tone];
          return (
            <Link transitionTypes={["sheet-up"]} key={c.cause} href="/ask" className="flex w-[calc(100%-32px)] flex-col items-start gap-[12px] rounded-[26px] bg-surface-1 p-[20px] hover:border-line-strong">
              <div className="flex w-full items-center gap-[8px]">
                <p className="min-w-px flex-1 whitespace-pre-wrap text-[17px] leading-[22px] font-medium text-text">
                  {c.cause}
                  <span className="text-muted">{"  →  "}</span>
                  {c.effect}
                </p>
                <img src="/figma/icon-chev-20.svg" alt="" width={20} height={20} className="shrink-0" />
              </div>
              <div className="flex w-full items-center gap-[8px]">
                <p className="whitespace-nowrap text-[15px] leading-[20px] text-muted">
                  <span className={`font-medium ${t.text}`}>{c.confidence}</span>, {c.n}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      <TabBar active="insights" />
    </div>
  );
}
