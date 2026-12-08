"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TabBar } from "@/components/tab-bar";
import { NavHeader, TopInset } from "@/components/ui";

 

type Account = { key: string; name: string; glyph: string; glyphSize: number; detail: string };

const accounts: Account[] = [
  { key: "apple", name: "Apple Calendar", glyph: "", glyphSize: 18, detail: "iCloud, 3 calendars" },
  { key: "google", name: "Google Calendar", glyph: "G", glyphSize: 17, detail: "Google, primary" },
];

/** Figma 2:4930 — Calendar. */
export default function CalendarSettings() {
  const router = useRouter();
  const [connected, setConnected] = useState<Record<string, boolean>>({ apple: true, google: false });

  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center gap-[32px] pb-[120px]">
      <div className="relative flex w-full flex-col items-center gap-[16px]">
        <div className="flex w-full flex-col items-center">
          <TopInset />
          <NavHeader title="Calendar" />
        </div>
        <div className="flex w-full flex-col items-center gap-[18px]">
          <div className="flex w-full flex-col items-start gap-[8px] px-[16px] text-text">
            <h1 className="w-full font-display text-[34px] leading-[40px]">Add workouts to your calendar</h1>
            <p className="w-full text-[16px] leading-[22px]">
              Meridian adds each planned workout as an event, so the rest of your day can plan around it. It never reads your other events.
            </p>
          </div>
          <div className="flex w-full items-end justify-between px-[20px] pb-[10px] pt-[28px]">
            <p className="whitespace-nowrap text-[13px] leading-[18px] font-medium text-muted">Accounts</p>
          </div>
          <div className="flex w-[calc(100%-32px)] flex-col items-start gap-[14px] overflow-clip rounded-[24px] border-[0.5px] border-line bg-surface-1 p-[20px]">
            {accounts.map((a, i) => {
              const on = connected[a.key];
              return (
                <div key={a.key} className="contents">
                  {i > 0 && <div className="h-[0.5px] w-full bg-line" />}
                  <div className="flex w-full items-center gap-[14px]">
                    <div className="flex size-[52px] shrink-0 items-center justify-center rounded-[18px] bg-[#1f1f24]">
                      <span className="font-bold leading-[normal] text-white" style={{ fontSize: a.glyphSize }}>
                        {a.glyph}
                      </span>
                    </div>
                    <div className="flex min-w-px flex-1 flex-col items-start gap-[2px]">
                      <p className="w-full text-[16px] leading-[22px] font-semibold text-text">{a.name}</p>
                      <p className="w-full text-[13px] leading-[18px] text-muted">{on ? a.detail : "Not connected"}</p>
                    </div>
                    {on ? (
                      <span className="shrink-0 rounded-[14px] border-[0.5px] border-[rgba(255,255,255,0.25)] px-[12px] py-[6px] text-[13px] leading-[18px] font-semibold text-white">
                        Connected
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConnected((c) => ({ ...c, [a.key]: true }))}
                        className="w-[92px] shrink-0 rounded-[14px] bg-white px-[12px] py-[6px] text-center text-[13px] leading-[18px] font-semibold text-[#0b0b0d] hover:opacity-90"
                      >
                        Connect
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative flex w-full flex-col items-center gap-[12px]">
        <div className="flex w-full flex-col items-start gap-[10px] px-[16px] pt-[16px]">
          <button
            type="button"
            onClick={() => router.push("/you", { transitionTypes: ["nav-back"] })}
            className="flex h-[56px] w-full items-center justify-center rounded-[28px] bg-text px-[22px] text-[16px] leading-[22px] font-semibold text-on-light hover:opacity-90"
          >
            Save
          </button>
          {connected.apple && (
            <button
              type="button"
              onClick={() => setConnected((c) => ({ ...c, apple: false }))}
              className="flex h-[56px] w-full items-center justify-center rounded-[28px] bg-[rgba(255,255,255,0.09)] px-[22px] text-[16px] leading-[22px] font-semibold text-text hover:bg-white/15"
            >
              Disconnect Apple Calendar
            </button>
          )}
        </div>
      </div>

      <TabBar />
    </div>
  );
}
