import Link from "next/link";
import { ViewTransition } from "react";
import type { NavType } from "@/components/screen-transition";
import { SymbolIcon } from "@/components/symbol";

type TabKey = "today" | "plan" | "insights";

const tabs: { key: TabKey; label: string; href: string; icon: string }[] = [
  { key: "today", label: "Today", href: "/today", icon: "/figma/tab-home.svg" },
  { key: "plan", label: "Plan", href: "/plan", icon: "/figma/tab-plan-active.svg" },
  { key: "insights", label: "Insights", href: "/insights", icon: "/figma/tab-chart-active.svg" },
];

/** Slide toward the tapped tab; from a screen with no active tab, just push forward. */
function directionTo(target: number, active?: TabKey): NavType[] {
  const from = tabs.findIndex((t) => t.key === active);
  if (from === -1) return ["nav-forward"];
  return [target > from ? "tab-forward" : "tab-back"];
}

/**
 * iOS tab bar (HIG, Liquid Glass): a floating glass capsule of tabs, with Ask Meridian
 * as the separate trailing circular item, like the system Search tab. Tabs only
 * navigate; the selected tab takes the app tint.
 */
export function TabBar({ active }: { active?: TabKey }) {
  return (
    <nav
      aria-label="Tabs"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-20 mx-auto flex w-full max-w-[440px] items-end justify-center gap-[12px] px-[20px] pb-[max(env(safe-area-inset-bottom),20px)] pt-[24px]"
      style={{ viewTransitionName: "tab-bar", background: "linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0.7))" }}
    >
      <div className="glass pointer-events-auto flex flex-1 items-center rounded-full p-[4px]">
        {tabs.map((t, i) => {
          const on = t.key === active;
          return (
            <Link
              key={t.key}
              href={t.href}
              transitionTypes={on ? undefined : directionTo(i, active)}
              aria-current={on ? "page" : undefined}
              className={`group relative flex h-[54px] min-w-px flex-1 flex-col items-center justify-center rounded-full ${on ? "text-blue" : "text-text"}`}
            >
              {on && (
                <ViewTransition name="tab-indicator" share="tab-indicator" default="none">
                  <span aria-hidden className="absolute inset-0 rounded-full bg-[rgba(118,118,128,0.32)]" />
                </ViewTransition>
              )}
              <span className="relative flex flex-col items-center gap-[2px] transition-transform duration-150 ease-out group-active:scale-[0.92]">
                <SymbolIcon src={t.icon} size={24} />
                <span className="text-[12px] font-semibold leading-[14px]">{t.label}</span>
              </span>
            </Link>
          );
        })}
      </div>
      <Link
        href="/ask"
        transitionTypes={["sheet-up"]}
        aria-label="Ask Meridian"
        className="glass pointer-events-auto flex size-[62px] shrink-0 items-center justify-center rounded-full text-blue transition-transform duration-150 ease-out active:scale-[0.92]"
      >
        <SymbolIcon src="/figma/logo-mark-24.svg" size={24} />
      </Link>
    </nav>
  );
}
