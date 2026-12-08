"use client";

import Link from "next/link";
import { useState } from "react";
import { IconButton, SheetHeader } from "@/components/ui";
import { SymbolIcon } from "@/components/symbol";

/* eslint-disable @next/next/no-img-element */

type Exercise = { name: string; sub: string };


function ExerciseHead({ ex }: { ex: Exercise }) {
  return (
    <div className="flex w-full items-center gap-[12px]">
      <div className="flex size-[48px] shrink-0 items-center justify-center rounded-[14px] bg-surface-2">
        <img src="/figma/icon-image-placeholder.svg" alt="" width={18} height={18} />
      </div>
      <div className="flex min-w-px flex-1 flex-col items-start gap-[2px]">
        <p className="w-full text-[17px] leading-[22px] font-semibold text-text">{ex.name}</p>
        <p className="w-full text-[15px] leading-[20px] text-muted">{ex.sub}</p>
      </div>
      <button type="button" aria-label={`More for ${ex.name}`} className="shrink-0 rounded-full hover:bg-white/10">
        <img src="/figma/icon-more.svg" alt="" width={24} height={24} />
      </button>
    </div>
  );
}

const cols = { set: "w-[44px]", rest: "w-[92px]", reps: "w-[56px]" };

/** Figma 4:2 — Workout · Strength · full body. */
export default function StrengthWorkout() {
  const [accepted, setAccepted] = useState(false);
  const [extra, setExtra] = useState<Exercise[]>([]);
  const [suggesting, setSuggesting] = useState(true);

  const sets = [
    { n: 1, rest: "2m 05s", reps: 8, lb: 120, done: true },
    { n: 2, rest: "2m 05s", reps: 8, lb: 120, done: true },
    { n: 3, rest: "2m 00s", reps: 8, lb: accepted ? 125 : 120, done: accepted },
  ];

  const others: Exercise[] = [
    { name: "Sled push", sub: "3 × 20 m, 180 lb" },
    { name: "Barbell lunge", sub: "3 × 10 each leg, 65 lb" },
    { name: "Resistance band squat", sub: "3 × 15, medium band" },
    ...extra,
  ];

  return (
    <div className="relative flex min-h-dvh w-full flex-col items-start bg-[#000000]">
      <SheetHeader
        title="Full-body strength"
        subtitle="Mon 30 Nov, 06:15"
        closeHref="/plan"
        action={<IconButton icon="/figma/icon-more.svg" label="More" />}
      />

      {/* Body */}
      <div className="flex w-full flex-col items-start gap-[12px] px-[16px] pb-[220px] pt-[8px]">
        <div className="flex w-full flex-col items-start gap-[14px] rounded-[26px] bg-[#1c1c1e] px-[16px] pb-[16px] pt-[14px]">
          <ExerciseHead ex={{ name: "Barbell bench press", sub: "3 sets of 8" }} />
          <div className="flex w-full flex-col items-start">
            <div className="flex h-[24px] w-full items-center whitespace-nowrap text-[13px] leading-[18px] font-medium text-dim">
              <span className={cols.set}>Set</span>
              <span className={cols.rest}>Rest</span>
              <span className={cols.reps}>Reps</span>
              <span className="min-w-px flex-1 text-right">lb</span>
            </div>
            {sets.map((s) => (
              <div key={s.n} className="flex w-full flex-col">
                <div className="h-[0.5px] w-full bg-[rgba(255,255,255,0.06)]" />
                <div className="flex h-[40px] w-full items-center">
                  <span className={`${cols.set} text-[17px] leading-[22px] font-semibold ${s.done ? "text-text" : "text-muted"}`}>{s.n}</span>
                  <span className={`${cols.rest} text-[15px] leading-[20px] text-muted`}>{s.rest}</span>
                  <span className={`${cols.reps} text-[17px] leading-[22px] font-semibold ${s.done ? "text-text" : "text-muted"}`}>{s.reps}</span>
                  <div className="flex min-w-px flex-1 items-center justify-end">
                    {s.n === 3 && !accepted ? (
                      <button
                        type="button"
                        onClick={() => setAccepted(true)}
                        className="flex items-center gap-[6px] rounded-[16px] bg-blue py-[7px] pl-[10px] pr-[12px] hover:brightness-110"
                        aria-label="Accept suggestion: increase to 125 lb"
                      >
                        <img src="/figma/icon-spark.svg" alt="" width={14} height={14} />
                        <span className="whitespace-nowrap text-[13px] leading-[18px] font-semibold text-white">120 → 125 lb</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-[8px]">
                        <span className="text-[17px] leading-[22px] font-semibold text-text">{s.lb}</span>
                        <img src="/figma/icon-check-16.svg" alt="" width={16} height={16} />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-[6px] rounded-[12px] bg-[rgba(48,209,88,0.11)] py-[5px] pl-[8px] pr-[10px]">
            <img src="/figma/icon-waveform.svg" alt="" width={14} height={14} />
            <p className="text-[13px] leading-[18px] font-medium text-[#30d158]">
              {accepted ? "Sets 1–3 logged by Apple Watch" : "Sets 1–2 detected by Apple Watch"}
            </p>
          </div>
        </div>

        {others.map((ex) => (
          <div key={ex.name} className="flex w-full flex-col items-start rounded-[26px] bg-[#1c1c1e] px-[16px] py-[12px]">
            <ExerciseHead ex={ex} />
          </div>
        ))}
      </div>

      {/* Bottom actions */}
      <div className="fixed inset-x-0 bottom-0 z-10 mx-auto flex w-full max-w-[440px] flex-col items-center gap-[16px] bg-gradient-to-b from-[rgba(0,0,0,0)] via-[#000000] via-35% to-[#000000] px-[16px] pb-[max(env(safe-area-inset-bottom),42px)] pt-[24px]">
        {suggesting && (
          <div className="flex w-full items-center gap-[12px] rounded-[20px] bg-blue py-[14px] pl-[16px] pr-[14px]">
            <img src="/figma/logo-mark-28.svg" alt="" width={28} height={28} />
            <button
              type="button"
              onClick={() => {
                setExtra((e) => [...e, { name: "Bulgarian split squat", sub: "3 × 8 each leg, bodyweight" }]);
                setSuggesting(false);
              }}
              className="flex min-w-px flex-1 flex-col items-start gap-[2px] text-left text-white"
            >
              <span className="w-full text-[17px] leading-[22px] font-semibold">Suggesting exercise…</span>
              <span className="w-full text-[13px] leading-[18px] opacity-75">Something that works glutes and quads</span>
            </button>
            <Link transitionTypes={["sheet-up"]} href="/ask" aria-label="Edit request" className="flex size-[36px] shrink-0 items-center justify-center rounded-[18px] bg-[rgba(255,255,255,0.18)] hover:bg-[rgba(255,255,255,0.28)]">
              <img src="/figma/icon-edit.svg" alt="" width={16} height={16} />
            </Link>
          </div>
        )}
        <button
          type="button"
          aria-label="Add exercise"
          onClick={() => setSuggesting(true)}
          className="flex size-[56px] items-center justify-center rounded-full bg-blue text-white hover:opacity-90"
        >
          <SymbolIcon src="/figma/icon-plus-22.svg" size={22} />
        </button>
      </div>
    </div>
  );
}
