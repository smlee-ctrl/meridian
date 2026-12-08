"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Card, Overline } from "@/components/card";
import { TabBar } from "@/components/tab-bar";
import { NavHeader } from "@/components/ui";
import { SymbolIcon } from "@/components/symbol";

 

const blocks = [
  { zone: "Z1", name: "Warm-up", detail: "Under 120 bpm", time: "5:00", mins: 5, color: "#636366" },
  { zone: "Z2", name: "Steady run", detail: "130–142 bpm", time: "25:00", mins: 25, color: "#30d158", focus: true },
  { zone: "Z1", name: "Cool-down", detail: "Easy jog to walk", time: "5:00", mins: 5, color: "#636366" },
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
      <div className="relative flex w-full flex-col items-center">
        <div className="flex w-full flex-col items-start gap-[17px]">
          <NavHeader title="Session" />
          <div className="flex w-full flex-col items-start gap-[12px] px-[16px]">
            <div className="flex w-full flex-col items-start gap-[8px]">
              <h1 className="w-full font-display text-[34px] leading-[41px] text-text">Zone 2 run</h1>
              <p className="whitespace-nowrap text-[15px] leading-[20px] text-muted">Thursday 07:00 at the hotel gym, 35 min easy aerobic</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex w-full flex-col items-center gap-[16px]">
        <Card className="gap-[8px] p-[20px]">
          <Overline>Purpose</Overline>
          <p className="w-full text-[17px] leading-[22px] text-text">
            Builds your aerobic base toward VO₂ max 47, without adding stress before a 09:00 board meeting.
          </p>
        </Card>

        <div
          className="flex w-[calc(100%-32px)] flex-col items-start gap-[8px] overflow-clip rounded-[26px] bg-surface-1 px-[20px] pb-[36px] pt-[20px]"
          style={{
            background:
              "#0a1a33",
          }}
        >
          <Overline className="text-[#0a84ff]">Readiness 72</Overline>
          <p className="w-full text-[17px] leading-[22px] text-text">
            Recovery is still settling after your flight. A lighter version keeps the benefit.
          </p>
        </div>

        <Card className="gap-[16px] p-[20px]">
          <div className="flex w-full items-start justify-between whitespace-nowrap text-muted">
            <Overline>Blocks</Overline>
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
                <div key={i} className={`flex w-full items-center gap-[14px] py-[14px] ${i > 0 ? "border-t-[0.5px] border-line" : ""}`}>
                  <span
                    className={`flex h-[24px] items-center rounded-[12px] px-[9px] text-[13px] leading-[18px] font-medium ${
                      b.focus ? "bg-[rgba(48,209,88,0.11)] text-[#30d158]" : "bg-[rgba(255,255,255,0.08)] text-platinum"
                    }`}
                  >
                    {b.zone}
                  </span>
                  <div className="flex min-w-px flex-1 flex-col items-start gap-[2px] whitespace-nowrap">
                    <p className="text-[17px] leading-[22px] font-semibold text-text">{b.name}</p>
                    <p className="text-[15px] leading-[20px] text-muted">{b.detail}</p>
                  </div>
                  <p className="whitespace-nowrap text-[17px] leading-[22px] font-medium text-text">{b.time}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="gap-[16px] p-[20px]">
          <div className="flex w-full flex-col items-start gap-[14px] whitespace-nowrap">
            <Overline>Your heart-rate zones</Overline>
            <div className="flex w-full items-start gap-[6px]">
              {zones.map((z) => (
                <div
                  key={z.z}
                  className={`flex min-w-px flex-1 flex-col items-center gap-[2px] rounded-[12px] py-[10px] ${
                    z.focus ? "border-[0.5px] border-[rgba(48,209,88,0.35)] bg-[rgba(48,209,88,0.11)] text-[#30d158]" : "bg-[#2c2c2e]"
                  }`}
                >
                  <p className={`text-[13px] leading-[18px] font-semibold ${z.focus ? "" : "text-text"}`}>{z.z}</p>
                  <p className={`text-[13px] leading-[18px] ${z.focus ? "" : "text-muted"}`}>{z.range}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="w-full text-[15px] leading-[20px] text-muted">
            Based on your max HR of 182 from Apple Watch. Your watch will buzz if you drift out of Zone 2.
          </p>
        </Card>

        <div className="flex w-full flex-col items-start gap-[8px] px-[16px]">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            disabled={done}
            className="flex h-[50px] w-full items-center justify-center gap-[8px] rounded-full bg-blue px-[22px] text-[17px] leading-[22px] font-semibold text-white hover:opacity-90 disabled:opacity-50"
          >
            {!running && <SymbolIcon src="/figma/icon-play.svg" size={18} />}
            {running ? `Pause ${fmt(elapsed)}` : elapsed > 0 ? "Resume" : "Start"}
          </button>
          <div className="flex w-full items-start gap-[10px]">
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setDone(true);
              }}
              className="flex h-[50px] min-w-px flex-1 items-center justify-center rounded-full bg-fill-icon px-[22px] text-[17px] leading-[22px] font-semibold text-blue hover:opacity-90"
            >
              {done ? "Logged ✓" : "Log as done"}
            </button>
            <Link transitionTypes={["sheet-up"]}
              href="/ask"
              className="flex h-[50px] min-w-px flex-1 items-center justify-center rounded-full bg-fill-icon px-[22px] text-[17px] leading-[22px] font-semibold text-blue hover:opacity-90"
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
