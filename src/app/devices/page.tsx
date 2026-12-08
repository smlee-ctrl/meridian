"use client";

import Link from "next/link";
import { useState } from "react";
import { SymbolIcon } from "@/components/symbol";
import type { ReactNode } from "react";
import { TabBar } from "@/components/tab-bar";
import { NavHeader } from "@/components/ui";

/* eslint-disable @next/next/no-img-element */

const cardCls =
  "flex w-[calc(100%-32px)] flex-col items-start gap-[14px] overflow-clip rounded-[26px] bg-surface-1 p-[20px]";

function SectionIntro({ label }: { label: string }) {
  return (
    <div className="flex w-full flex-col items-center">
      <div className="flex w-full items-end justify-between px-[20px] pb-[10px] pt-[28px]">
        <p className="whitespace-nowrap text-[13px] leading-[18px] font-medium text-muted">{label}</p>
      </div>
    </div>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="shrink-0 whitespace-nowrap text-[13px] leading-[18px] font-medium text-good">
      {children}
    </span>
  );
}

function IconTile({ children }: { children: ReactNode }) {
  return (
    <div className="flex size-[52px] shrink-0 items-center justify-center overflow-clip rounded-[18px] bg-[#2c2c2e]">{children}</div>
  );
}

function RowText({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="flex min-w-px flex-1 flex-col items-start gap-[2px]">
      <p className="w-full text-[17px] leading-[22px] font-semibold text-text">{title}</p>
      <p className="w-full text-[15px] leading-[20px] text-muted">{sub}</p>
    </div>
  );
}

function Battery({ level }: { level: number }) {
  return (
    <div className="flex w-full items-center gap-[8px]">
      <p className="whitespace-nowrap text-[15px] leading-[20px] text-muted">Battery</p>
      <div className="relative h-[4px] min-w-px flex-1 overflow-clip rounded-[2px] bg-[#3a3a3c]">
        <div className="absolute inset-y-0 left-0 rounded-[2px] bg-platinum" style={{ width: `${level}%` }} />
      </div>
      <p className="whitespace-nowrap text-[13px] leading-[18px] font-semibold text-text">{level}%</p>
    </div>
  );
}

/** Figma 2:1125 — Device hub (Connected Apps & Devices). */
export default function DeviceHub() {
  const [docsConnected, setDocsConnected] = useState(false);

  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center gap-[32px] pb-[120px]">
      <div className="relative flex w-full flex-col items-center gap-[16px]">
        <div className="flex w-full flex-col items-center">
          <NavHeader title="Connected apps & devices" />
        </div>

        <div className="flex w-full flex-col items-center gap-[18px]">
          <SectionIntro
            label="Connected devices"
          />
          <div className={cardCls}>
            <div className="flex w-full items-center gap-[14px]">
              <IconTile>
                <img src="/figma/icon-oura-26.svg" alt="" width={26} height={26} />
              </IconTile>
              <RowText title="Oura Ring 4" sub="Synced 06:21" />
              <Tag>Connected</Tag>
            </div>
            <Battery level={64} />
          </div>
          <div className={cardCls}>
            <div className="flex w-full items-center gap-[14px]">
              <img src="/figma/tile-apple-watch.svg" alt="" width={52} height={52} className="shrink-0" />
              <RowText title="Apple Watch Ultra 2" sub="Streaming heart rate" />
              <Tag>Connected</Tag>
            </div>
            <Battery level={81} />
          </div>

          <SectionIntro
            label="Connected apps"
          />
          <div className={cardCls}>
            <Link href="/sheets" transitionTypes={["nav-forward"]} className="flex w-full items-center gap-[14px]">
              <IconTile>
                <img src="/figma/icon-sheet.svg" alt="" width={26} height={26} />
              </IconTile>
              <RowText title="Google Sheets" sub="Training log 2026" />
              <Tag>Two-way</Tag>
              <img src="/figma/icon-chev-20.svg" alt="" width={20} height={20} className="shrink-0" />
            </Link>
            <div className="flex w-full items-center gap-[6px]">
              <img src="/figma/icon-sync-muted.svg" alt="" width={14} height={14} />
              <p className="text-[15px] leading-[20px] text-muted">Synced 06:24, 3 workouts written back</p>
            </div>
            <div className="h-[0.5px] w-full bg-line" />
            <div className="flex w-full items-center gap-[14px]">
              <IconTile>
                <img src="/figma/icon-doc.svg" alt="" width={26} height={26} />
              </IconTile>
              <RowText title="Google Docs" sub="Import a coach’s plan" />
              {docsConnected ? (
                <Tag>Connected</Tag>
              ) : (
                <button
                  type="button"
                  onClick={() => setDocsConnected(true)}
                  className="flex h-[44px] shrink-0 items-center justify-center rounded-full bg-fill-icon px-[16px] text-[13px] leading-[18px] font-semibold text-blue hover:opacity-90"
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
            className="flex h-[50px] w-full items-center justify-center gap-[8px] rounded-full bg-blue px-[22px] text-[17px] leading-[22px] font-semibold text-white hover:opacity-90"
          >
            <SymbolIcon src="/figma/icon-plus.svg" size={18} />
            Connect a device
          </button>
        </div>
        <div className="flex flex-col items-center gap-[8px] px-[32px]">
          <img src="/figma/icon-apple-health.svg" alt="" width={20.5} height={20.5} />
          <p className="max-w-[329px] text-center text-[15px] leading-[20px] text-muted">
            Via Apple HealthKit. Works with Oura, Apple Watch, WHOOP, Garmin and TAG Heuer Connected.
          </p>
        </div>
      </div>

      <TabBar />
    </div>
  );
}
