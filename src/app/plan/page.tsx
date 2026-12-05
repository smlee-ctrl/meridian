"use client";

import Link from "next/link";
import { useState } from "react";
import { TabBar } from "@/components/tab-bar";
import { TopInset } from "@/components/ui";

/* eslint-disable @next/next/no-img-element */

type Variant = "default" | "dashed" | "today";
type TagKind = "done" | "rest" | "adapted" | "today" | "planned";

type Day = {
  dow: string;
  date: string;
  icon: string;
  title: string;
  sub: string;
  variant: Variant;
  tag?: TagKind;
  href?: string;
};

const days: Day[] = [
  { dow: "Mon", date: "30", icon: "/figma/icon-dumbbell.svg", title: "Strength · full body", sub: "40 min · 06:15", variant: "default", tag: "done", href: "/plan/strength" },
  { dow: "Tue", date: "1", icon: "/figma/icon-plane.svg", title: "Travel · BOS → SIN", sub: "13h flight · planned rest", variant: "dashed", tag: "rest" },
  { dow: "Wed", date: "2", icon: "/figma/icon-lotus.svg", title: "Hotel-room mobility", sub: "20 min · adapted from Tempo run", variant: "default", tag: "adapted" },
  { dow: "Thu", date: "3", icon: "/figma/icon-run-18.svg", title: "Zone 2 run", sub: "35 min · 07:00", variant: "today", tag: "today", href: "/session" },
  { dow: "Fri", date: "4", icon: "/figma/icon-run-18.svg", title: "Intervals 6 × 3 min", sub: "45 min · 06:30", variant: "default" },
  { dow: "Sat", date: "5", icon: "/figma/icon-bike.svg", title: "Long Zone 2 ride", sub: "60 min · 08:00", variant: "default", tag: "planned" },
  { dow: "Sun", date: "6", icon: "/figma/icon-bed-18.svg", title: "Rest", sub: "Recovery day", variant: "dashed", tag: "rest" },
];

const tags: Record<TagKind, { icon: string; label: string; cls: string }> = {
  done: { icon: "/figma/icon-check.svg", label: "Done", cls: "bg-[rgba(124,227,196,0.11)] text-[#7ce3c4]" },
  rest: { icon: "/figma/icon-bed-14.svg", label: "Rest", cls: "bg-[rgba(255,255,255,0.08)] text-platinum" },
  adapted: { icon: "/figma/icon-swap.svg", label: "Adapted", cls: "bg-[rgba(255,255,255,0.08)] text-platinum" },
  today: { icon: "/figma/icon-clock-indigo.svg", label: "Today", cls: "bg-[rgba(140,155,255,0.12)] text-[#8c9bff]" },
  planned: { icon: "/figma/icon-clock.svg", label: "Planned", cls: "bg-[rgba(255,255,255,0.08)] text-platinum" },
};

const variantCls: Record<Variant, string> = {
  default: "border border-line bg-surface-1",
  dashed: "border border-dashed border-line",
  today: "border border-[rgba(216,216,222,0.45)] bg-gradient-to-b from-[#1b1b21] to-[#16161a]",
};

function SessionCard({ d }: { d: Day }) {
  const [menu, setMenu] = useState(false);
  const body = (
    <div className="flex w-full items-center gap-[12px]">
      <div
        className="flex size-[48px] shrink-0 items-center justify-center rounded-[14px]"
        style={{ background: "linear-gradient(135deg, #3a3a42 14.29%, #222228 85.71%)" }}
      >
        <img src={d.icon} alt="" width={18} height={18} />
      </div>
      <div className="flex min-w-px flex-1 flex-col items-start gap-[2px] text-left">
        <p className="w-full text-[15px] font-semibold leading-[20px] text-text">{d.title}</p>
        <p className="w-full text-[13px] leading-[18px] text-muted">{d.sub}</p>
      </div>
    </div>
  );

  return (
    <div className={`relative flex min-w-px flex-1 flex-col items-start gap-[10px] rounded-[20px] px-[16px] py-[14px] ${variantCls[d.variant]}`}>
      <div className="flex w-full items-center gap-[12px]">
        {d.href ? (
          <Link transitionTypes={d.href === "/plan/strength" ? ["sheet-up"] : ["nav-forward"]} href={d.href} className="min-w-px flex-1 hover:opacity-90">
            {body}
          </Link>
        ) : (
          <div className="min-w-px flex-1">{body}</div>
        )}
        <button type="button" aria-label={`More for ${d.title}`} aria-expanded={menu} onClick={() => setMenu((m) => !m)} className="shrink-0 rounded-full hover:bg-white/10">
          <img src="/figma/icon-more.svg" alt="" width={24} height={24} />
        </button>
      </div>
      {d.tag && (
        <div className="flex w-full flex-wrap items-start gap-y-[8px]">
          <span className={`flex h-[24px] items-center gap-[5px] rounded-[12px] pl-[7px] pr-[10px] ${tags[d.tag].cls}`}>
            <img src={tags[d.tag].icon} alt="" width={14} height={14} />
            <span className="whitespace-nowrap text-[12px] font-medium leading-[16px]">{tags[d.tag].label}</span>
          </span>
        </div>
      )}
      {menu && (
        <div className="absolute right-[12px] top-[52px] z-10 flex min-w-[180px] flex-col overflow-clip rounded-[16px] border border-line-strong bg-surface-1 py-[6px] shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
          {d.href && (
            <Link transitionTypes={d.href === "/plan/strength" ? ["sheet-up"] : ["nav-forward"]} href={d.href} className="px-[14px] py-[10px] text-[14px] leading-[18px] text-text hover:bg-white/5">
              Open session
            </Link>
          )}
          <Link transitionTypes={["sheet-up"]} href="/ask" className="px-[14px] py-[10px] text-[14px] leading-[18px] text-text hover:bg-white/5">
            Ask Meridian to adapt
          </Link>
          <Link transitionTypes={["nav-forward"]} href="/calendar" className="px-[14px] py-[10px] text-[14px] leading-[18px] text-text hover:bg-white/5">
            Add to calendar
          </Link>
        </div>
      )}
    </div>
  );
}

/** Figma 2:594 — Weekly workout plan. */
export default function WeeklyPlan() {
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
            <p className="text-[12px] font-medium leading-[16px] tracking-[1.68px] text-muted">WEEK 49 · 30 NOV – 6 DEC</p>
            <h1 className="font-serif text-[34px] leading-[40px] tracking-[-0.17px] text-text">This week</h1>
          </div>
          <Link transitionTypes={["nav-forward"]} href="/you" aria-label="Profile" className="flex size-[44px] shrink-0 items-center justify-center rounded-[22px] bg-fill-icon hover:bg-white/10">
            <img src="/figma/icon-user.svg" alt="" width={20} height={20} />
          </Link>
        </div>
      </div>

      <div className="relative flex w-full flex-col items-center gap-[10px]">
        <div className="flex w-full items-end justify-between px-[20px] pt-[28px]">
          <p className="whitespace-nowrap text-[12px] font-medium leading-[16px] tracking-[1.68px] text-muted">SESSIONS</p>
        </div>
        {days.map((d) => (
          <div key={d.dow} className="flex w-full items-start gap-[14px] px-[16px]">
            <div className="flex w-[40px] shrink-0 flex-col items-center whitespace-nowrap pt-[14px]">
              <p className="text-[12px] font-medium leading-[16px] text-muted">{d.dow}</p>
              <p className="font-serif text-[24px] leading-[28px] text-text">{d.date}</p>
            </div>
            <SessionCard d={d} />
          </div>
        ))}
      </div>

      <TabBar active="plan" />
    </div>
  );
}
