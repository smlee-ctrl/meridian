"use client";

import Link from "next/link";
import { useState } from "react";
import { TabBar } from "@/components/tab-bar";
import { TopInset } from "@/components/ui";

/* eslint-disable @next/next/no-img-element */

const week = [
  { d: "M", dot: "mint" },
  { d: "T", dot: "amber" },
  { d: "W", dot: "coral" },
  { d: "T", dot: "amber", today: true },
  { d: "F", dot: "empty" },
  { d: "S", dot: "empty" },
  { d: "S", dot: "empty" },
];

const contributors = [
  { label: "Sleep", value: "6h 12m", icon: "/figma/icon-down.svg", state: "SHORT", color: "#e8c37a" },
  { label: "HRV", value: "48 ms", icon: "/figma/icon-flat.svg", state: "STEADY", color: "#7ce3c4" },
  { label: "Resting HR", value: "54", icon: "/figma/icon-up.svg", state: "HIGH", color: "#e8c37a" },
];

const cardBorder = "border border-line";
const cardGradient = "bg-gradient-to-b from-[#18181d] to-[#141418]";

/** Figma 2:2 — Today. */
export default function Today() {
  const [day, setDay] = useState(3);
  const [workout, setWorkout] = useState<"pending" | "confirmed" | "dismissed">("pending");
  const [moved, setMoved] = useState(false);

  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center gap-[24px] pb-[109px]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[460px]"
        style={{
          background:
            "radial-gradient(110% 62% at 50% -6%, rgba(38,58,224,0.62) 0%, rgba(22,32,140,0.32) 38%, rgba(11,11,13,0) 74%)",
        }}
      />
      <div className="relative flex w-full flex-col items-center gap-[16px]">
        <div className="flex w-full flex-col items-center">
          <TopInset />
          {/* Header */}
          <div className="flex w-full items-start justify-between px-[16px] pt-[10px]">
            <div className="flex flex-col items-start gap-[2px] whitespace-nowrap">
              <p className="text-[12px] font-medium leading-[16px] tracking-[1.68px] text-muted">
                THU 3 DEC · SINGAPORE
              </p>
              <h1 className="font-serif text-[28px] leading-[34px] text-text">Good morning, Min</h1>
            </div>
            <Link transitionTypes={["nav-forward"]}
              href="/you"
              aria-label="Profile"
              className="flex size-[44px] shrink-0 items-center justify-center rounded-[22px] bg-fill-icon hover:bg-white/10"
            >
              <img src="/figma/icon-user.svg" alt="" width={20} height={20} />
            </Link>
          </div>

          {/* Week strip */}
          <div className="flex w-full items-start justify-between px-[22px] pb-[14px] pt-[10px]">
            {week.map((w, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setDay(i)}
                aria-pressed={day === i}
                className={`flex w-[36px] flex-col items-center gap-[8px] rounded-[18px] pb-[8px] pt-[6px] ${
                  day === i ? "bg-[rgba(255,255,255,0.08)]" : ""
                }`}
              >
                <span className={`text-[12px] font-medium leading-[16px] ${day === i ? "text-text" : "text-muted"}`}>
                  {w.d}
                </span>
                <img src={`/figma/dot-${w.dot}.svg`} alt="" width={7} height={7} />
              </button>
            ))}
          </div>

          {/* Readiness hero */}
          <div
            className={`flex w-[calc(100%-32px)] flex-col items-center gap-[7px] overflow-clip rounded-[24px] pt-[18px] ${cardBorder}`}
            style={{
              background:
                "radial-gradient(90% 70% at 50% 0%, rgba(110,128,255,0.16) 0%, rgba(55,64,128,0.08) 35%, rgba(0,0,0,0) 70%), linear-gradient(180deg, #17171c 0%, #121215 100%)",
            }}
          >
            <div className="flex w-full items-center justify-between pl-[20px] pr-[16px]">
              <p className="whitespace-nowrap text-[12px] font-medium leading-[16px] tracking-[1.68px] text-dim">
                READINESS · THU 3 DEC
              </p>
              <Link transitionTypes={["nav-forward"]} href="/today/readiness" aria-label="About readiness">
                <img src="/figma/icon-info.svg" alt="" width={20} height={20} />
              </Link>
            </div>

            <div className="flex h-[168px] w-full items-start justify-center pt-[4px]">
              <div className="flex items-center gap-[7px]">
                <Link transitionTypes={["nav-forward"]} href="/today/sleep" aria-label="Previous: Sleep">
                  <img src="/figma/icon-back-16.svg" alt="" width={16} height={16} />
                </Link>
                <div className="flex items-center">
                  {/* Sleep ring */}
                  <Link transitionTypes={["nav-forward"]} href="/today/sleep" className="relative size-[76px] shrink-0" aria-label="Sleep 85%">
                    <img src="/figma/ring-today-sleep.svg" alt="" width={81.92} height={81.92} className="absolute left-[-2.96px] top-[-2.96px] max-w-none" />
                    <span className="absolute left-[24px] top-[22px] flex h-[31px] items-center gap-px">
                      <span className="font-serif text-[22px] leading-[28px] text-text">85</span>
                      <span className="text-[11px] text-muted">%</span>
                    </span>
                  </Link>
                  {/* Readiness ring */}
                  <Link transitionTypes={["nav-forward"]} href="/today/readiness" className="relative flex h-[150px] w-[151px] shrink-0 items-start px-[41px] py-[43px]" aria-label="Readiness 72%">
                    <img src="/figma/ring-today-readiness.svg" alt="" width={153.835} height={154.96} className="absolute left-[-1.85px] top-[-2.98px] max-w-none" />
                    <span className="relative flex h-[68px] w-full items-start gap-px">
                      <span className="w-[52px] text-center font-serif text-[60px] leading-[64px] tracking-[-1.2px] text-text">72</span>
                      <span className="text-[20px] leading-[normal] text-muted">%</span>
                    </span>
                  </Link>
                  {/* HRV / resting HR ring */}
                  <Link transitionTypes={["nav-forward"]} href="/today/heart" className="relative h-[76px] w-[83px] shrink-0" aria-label="Resting heart rate 54 bpm">
                    <img src="/figma/ring-today-hrv.svg" alt="" width={85.6837} height={88.36} className="absolute left-0 top-[-9.68px] max-w-none" />
                    <span className="absolute left-[23px] top-[19px] flex h-[33px] items-center gap-px">
                      <span className="font-serif text-[22px] leading-[28px] text-text">54</span>
                      <span className="text-[9px] text-muted">BPM</span>
                    </span>
                  </Link>
                </div>
                <Link transitionTypes={["nav-forward"]} href="/today/heart" aria-label="Next: Heart rate">
                  <img src="/figma/icon-chev-16.svg" alt="" width={16} height={16} />
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-[6px] pt-[14px]">
              <div className="size-[6px] rounded-[3px] bg-[rgba(255,255,255,0.22)]" />
              <div className="h-[6px] w-[18px] rounded-[3px] bg-[#7ce3c4]" />
              <div className="size-[6px] rounded-[3px] bg-[rgba(255,255,255,0.22)]" />
            </div>

            <div className="flex w-full justify-center px-[28px] pb-[20px] pt-[14px]">
              <p className="max-w-[305px] text-center text-[13px] leading-[18px] text-muted">
                Sleep ran 1h 08m short, but HRV is holding steady. Keep today easy and you should be back near your baseline tomorrow.
              </p>
            </div>

            <div className="flex w-full items-start border-t border-line">
              {contributors.map((c, i) => (
                <div
                  key={c.label}
                  className={`flex min-w-px flex-1 flex-col items-center gap-[6px] px-[6px] pb-[16px] pt-[14px] ${i > 0 ? "border-l border-line" : ""}`}
                >
                  <p className="whitespace-nowrap text-[13px] leading-[18px] text-muted">{c.label}</p>
                  <p className="whitespace-nowrap text-[17px] font-semibold leading-[22px] text-text">{c.value}</p>
                  <div className="flex items-center gap-[3px]">
                    <img src={c.icon} alt="" width={14} height={14} />
                    <span className="whitespace-nowrap text-[11px] font-medium leading-[14px] tracking-[0.66px]" style={{ color: c.color }}>
                      {c.state}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section label */}
          <div className="flex w-full items-end justify-between whitespace-nowrap px-[20px] pb-[10px] pt-[28px]">
            <p className="text-[12px] font-medium leading-[16px] tracking-[1.68px] text-muted">TODAY&apos;S SESSION</p>
            <Link transitionTypes={["tab-forward"]} href="/plan" className="text-[13px] leading-[18px] text-platinum hover:text-text">
              Week ›
            </Link>
          </div>

          {/* Session card */}
          <Link transitionTypes={["nav-forward"]}
            href="/session"
            className={`flex w-[calc(100%-32px)] flex-col items-start gap-[16px] overflow-clip rounded-[24px] p-[20px] ${cardBorder} ${cardGradient} transition-colors hover:border-line-strong`}
          >
            <div className="flex w-full items-center gap-[12px]">
              <div className="flex size-[48px] shrink-0 items-center justify-center rounded-[16px] bg-[#1f1f24]">
                <img src="/figma/icon-run.svg" alt="" width={24} height={24} />
              </div>
              <div className="flex min-w-px flex-1 flex-col items-start gap-[3px] whitespace-nowrap">
                <p className="text-[17px] font-semibold leading-[22px] text-text">Zone 2 run</p>
                <p className="text-[13px] leading-[18px] text-muted">35 min · 07:00 · hotel gym</p>
              </div>
              <img src="/figma/icon-chev-20.svg" alt="" width={20} height={20} />
            </div>
            <div className="flex w-full items-start gap-[10px] rounded-[16px] bg-[rgba(232,195,122,0.07)] p-[12px]">
              <img src="/figma/icon-cal.svg" alt="" width={16} height={16} className="mt-px" />
              <p className="min-w-px flex-1 text-[13px] leading-[18px] text-[#e8c37a] opacity-90">
                09:00 board meeting. Finish by 07:45 to keep your morning clear.
              </p>
            </div>
          </Link>
        </div>

        {/* Actions */}
        <div className="flex w-full items-start gap-[10px] px-[16px]">
          <Link transitionTypes={["sheet-up"]}
            href="/ask"
            className="flex h-[56px] min-w-px flex-1 items-center justify-center rounded-[28px] bg-[rgba(255,255,255,0.09)] px-[22px] text-[16px] font-semibold leading-[20px] text-text hover:bg-white/15"
          >
            Adapt
          </Link>
          <Link transitionTypes={["nav-forward"]}
            href="/session"
            className="flex h-[56px] min-w-px flex-1 items-center justify-center gap-[8px] rounded-[28px] bg-text px-[22px] text-[16px] font-semibold leading-[20px] text-on-light hover:opacity-90"
          >
            <img src="/figma/icon-play.svg" alt="" width={18} height={18} />
            Start
          </Link>
        </div>

        {/* Workout detected */}
        {workout !== "dismissed" && (
          <div className={`flex w-[calc(100%-32px)] flex-col items-start gap-[16px] overflow-clip rounded-[24px] border border-[rgba(124,227,196,0.25)] p-[20px] ${cardGradient}`}>
            <div className="flex w-full items-center justify-between">
              <p className="whitespace-nowrap text-[12px] font-medium leading-[16px] tracking-[1.68px] text-[#7ce3c4]">
                {workout === "confirmed" ? "WORKOUT ADDED" : "WORKOUT DETECTED"}
              </p>
              <p className="whitespace-nowrap text-[13px] leading-[18px] text-muted">Yesterday · 18:12</p>
            </div>
            <div className="flex w-full flex-col items-start gap-[8px]">
              <p className="w-full text-[17px] leading-[22px] text-text">Looks like a 46 min ride</p>
              <p className="w-full text-[13px] leading-[18px] text-muted">
                {workout === "confirmed"
                  ? "Added to your training load and your Training log 2026 sheet."
                  : "It wasn’t in your plan. Confirm to add it to your training load and your Training log 2026 sheet."}
              </p>
            </div>
            <div className="flex w-full items-start justify-between">
              {[
                ["46 min", "Duration"],
                ["128 bpm", "Avg heart rate"],
                ["Zone 2", "Effort"],
              ].map(([v, l]) => (
                <div key={l} className="flex flex-col items-start gap-[2px]">
                  <p className="text-[17px] leading-[22px] text-text">{v}</p>
                  <p className="text-[13px] leading-[18px] text-muted">{l}</p>
                </div>
              ))}
            </div>
            {workout === "pending" && (
              <div className="flex items-center gap-[8px]">
                <button type="button" onClick={() => setWorkout("confirmed")} className="flex h-[44px] items-center justify-center rounded-[22px] bg-text px-[16px] text-[14px] font-semibold leading-[18px] text-on-light hover:opacity-90">
                  Confirm
                </button>
                <Link transitionTypes={["nav-forward"]} href="/session" className="flex h-[44px] items-center justify-center rounded-[22px] bg-[rgba(255,255,255,0.09)] px-[16px] text-[14px] font-semibold leading-[18px] text-text hover:bg-white/15">
                  Edit
                </Link>
                <button type="button" onClick={() => setWorkout("dismissed")} className="flex h-[44px] items-center justify-center rounded-[22px] px-[16px] text-[14px] font-semibold leading-[18px] text-platinum hover:text-text">
                  Not a workout
                </button>
              </div>
            )}
          </div>
        )}

        {/* Insight card */}
        <div
          className={`flex w-[calc(100%-32px)] flex-col items-start gap-[16px] overflow-clip rounded-[24px] px-[20px] pb-[28px] pt-[20px] ${cardBorder}`}
          style={{
            background:
              "radial-gradient(120% 90% at 0% 0%, rgba(90,110,255,0.13) 0%, rgba(0,0,0,0) 60%), linear-gradient(180deg, #18181d 0%, #131317 100%)",
          }}
        >
          <div className="flex w-full flex-col items-start gap-[10px]">
            <p className="whitespace-nowrap text-[12px] font-medium leading-[16px] tracking-[1.68px] text-[#8c9bff]">
              MERIDIAN NOTICED
            </p>
            <div className="flex w-full flex-col items-start gap-[8px]">
              <p className="w-full text-[17px] leading-[22px] text-text">
                Friday&apos;s 06:30 intervals clash with breakfast at 07:00, and your body clock will still be about 7 hours behind.
              </p>
              <p className="w-full text-[13px] leading-[18px] text-muted">
                After eastbound flights your HRV takes about 2 days to settle (14 flights).
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMoved(true)}
            disabled={moved}
            className="flex h-[44px] w-full items-center justify-center rounded-[22px] bg-text px-[16px] text-[14px] font-semibold leading-[18px] text-on-light hover:opacity-90 disabled:bg-[rgba(255,255,255,0.09)] disabled:text-[#7ce3c4]"
          >
            {moved ? "Moved to Saturday ✓" : "Move Friday's intervals to Saturday"}
          </button>
        </div>
      </div>

      {/* Sync status */}
      <Link transitionTypes={["nav-forward"]} href="/devices" className="relative flex h-[28px] items-center gap-[6px] hover:opacity-80">
        <img src="/figma/icon-oura.svg" alt="" width={24} height={24} />
        <span className="whitespace-pre text-[12px] leading-[16px] text-dim">{"Oura · 06:21  ·"}</span>
        <img src="/figma/icon-watch.svg" alt="" width={14} height={14} />
        <span className="whitespace-nowrap text-[12px] leading-[16px] text-dim">Watch · live</span>
      </Link>

      <TabBar active="today" />
    </div>
  );
}
