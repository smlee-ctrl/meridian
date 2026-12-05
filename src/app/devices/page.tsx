"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { TabBar } from "@/components/tab-bar";
import { NavHeader, TopInset } from "@/components/ui";

/* eslint-disable @next/next/no-img-element */

const cardCls =
  "flex w-[calc(100%-32px)] flex-col items-start gap-[14px] overflow-clip rounded-[24px] border border-line bg-gradient-to-b from-[#18181d] to-[#141418] p-[20px]";

function SectionIntro({ label, body }: { label: string; body: string }) {
  return (
    <div className="flex w-full flex-col items-center">
      <div className="flex w-full items-end justify-between px-[20px] pb-[10px] pt-[28px]">
        <p className="whitespace-nowrap text-[12px] font-medium leading-[16px] tracking-[1.68px] text-muted">{label}</p>
      </div>
      <p className="w-full px-[20px] text-[13px] leading-[18px] text-muted">{body}</p>
    </div>
  );
}

function Tag({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <span className="flex h-[24px] shrink-0 items-center gap-[5px] rounded-[12px] bg-[rgba(124,227,196,0.11)] pl-[7px] pr-[10px]">
      <img src={icon} alt="" width={14} height={14} />
      <span className="whitespace-nowrap text-[12px] font-medium leading-[16px] text-[#7ce3c4]">{children}</span>
    </span>
  );
}

function IconTile({ children }: { children: ReactNode }) {
  return (
    <div className="flex size-[52px] shrink-0 items-center justify-center overflow-clip rounded-[18px] bg-[#1f1f24]">{children}</div>
  );
}

function RowText({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="flex min-w-px flex-1 flex-col items-start gap-[2px]">
      <p className="w-full text-[16px] font-semibold leading-[24px] text-text">{title}</p>
      <p className="w-full text-[13px] leading-[18px] text-muted">{sub}</p>
    </div>
  );
}

function Battery({ level }: { level: number }) {
  return (
    <div className="flex w-full items-center gap-[8px]">
      <p className="whitespace-nowrap text-[12px] leading-[16px] text-muted">Battery</p>
      <div className="relative h-[4px] min-w-px flex-1 overflow-clip rounded-[2px] bg-[#2a2a31]">
        <div className="absolute inset-y-0 left-0 rounded-[2px] bg-platinum" style={{ width: `${level}%` }} />
      </div>
      <p className="whitespace-nowrap text-[12px] font-semibold leading-[16px] text-text">{level}%</p>
    </div>
  );
}

/** Figma 2:1125 — Device hub (Connected Apps & Devices). */
export default function DeviceHub() {
  const [docsConnected, setDocsConnected] = useState(false);

  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center gap-[32px] pb-[120px]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[340px]"
        style={{
          background:
            "radial-gradient(100% 60% at 50% -10%, rgba(38,58,224,0.34) 0%, rgba(25,35,119,0.17) 50%, rgba(11,11,13,0) 100%)",
        }}
      />
      <div className="relative flex w-full flex-col items-center gap-[16px]">
        <div className="flex w-full flex-col items-center">
          <TopInset />
          <NavHeader title="Connected Apps & Devices" />
        </div>

        <div className="flex w-full flex-col items-center gap-[18px]">
          <SectionIntro
            label="CONNECTED DEVICES"
            body="Using Connected devices, you can decide to share, and Meridian can provide relevant recommendations and nudges"
          />
          <div className={cardCls}>
            <div className="flex w-full items-center gap-[14px]">
              <IconTile>
                <img src="/figma/icon-oura-26.svg" alt="" width={26} height={26} />
              </IconTile>
              <RowText title="Oura Ring 4" sub="Synced 06:21" />
              <Tag icon="/figma/icon-check.svg">Connected</Tag>
            </div>
            <Battery level={64} />
          </div>
          <div className={cardCls}>
            <div className="flex w-full items-center gap-[14px]">
              <img src="/figma/tile-apple-watch.svg" alt="" width={52} height={52} className="shrink-0" />
              <RowText title="Apple Watch Ultra 2" sub="Live · streaming heart rate" />
              <Tag icon="/figma/icon-check.svg">Connected</Tag>
            </div>
            <Battery level={81} />
          </div>

          <SectionIntro
            label="CONNECTED APPS"
            body="Using Connected Apps, you can decide to share, and Meridian can provide relevant recommendations and nudges"
          />
          <div className={cardCls}>
            <div className="flex w-full items-center gap-[14px]">
              <IconTile>
                <img src="/figma/icon-sheet.svg" alt="" width={26} height={26} />
              </IconTile>
              <RowText title="Google Sheets" sub="Training log 2026" />
              <Tag icon="/figma/icon-sync-mint.svg">Two-way</Tag>
            </div>
            <div className="flex w-full items-center gap-[6px]">
              <img src="/figma/icon-sync-muted.svg" alt="" width={14} height={14} />
              <p className="text-[13px] leading-[18px] text-muted">Synced 06:24 · 3 workouts written back</p>
            </div>
            <div className="h-px w-full bg-line" />
            <div className="flex w-full items-center gap-[14px]">
              <IconTile>
                <img src="/figma/icon-doc.svg" alt="" width={26} height={26} />
              </IconTile>
              <RowText title="Google Docs" sub="Import a coach’s plan" />
              {docsConnected ? (
                <Tag icon="/figma/icon-check.svg">Connected</Tag>
              ) : (
                <button
                  type="button"
                  onClick={() => setDocsConnected(true)}
                  className="flex h-[44px] shrink-0 items-center justify-center rounded-[22px] bg-[rgba(255,255,255,0.09)] px-[16px] text-[14px] font-semibold leading-[18px] text-text hover:bg-white/15"
                >
                  Connect
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex w-full flex-col items-center gap-[12px]">
        <div className="flex w-full flex-col items-start px-[16px] pt-[16px]">
          <button
            type="button"
            className="flex h-[56px] w-full items-center justify-center gap-[8px] rounded-[28px] bg-text px-[22px] text-[16px] font-semibold leading-[20px] text-on-light hover:opacity-90"
          >
            <img src="/figma/icon-plus.svg" alt="" width={18} height={18} />
            Connect a device
          </button>
        </div>
        <div className="flex flex-col items-center gap-[8px] px-[32px]">
          <img src="/figma/icon-apple-health.svg" alt="" width={20.5} height={20.5} />
          <p className="max-w-[329px] text-center text-[13px] leading-[18px] text-muted">
            Via Apple HealthKit. Works with Oura, Apple Watch, WHOOP, Garmin and TAG Heuer Connected.
          </p>
        </div>
      </div>

      <TabBar />
    </div>
  );
}
