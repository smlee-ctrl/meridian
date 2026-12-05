import Link from "next/link";
import type { ReactNode } from "react";
import { TabBar } from "@/components/tab-bar";
import { TopInset } from "@/components/ui";

/* eslint-disable @next/next/no-img-element */

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full items-end justify-between px-[20px] pb-[10px] pt-[28px]">
      <p className="whitespace-nowrap text-[12px] font-medium leading-[16px] tracking-[1.68px] text-muted">{children}</p>
    </div>
  );
}

function ListCard({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-[calc(100%-32px)] flex-col items-start overflow-clip rounded-[24px] border border-line bg-surface-1">{children}</div>
  );
}

function Tile({ children }: { children: ReactNode }) {
  return <div className="flex size-[36px] shrink-0 items-center justify-center overflow-clip rounded-[12px] bg-[#1f1f24]">{children}</div>;
}

function ListRow({
  href,
  icon,
  title,
  sub,
  trailing,
  divider,
}: {
  href?: string;
  icon: ReactNode;
  title: string;
  sub: string;
  trailing?: ReactNode;
  divider?: boolean;
}) {
  const inner = (
    <>
      <Tile>{icon}</Tile>
      <div className="flex min-w-px flex-1 flex-col items-start gap-px text-left">
        <p className="w-full text-[15px] font-medium leading-[20px] text-text">{title}</p>
        <p className="w-full text-[13px] leading-[18px] text-muted">{sub}</p>
      </div>
      {trailing ?? <img src="/figma/icon-chev-20.svg" alt="" width={20} height={20} />}
    </>
  );
  const cls = `flex h-[60px] w-full items-center gap-[14px] px-[16px] py-[14px] ${divider ? "border-t border-line" : ""}`;
  return href ? (
    <Link transitionTypes={["nav-forward"]} href={href} className={`${cls} transition-colors hover:bg-white/[0.03]`}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

const glyph = (g: string, size: number) => (
  <span className="font-bold leading-[normal] text-white" style={{ fontSize: size }}>
    {g}
  </span>
);

/** Figma 2:1362 — You. */
export default function You() {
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
      <div className="relative flex w-full flex-col items-start gap-[16px]">
        <div className="flex w-full flex-col items-center">
          <TopInset />
          <div className="flex w-full items-start px-[16px] pt-[10px]">
            <div className="flex flex-col items-start gap-[4px] whitespace-nowrap">
              <p className="text-[12px] font-medium leading-[16px] tracking-[1.68px] text-muted">MEMBERSHIP</p>
              <h1 className="font-serif text-[34px] leading-[40px] tracking-[-0.17px] text-text">You</h1>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col items-center">
          <div className="flex w-[calc(100%-32px)] flex-col items-start gap-[16px] overflow-clip rounded-[24px] border border-line bg-gradient-to-b from-[#18181d] to-[#141418] p-[20px]">
            <div className="flex w-full items-center gap-[12px]">
              <div
                className="flex size-[56px] shrink-0 items-center justify-center rounded-[28px]"
                style={{ background: "linear-gradient(140.27deg, #3b3b44 14.18%, #1c1c22 85.11%)" }}
              >
                <span className="font-serif text-[26px] leading-[34px] text-text">M</span>
              </div>
              <div className="flex min-w-px flex-1 flex-col items-start">
                <p className="w-full font-serif text-[22px] leading-[28px] text-text">Min</p>
                <p className="w-full text-[13px] leading-[18px] text-muted">Meridian Membership</p>
              </div>
            </div>
            <div className="h-px w-full bg-line" />
            <div className="flex w-full items-center">
              <p className="min-w-px flex-1 text-[13px] leading-[18px] text-muted">Renews 3 Mar 2027</p>
              <span className="flex h-[24px] shrink-0 items-center gap-[5px] rounded-[12px] bg-[rgba(124,227,196,0.11)] pl-[7px] pr-[10px]">
                <img src="/figma/icon-check.svg" alt="" width={14} height={14} />
                <span className="whitespace-nowrap text-[12px] font-medium leading-[16px] text-[#7ce3c4]">Active</span>
              </span>
            </div>
          </div>

          <SectionLabel>DEVICES &amp; DATA</SectionLabel>
          <ListCard>
            <ListRow
              href="/devices"
              icon={<img src="/figma/icon-watch-20.svg" alt="" width={20} height={20} />}
              title="Connected Apps & Devices"
              sub="2 connected · all synced"
            />
          </ListCard>

          <SectionLabel>CONCIERGE</SectionLabel>
          <ListCard>
            <ListRow
              href="/ask"
              icon={<img src="/figma/icon-bell.svg" alt="" width={20} height={20} />}
              title="Book a coach or clinician"
              sub="A real person, usually within 2 hours"
            />
          </ListCard>

          <SectionLabel>Calendar</SectionLabel>
          <ListCard>
            <ListRow
              href="/calendar"
              icon={glyph("", 18)}
              title="Apple Calendar"
              sub="Adding workouts"
              trailing={
                <span className="shrink-0 rounded-[14px] border border-[rgba(255,255,255,0.25)] px-[12px] py-[6px] text-[13px] font-semibold leading-[normal] text-white">
                  Connected
                </span>
              }
            />
            <ListRow
              href="/calendar"
              divider
              icon={glyph("G", 17)}
              title="Google Calendar"
              sub="Not connected"
              trailing={
                <span className="w-[92px] shrink-0 rounded-[14px] bg-white px-[12px] py-[6px] text-center text-[13px] font-semibold leading-[normal] text-[#0b0b0d]">
                  Connect
                </span>
              }
            />
          </ListCard>

          <SectionLabel>SETTINGS</SectionLabel>
          <ListCard>
            <ListRow
              icon={<img src="/figma/icon-shield.svg" alt="" width={20} height={20} />}
              title="Privacy & data"
              sub="Encrypted. Never sold or shared."
            />
          </ListCard>
        </div>
      </div>

      <TabBar />
    </div>
  );
}
