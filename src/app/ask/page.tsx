"use client";

import { useEffect, useRef, useState } from "react";
import { NavHeader, Screen, TopInset } from "@/components/ui";

type Msg = { from: "meridian" | "you"; text: string; sources?: string };

const initial: Msg[] = [
  {
    from: "meridian",
    text: "Good morning, Min. I have your sleep, heart data and calendar for today. What would you like to know?",
  },
  { from: "you", text: "Why is readiness 72?" },
  {
    from: "meridian",
    text: "Mostly sleep: 6h 12m against your usual 7h 20m, with deep sleep down to 52 minutes after the flight. HRV is steady at 48 ms, which is why I still suggest training, just easy.",
    sources: "Sources: Oura sleep (06:21), Apple Watch HRV",
  },
  { from: "you", text: "Can I still do intervals today?" },
  {
    from: "meridian",
    text: "I'd skip them. With resting HR 2 bpm high and short deep sleep, hard intervals carry more risk than benefit today. An easy Zone 2 run keeps your VO₂ max progress on track.",
    sources: "Sources: Oura, your 30-day baseline",
  },
];

const suggestions = ["What if I fly back Sunday?", "Talk to a human coach"];

/** Figma 2:1300 — 11 · Ask Meridian. */
export default function AskMeridian() {
  const [messages, setMessages] = useState<Msg[]>(initial);
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length]);

  function send(text: string) {
    const t = text.trim();
    if (!t) return;
    setMessages((m) => [
      ...m,
      { from: "you", text: t },
      {
        from: "meridian",
        text: "Live answers aren't connected yet in this preview. Soon I'll answer this from your sleep, heart and training data.",
      },
    ]);
    setDraft("");
  }

  return (
    <Screen className="gap-[8px] pb-[180px]">
      <div className="sticky top-0 z-10 w-full bg-bg">
        <TopInset />
        <NavHeader title="Ask Meridian" backHref="/today" backTransition={["sheet-down"]} />
      </div>

      <div className="flex w-full flex-col items-start gap-[12px] px-[16px]">
        {messages.map((m, i) =>
          m.from === "meridian" ? (
            <div key={i} className="flex w-full items-start">
              <div className="flex max-w-[305px] flex-col items-start gap-[8px] rounded-[20px] rounded-bl-[6px] border-[0.5px] border-line bg-surface-1 px-[14px] py-[12px]">
                <p className="text-[16px] leading-[22px] text-text">{m.text}</p>
                {m.sources && <p className="text-[13px] leading-[18px] text-dim">{m.sources}</p>}
              </div>
            </div>
          ) : (
            <div key={i} className="flex w-full items-start justify-end">
              <div className="max-w-[305px] rounded-[20px] rounded-br-[6px] bg-platinum px-[14px] py-[12px]">
                <p className="text-[16px] leading-[22px] text-on-light">{m.text}</p>
              </div>
            </div>
          ),
        )}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(draft);
        }}
        className="fixed inset-x-0 bottom-0 z-10 mx-auto flex w-full max-w-[440px] flex-col items-start gap-[10px] bg-gradient-to-b from-[rgba(11,11,13,0)] to-bg to-[26%] px-[16px] pb-[max(env(safe-area-inset-bottom),34px)] pt-[24px]"
      >
        <div className="no-scrollbar flex w-full items-start gap-[8px] overflow-x-auto">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => send(s)}
              className="flex h-[36px] shrink-0 items-center rounded-[16px] border-[0.5px] border-line-strong bg-surface-1 px-[14px] text-[13px] leading-[18px] text-platinum transition-colors hover:bg-surface-2"
            >
              {s}
            </button>
          ))}
        </div>
        <div className="flex w-full items-center gap-[8px] rounded-[26px] border-[0.5px] border-line-strong bg-surface-1 py-[4px] pl-[18px] pr-[4px]">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Ask about your data…"
            aria-label="Message"
            className="min-w-px flex-1 bg-transparent text-[16px] leading-[22px] text-text outline-none placeholder:text-dim"
          />
          <button
            type="submit"
            aria-label="Send"
            className="flex size-[44px] shrink-0 items-center justify-center rounded-[22px] bg-platinum transition-opacity hover:opacity-90"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/figma/icon-send.svg" alt="" width={18} height={18} />
          </button>
        </div>
      </form>
    </Screen>
  );
}
