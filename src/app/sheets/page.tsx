"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { TabBar } from "@/components/tab-bar";
import { NavHeader, Switch } from "@/components/ui";

/* eslint-disable @next/next/no-img-element */

/** Inset grouped section: footnote header, rows on a grouped surface, optional footer. */
function Section({ header, trailing, footer, children }: { header: string; trailing?: string; footer?: string; children: ReactNode }) {
  return (
    <section className="flex w-full flex-col gap-[6px] px-[16px]">
      <div className="flex items-end justify-between px-[16px]">
        <h2 className="text-[13px] leading-[18px] font-medium text-muted">{header}</h2>
        {trailing && <p className="text-[13px] leading-[18px] text-muted">{trailing}</p>}
      </div>
      <div className="flex flex-col overflow-clip rounded-[26px] bg-surface-1">{children}</div>
      {footer && <p className="px-[16px] text-[13px] leading-[18px] text-muted">{footer}</p>}
    </section>
  );
}

function Row({ children, last }: { children: ReactNode; last?: boolean }) {
  return (
    <div className="relative flex min-h-[52px] items-center gap-[12px] px-[16px] py-[10px]">
      {children}
      {!last && <span aria-hidden className="absolute bottom-0 left-[16px] right-0 h-[0.5px] bg-line" />}
    </div>
  );
}

const columns = [
  ["Date", "Column A"],
  ["Workout", "Column B"],
  ["Duration", "Column C"],
  ["Average heart rate", "Column D"],
];

/** Google Sheets link settings (reached from Connected apps & devices). */
export default function SheetsSettings() {
  const [read, setRead] = useState(true);
  const [write, setWrite] = useState(true);

  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center gap-[28px] pb-[140px]">
      <NavHeader title="Google Sheets" backHref="/devices" />

      <div className="flex w-full flex-col gap-[6px] px-[16px]">
        <h1 className="font-display text-[34px] leading-[41px] text-text">Link a training sheet</h1>
        <p className="text-[15px] leading-[20px] text-muted">
          Meridian reads planned workouts from your sheet and writes each finished workout back as a new row.
        </p>
      </div>

      <Section header="File">
        <Row last>
          <div className="flex size-[40px] shrink-0 items-center justify-center rounded-[10px] bg-surface-2">
            <img src="/figma/icon-sheet.svg" alt="" width={22} height={22} />
          </div>
          <div className="flex min-w-px flex-1 flex-col">
            <p className="text-[17px] leading-[22px] text-text">Training log 2026</p>
            <p className="text-[15px] leading-[20px] text-muted">Edited 2 Dec</p>
          </div>
          <button type="button" className="flex h-[34px] items-center rounded-full bg-fill-icon px-[14px] text-[15px] leading-[20px] font-semibold text-blue">
            Change
          </button>
        </Row>
      </Section>

      <Section header="Sync" footer="Changes sync within a minute of a workout ending.">
        <Row>
          <div className="flex min-w-px flex-1 flex-col">
            <p className="text-[17px] leading-[22px] text-text">Read planned workouts</p>
            <p className="text-[15px] leading-[20px] text-muted">From the Plan tab</p>
          </div>
          <Switch checked={read} onChange={setRead} label="Read planned workouts" />
        </Row>
        <Row last>
          <div className="flex min-w-px flex-1 flex-col">
            <p className="text-[17px] leading-[22px] text-text">Write finished workouts</p>
            <p className="text-[15px] leading-[20px] text-muted">To the Log tab, one row each</p>
          </div>
          <Switch checked={write} onChange={setWrite} label="Write finished workouts" />
        </Row>
      </Section>

      <Section header="Column mapping" trailing="Matched automatically">
        {columns.map(([field, col], i) => (
          <Row key={field} last={i === columns.length - 1}>
            <p className="min-w-px flex-1 text-[17px] leading-[22px] text-text">{field}</p>
            <p className="text-[17px] leading-[22px] text-muted">{col}</p>
          </Row>
        ))}
      </Section>

      <TabBar />
    </div>
  );
}
