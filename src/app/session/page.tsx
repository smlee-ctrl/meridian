"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Card, Overline } from "@/components/card";
import { TabBar } from "@/components/tab-bar";
import { NavHeader, TopInset } from "@/components/ui";

/* eslint-disable @next/next/no-img-element */

const blocks = [
  { zone: "Z1", name: "Warm-up", detail: "Zone 1 · under 120 bpm", time: "5:00", mins: 5, color: "#5e6f98" },
  { zone: "Z2", name: "Steady run", detail: "Zone 2 · 130–142 bpm", time: "25:00", mins: 25, color: "#7ce3c4", focus: true },
  { zone: "Z1", name: "Cool-down", detail: "Zone 1 · easy jog to walk", time: "5:00", mins: 5, color: "#5e6f98" },
];

const zones = [
  { z: "Z1", range: "<120" },
  { z: "Z2", range: "130–142", focus: true },
  { z: "Z3", range: "143–155" },
  { z: "Z4", range: "156–167" },
  { z: "Z5", range: "168+" },
];

function fmt(s: number) {
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, "0")}`;
}

/** Figma 2:399 — Session. */
export default function Session() {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center gap-[24px] pb-[120px]">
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
        <div className="flex w-full flex-col items-start gap-[17px]">
          <NavHeader title="Session" />
          <div className="flex w-full flex-col items-start gap-[12px] px-[16px]">
            <div className="flex w-full flex-col items-start gap-[8px]">
              <p className="whitespace-nowrap text-[12px] font-medium leading-[16px] tracking-[1.68px] text-muted">
                THURSDAY · 07:00 · HOTEL GYM
              </p>
              <h1 className="w-full font-serif text-[34px] leading-[40px] tracking-[-0.17px] text-text">Zone 2 run</h1>
            </div>
            <div className="flex items-start gap-[8px]">
              {[
                ["/figma/icon-clock.svg", "35 min"],
                ["/figma/icon-heart.svg", "Easy aerobic"],
              ].map(([icon, label]) => (
                <span key={label} className="flex h-[24px] items-center gap-[5px] rounded-[12px] bg-[rgba(255,255,255,0.08)] pl-[7px] pr-[10px]">
                  <img src={icon} alt="" width={14} height={14} />
                  <span className="whitespace-nowrap text-[12px] font-medium leading-[16px] text-platinum">{label}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex w-full flex-col items-center gap-[16px]">
        <Card className="gap-[8px] p-[20px]">
          <Overline>PURPOSE</Overline>
          <p className="w-full text-[16px] leading-[24px] text-text">
            Builds your aerobic base toward VO₂ max 47, without adding stress before a 09:00 board meeting.
          </p>
        </Card>

        <div
          className="flex w-[calc(100%-32px)] flex-col items-start gap-[8px] overflow-clip rounded-[24px] border border-line px-[20px] pb-[36px] pt-[20px]"
          style={{
            background:
              "radial-gradient(120% 90% at 0% 0%, rgba(90,110,255,0.13) 0%, rgba(0,0,0,0) 60%), linear-gradient(180deg, #18181d 0%, #131317 100%)",
          }}
        >
          <Overline className="text-[#8c9bff]">READINESS 72</Overline>
          <p className="w-full text-[16px] leading-[24px] text-text">
            Recovery is still settling after your flight. A lighter version keeps the benefit.
          </p>
        </div>

        <Card className="gap-[16px] p-[20px]">
          <div className="flex w-full items-start justify-between whitespace-nowrap text-muted">
            <Overline>BLOCKS</Overline>
            <p className="text-[13px] leading-[18px]">{running || elapsed > 0 ? `${fmt(elapsed)} / 35:00` : "35:00"}</p>
          </div>
          <div className="flex w-full flex-col items-start gap-[8px]">
            <div className="flex w-full items-start gap-[2px] overflow-clip rounded-[5px]">
              {blocks.map((b, i) => (
                <div key={i} className="h-[10px]" style={{ flexGrow: b.mins, background: b.color }} />
              ))}
            </div>
            <div className="flex w-full flex-col items-start">
              {blocks.map((b, i) => (
                <div key={i} className={`flex w-full items-center gap-[14px] py-[14px] ${i > 0 ? "border-t border-line" : ""}`}>
                  <span
                    className={`flex h-[24px] items-center rounded-[12px] px-[9px] text-[12px] font-medium leading-[16px] ${
                      b.focus ? "bg-[rgba(124,227,196,0.11)] text-[#7ce3c4]" : "bg-[rgba(255,255,255,0.08)] text-platinum"
                    }`}
                  >
                    {b.zone}
                  </span>
                  <div className="flex min-w-px flex-1 flex-col items-start gap-[2px] whitespace-nowrap">
                    <p className="text-[15px] font-semibold leading-[20px] text-text">{b.name}</p>
                    <p className="text-[13px] leading-[18px] text-muted">{b.detail}</p>
                  </div>
                  <p className="whitespace-nowrap text-[15px] font-medium leading-[20px] text-text">{b.time}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="gap-[16px] p-[20px]">
          <div className="flex w-full flex-col items-start gap-[14px] whitespace-nowrap">
            <Overline>YOUR HEART-RATE ZONES</Overline>
            <div className="flex w-full items-start gap-[6px]">
              {zones.map((z) => (
                <div
                  key={z.z}
                  className={`flex min-w-px flex-1 flex-col items-center gap-[2px] rounded-[12px] py-[10px] ${
                    z.focus ? "border border-[rgba(124,227,196,0.35)] bg-[rgba(124,227,196,0.11)] text-[#7ce3c4]" : "bg-[#1f1f24]"
                  }`}
                >
                  <p className={`text-[14px] font-semibold leading-[18px] ${z.focus ? "" : "text-text"}`}>{z.z}</p>
                  <p className={`text-[11px] leading-[16px] ${z.focus ? "" : "text-muted"}`}>{z.range}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="w-full text-[13px] leading-[18px] text-muted">
            Based on your max HR of 182 from Apple Watch. Your watch will buzz if you drift out of Zone 2.
          </p>
        </Card>

        <div className="flex w-full flex-col items-start gap-[8px] px-[16px]">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            disabled={done}
            className="flex h-[56px] w-full items-center justify-center gap-[8px] rounded-[28px] bg-text px-[22px] text-[16px] font-semibold leading-[20px] text-on-light hover:opacity-90 disabled:opacity-50"
          >
            {!running && <img src="/figma/icon-play.svg" alt="" width={18} height={18} />}
            {running ? `Pause · ${fmt(elapsed)}` : elapsed > 0 ? "Resume" : "Start"}
          </button>
          <div className="flex w-full items-start gap-[10px]">
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setDone(true);
              }}
              className="flex h-[56px] min-w-px flex-1 items-center justify-center rounded-[28px] bg-[rgba(255,255,255,0.09)] px-[22px] text-[16px] font-semibold leading-[20px] text-text hover:bg-white/15"
            >
              {done ? "Logged ✓" : "Log as done"}
            </button>
            <Link transitionTypes={["sheet-up"]}
              href="/ask"
              className="flex h-[56px] min-w-px flex-1 items-center justify-center rounded-[28px] bg-[rgba(255,255,255,0.09)] px-[22px] text-[16px] font-semibold leading-[20px] text-text hover:bg-white/15"
            >
              Adapt
            </Link>
          </div>
        </div>
      </div>

      <TabBar active="plan" />
    </div>
  );
}
