import Link from "next/link";
import { AxisLabels, Card, ChartImage, Overline } from "@/components/card";
import { TabBar } from "@/components/tab-bar";
import { TopInset } from "@/components/ui";

/* eslint-disable @next/next/no-img-element */

const chips = [
  { label: "HRV", href: null },
  { label: "Sleep", href: "/today/sleep" },
  { label: "Resting HR", href: "/today/heart" },
  { label: "Readiness", href: "/today/readiness" },
];

type Confidence = "mint" | "amber" | "coral";
const tagStyles: Record<Confidence, { bg: string; text: string; icon: string }> = {
  mint: { bg: "bg-[rgba(124,227,196,0.11)]", text: "text-[#7ce3c4]", icon: "/figma/icon-check.svg" },
  amber: { bg: "bg-[rgba(232,195,122,0.11)]", text: "text-[#e8c37a]", icon: "/figma/icon-check-amber.svg" },
  coral: { bg: "bg-[rgba(242,145,127,0.12)]", text: "text-[#f2917f]", icon: "/figma/icon-info-coral.svg" },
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
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[340px]"
        style={{
          background:
            "radial-gradient(100% 60% at 50% -10%, rgba(38,58,224,0.34) 0%, rgba(25,35,119,0.17) 50%, rgba(11,11,13,0) 100%)",
        }}
      />
      <div className="relative flex w-full flex-col items-center">
        <TopInset />
        <div className="flex w-full items-center justify-between px-[16px] pt-[10px]">
          <div className="flex flex-col items-start gap-[4px] whitespace-nowrap">
            <p className="text-[12px] font-medium leading-[16px] tracking-[1.68px] text-muted">ANALYTICS</p>
            <h1 className="font-serif text-[34px] leading-[40px] tracking-[-0.17px] text-text">Insights</h1>
          </div>
          <Link transitionTypes={["nav-forward"]} href="/you" aria-label="Profile" className="flex size-[44px] shrink-0 items-center justify-center rounded-[22px] bg-fill-icon hover:bg-white/10">
            <img src="/figma/icon-user.svg" alt="" width={20} height={20} />
          </Link>
        </div>
      </div>

      <nav aria-label="Metric" className="no-scrollbar relative flex w-full items-start gap-[8px] overflow-x-auto px-[16px] pt-[14px]">
        {chips.map((c) =>
          c.href ? (
            <Link transitionTypes={["nav-forward"]} key={c.label} href={c.href} className="flex h-[36px] shrink-0 items-center rounded-[16px] border border-line-strong px-[14px] text-[13px] leading-[18px] text-muted hover:bg-white/5">
              {c.label}
            </Link>
          ) : (
            <span key={c.label} aria-current="page" className="flex h-[36px] shrink-0 items-center rounded-[16px] border border-platinum bg-platinum px-[14px] text-[13px] leading-[18px] text-on-light">
              {c.label}
            </span>
          ),
        )}
      </nav>

      <div className="relative flex w-full flex-col items-center gap-[12px]">
        <Card className="gap-[16px] p-[20px]">
          <p className="w-full text-[16px] leading-[24px] text-text">
            HRV held inside your range, except two dips — both the day after a long-haul flight.
          </p>
          <div className="flex w-full items-baseline gap-[8px] whitespace-nowrap">
            <p className="font-serif text-[40px] leading-[44px] text-text">49 ms</p>
            <p className="text-[13px] leading-[18px] text-muted">30-day average</p>
          </div>
          <div className="flex w-full flex-col items-start gap-[10px]">
            <div className="flex w-full flex-col items-start gap-[4px]">
              <div className="relative w-full">
                <ChartImage src="/figma/chart-hrv-range.svg" width={321} height={150.255} />
                <div
                  className="absolute top-[-14px] flex items-center gap-[6px] whitespace-nowrap rounded-[12px] border border-line-strong bg-[#2a2a31] px-[10px] py-[6px]"
                  style={{ left: `${(124.66 / 321) * 100}%` }}
                >
                  <p className="text-[14px] font-semibold leading-[18px] text-text">51 ms</p>
                  <p className="text-[12px] leading-[16px] text-muted">in range · Tue 24 Nov</p>
                </div>
              </div>
              <AxisLabels labels={["4 Nov", "Today"]} />
            </div>
            <div className="flex w-full items-center gap-[6px]">
              <img src="/figma/icon-info-14.svg" alt="" width={14} height={14} className="shrink-0" />
              <p className="min-w-px flex-1 text-[12px] leading-[16px] text-dim">
                Hold and drag to scrub · shaded band is your personal range (44–55 ms)
              </p>
            </div>
          </div>
        </Card>

        <div className="flex w-full items-end justify-between whitespace-nowrap px-[20px] pb-[10px] pt-[28px] text-muted">
          <Overline>CORRELATIONS</Overline>
          <p className="text-[13px] leading-[18px]">Patterns, not causes</p>
        </div>

        {correlations.map((c) => {
          const t = tagStyles[c.tone];
          return (
            <Link transitionTypes={["sheet-up"]} key={c.cause} href="/ask" className="flex w-[calc(100%-32px)] flex-col items-start gap-[12px] rounded-[24px] border border-line bg-gradient-to-b from-[#18181d] to-[#141418] p-[20px] hover:border-line-strong">
              <div className="flex w-full items-center gap-[8px]">
                <p className="min-w-px flex-1 whitespace-pre-wrap text-[15px] font-medium leading-[21px] text-text">
                  {c.cause}
                  <span className="text-muted">{"  →  "}</span>
                  {c.effect}
                </p>
                <img src="/figma/icon-chev-20.svg" alt="" width={20} height={20} className="shrink-0" />
              </div>
              <div className="flex w-full items-center gap-[8px]">
                <span className={`flex h-[24px] shrink-0 items-center gap-[5px] rounded-[12px] pl-[7px] pr-[10px] ${t.bg}`}>
                  <img src={t.icon} alt="" width={14} height={14} />
                  <span className={`whitespace-nowrap text-[12px] font-medium leading-[16px] ${t.text}`}>{c.confidence}</span>
                </span>
                <p className="whitespace-nowrap text-[13px] leading-[18px] text-muted">{c.n}</p>
              </div>
            </Link>
          );
        })}
      </div>

      <TabBar active="insights" />
    </div>
  );
}
