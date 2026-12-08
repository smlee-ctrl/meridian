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
  { dow: "Mon", date: "30", icon: "/figma/icon-dumbbell.svg", title: "Full-body strength", sub: "40 min at 06:15", variant: "default", tag: "done", href: "/plan/strength" },
  { dow: "Tue", date: "1", icon: "/figma/icon-plane.svg", title: "Travel to Singapore", sub: "13h flight, planned rest", variant: "dashed" },
  { dow: "Wed", date: "2", icon: "/figma/icon-lotus.svg", title: "Hotel-room mobility", sub: "20 min, adapted from tempo run", variant: "default", tag: "adapted" },
  { dow: "Thu", date: "3", icon: "/figma/icon-run-18.svg", title: "Zone 2 run", sub: "35 min at 07:00", variant: "today", tag: "today", href: "/session" },
  { dow: "Fri", date: "4", icon: "/figma/icon-run-18.svg", title: "Intervals 6 × 3 min", sub: "45 min at 06:30", variant: "default" },
  { dow: "Sat", date: "5", icon: "/figma/icon-bike.svg", title: "Long Zone 2 ride", sub: "60 min at 08:00", variant: "default" },
  { dow: "Sun", date: "6", icon: "/figma/icon-bed-18.svg", title: "Rest", sub: "Recovery day", variant: "dashed" },
];

const tags: Record<TagKind, { icon: string; label: string; cls: string }> = {
  done: { icon: "/figma/icon-check.svg", label: "Done", cls: "text-[#7ce3c4]" },
  rest: { icon: "/figma/icon-bed-14.svg", label: "Rest", cls: "text-platinum" },
  adapted: { icon: "/figma/icon-swap.svg", label: "Adapted", cls: "text-platinum" },
  today: { icon: "/figma/icon-clock-indigo.svg", label: "Today", cls: "text-[#8c9bff]" },
  planned: { icon: "/figma/icon-clock.svg", label: "Planned", cls: "text-platinum" },
};

const variantCls: Record<Variant, string> = {
  default: "border-[0.5px] border-line bg-surface-1",
  dashed: "border-[0.5px] border-dashed border-line",
  today: "border-[0.5px] border-[rgba(216,216,222,0.45)] bg-surface-1",
};

function SessionCard({ d }: { d: Day }) {
  const [menu, setMenu] = useState(false);
  const body = (
    <div className="flex w-full items-center gap-[12px]">
      <div
        className="flex size-[48px] shrink-0 items-center justify-center rounded-[14px] bg-surface-2">
        <img src={d.icon} alt="" width={18} height={18} />
      </div>
      <div className="flex min-w-px flex-1 flex-col items-start gap-[2px] text-left">
        <p className="w-full text-[16px] leading-[22px] font-semibold text-text">{d.title}</p>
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
          <span className={`whitespace-nowrap text-[13px] leading-[18px] font-medium ${tags[d.tag].cls}`}>{tags[d.tag].label}</span>
        </div>
      )}
      {menu && (
        <div className="absolute right-[12px] top-[52px] z-10 flex min-w-[180px] flex-col overflow-clip rounded-[16px] border-[0.5px] border-line-strong bg-surface-1 py-[6px] shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
          {d.href && (
            <Link transitionTypes={d.href === "/plan/strength" ? ["sheet-up"] : ["nav-forward"]} href={d.href} className="px-[14px] py-[10px] text-[13px] leading-[18px] text-text hover:bg-white/5">
              Open session
            </Link>
          )}
          <Link transitionTypes={["sheet-up"]} href="/ask" className="px-[14px] py-[10px] text-[13px] leading-[18px] text-text hover:bg-white/5">
            Ask Meridian to adapt
          </Link>
          <Link transitionTypes={["nav-forward"]} href="/calendar" className="px-[14px] py-[10px] text-[13px] leading-[18px] text-text hover:bg-white/5">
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
      <div className="relative flex w-full flex-col items-center">
        <TopInset />
        <div className="flex w-full items-center justify-between px-[16px] pt-[10px]">
          <div className="flex flex-col items-start gap-[4px] whitespace-nowrap">
            <h1 className="font-display text-[34px] leading-[40px] text-text">This week</h1>
            <p className="text-[13px] leading-[18px] text-muted">30 Nov – 6 Dec</p>
          </div>
          <Link transitionTypes={["nav-forward"]} href="/you" aria-label="Profile" className="flex size-[44px] shrink-0 items-center justify-center rounded-[22px] bg-fill-icon hover:bg-white/10">
            <img src="/figma/icon-user.svg" alt="" width={20} height={20} />
          </Link>
        </div>
      </div>

      <div className="relative flex w-full flex-col items-center gap-[10px]">
        <div className="flex w-full items-end justify-between px-[20px] pt-[28px]">
          <p className="whitespace-nowrap text-[13px] leading-[18px] font-medium text-muted">Sessions</p>
        </div>
        {days.map((d) => (
          <div key={d.dow} className="flex w-full items-start gap-[14px] px-[16px]">
            <div className="flex w-[40px] shrink-0 flex-col items-center whitespace-nowrap pt-[14px]">
              <p className="text-[13px] leading-[18px] font-medium text-muted">{d.dow}</p>
              <p className="font-display text-[22px] leading-[28px] text-text">{d.date}</p>
            </div>
            <SessionCard d={d} />
          </div>
        ))}
      </div>

      <TabBar active="plan" />
    </div>
  );
}
