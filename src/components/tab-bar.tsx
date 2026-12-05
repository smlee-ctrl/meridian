import Link from "next/link";

type TabKey = "today" | "plan" | "insights";

const tabs: { key: TabKey; label: string; href: string; icon: string; iconActive: string }[] = [
  { key: "today", label: "Today", href: "/today", icon: "/figma/tab-home-dim.svg", iconActive: "/figma/tab-home.svg" },
  { key: "plan", label: "Plan", href: "/plan", icon: "/figma/tab-plan.svg", iconActive: "/figma/tab-plan-active.svg" },
  { key: "insights", label: "Insights", href: "/insights", icon: "/figma/tab-chart.svg", iconActive: "/figma/tab-chart-active.svg" },
];

/** Floating tab pill + Ask Meridian button (Figma "Tab Bar"). */
export function TabBar({ active }: { active?: TabKey }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto flex w-full max-w-[440px] flex-col">
      <div className="flex h-[88px] w-full items-center justify-center gap-[10px] bg-gradient-to-b from-[rgba(11,11,13,0)] via-[rgba(11,11,13,0.85)] via-55% to-bg pb-[20px] pt-[6px]">
        <div className="flex items-start overflow-clip rounded-[31px] border border-line-strong bg-[rgba(22,22,26,0.72)] p-[4px] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.45)] backdrop-blur-[12px]">
          {tabs.map((t) => {
            const on = t.key === active;
            return (
              <Link
                key={t.key}
                href={t.href}
                aria-current={on ? "page" : undefined}
                className={`flex h-[54px] w-[86px] flex-col items-center justify-center gap-[3px] rounded-[27px] border ${
                  on ? "border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.13)]" : "border-transparent hover:bg-white/5"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={on ? t.iconActive : t.icon} alt="" width={22} height={22} />
                <span className={`text-[11px] leading-[normal] ${on ? "font-semibold text-text" : "font-medium text-dim"}`}>
                  {t.label}
                </span>
              </Link>
            );
          })}
        </div>
        <Link
          href="/ask"
          aria-label="Ask Meridian"
          className="flex size-[62px] shrink-0 items-center justify-center overflow-clip rounded-[31px] border border-[rgba(140,155,255,0.35)] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.45)] backdrop-blur-[12px] transition-transform active:scale-95"
          style={{
            background:
              "radial-gradient(55.5% 55.5% at 50% 50%, rgba(38,58,224,0.55) 0%, rgba(38,58,224,0) 100%), rgba(22,22,26,0.72)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/figma/logo-mark-24.svg" alt="" width={24} height={24} />
        </Link>
      </div>
      <div className="h-[max(env(safe-area-inset-bottom),0px)] w-full bg-bg" />
    </nav>
  );
}
