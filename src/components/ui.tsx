"use client";

import Link from "next/link";
import type { NavType } from "@/components/screen-transition";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { SymbolIcon } from "@/components/symbol";

/** Full-height screen wrapper. */
export function Screen({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative flex min-h-dvh w-full flex-col items-center bg-bg ${className}`}>
      {children}
    </div>
  );
}

/** Top safe-area spacer (replaces the iOS status bar on web). */
export function TopInset() {
  return <div className="h-[max(env(safe-area-inset-top),16px)] w-full shrink-0" />;
}

/** Bottom safe-area spacer (replaces the iOS home indicator on web). */
export function BottomInset() {
  return <div className="h-[max(env(safe-area-inset-bottom),16px)] w-full shrink-0" />;
}

/** Circular Liquid Glass toolbar button with a 44pt hit target. */
export function IconButton({
  icon,
  label,
  onClick,
  href,
  transitionTypes,
}: {
  icon: string;
  label: string;
  onClick?: () => void;
  href?: string;
  transitionTypes?: NavType[];
}) {
  const cls =
    "glass flex size-[44px] shrink-0 items-center justify-center rounded-full text-text transition-[scale] duration-150 ease-out active:scale-[0.92]";
  const img = <SymbolIcon src={icon} size={20} />;
  if (href)
    return (
      <Link href={href} transitionTypes={transitionTypes} aria-label={label} className={cls}>
        {img}
      </Link>
    );
  return (
    <button type="button" aria-label={label} onClick={onClick} className={cls}>
      {img}
    </button>
  );
}

/** HIG: back is the standard circular chevron, never a "Back" text label. */
export function BackButton({ href, transitionTypes = ["nav-back"] }: { href?: string; transitionTypes?: NavType[] }) {
  const router = useRouter();
  return (
    <IconButton
      icon="/figma/icon-back.svg"
      label="Back"
      href={href}
      transitionTypes={transitionTypes}
      onClick={href ? undefined : () => router.back()}
    />
  );
}

const barFade = "linear-gradient(to bottom, #000 60%, rgba(0,0,0,0))";

/** Pinned navigation bar: back button, inline title (Headline), optional trailing action. */
export function NavHeader({
  title,
  backHref,
  backTransition,
  action,
}: {
  title: string;
  backHref?: string;
  backTransition?: NavType[];
  action?: ReactNode;
}) {
  return (
    <div className="w-full shrink-0">
      {/* In-flow spacer; the bar itself stays pinned like a UINavigationBar. */}
      <TopInset />
      <div className="h-[52px]" />
      <div className="fixed inset-x-0 top-0 z-30 mx-auto flex w-full max-w-[440px] flex-col" style={{ background: barFade }}>
      <TopInset />
      <div className="flex h-[52px] w-full items-center gap-[12px] px-[16px] pb-[4px]">
        <BackButton href={backHref} transitionTypes={backTransition} />
        <p className="min-w-px flex-1 overflow-hidden text-ellipsis whitespace-nowrap text-center text-[17px] leading-[22px] font-semibold text-text">
          {title}
        </p>
        <div className="flex size-[44px] shrink-0 items-center justify-center">{action}</div>
      </div>
      </div>
    </div>
  );
}

/**
 * Large title (34pt bold) that hands off to a pinned inline title once it scrolls
 * under the bar, the way iOS navigation bars do.
 */
export function LargeTitle({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setCollapsed(!e.isIntersecting), { rootMargin: "-56px 0px 0px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <>
      <div
        aria-hidden={!collapsed}
        className={`fixed inset-x-0 top-0 z-30 mx-auto flex w-full max-w-[440px] flex-col transition-opacity duration-200 ease-out ${collapsed ? "opacity-100" : "pointer-events-none opacity-0"}`}
        style={{ background: barFade }}
      >
        <TopInset />
        <div className="flex h-[52px] items-center justify-center px-[16px] pb-[8px]">
          <p className="text-[17px] leading-[22px] font-semibold text-text">{title}</p>
        </div>
      </div>
      <div className="flex w-full flex-col">
        <TopInset />
        <div className="flex w-full items-start justify-between gap-[12px] px-[16px] pt-[6px]">
          <div className="flex min-w-px flex-1 flex-col">
            <h1 ref={ref} className="font-display text-[34px] leading-[41px] text-text">
              {title}
            </h1>
            {subtitle && <p className="text-[15px] leading-[20px] text-muted">{subtitle}</p>}
          </div>
          {action}
        </div>
      </div>
    </>
  );
}

/** Header for a full-height sheet: grabber, close (xmark) button, inline title, optional trailing action. */
export function SheetHeader({
  title,
  subtitle,
  closeHref,
  action,
}: {
  title: string;
  subtitle?: string;
  closeHref: string;
  action?: ReactNode;
}) {
  return (
    <div className="w-full shrink-0">
      <div className="h-[calc(max(env(safe-area-inset-top),16px)+70px)]" />
      <div className="fixed inset-x-0 top-0 z-30 mx-auto flex w-full max-w-[440px] flex-col" style={{ background: barFade }}>
        <TopInset />
        <SheetGrabber />
        <div className="flex h-[58px] w-full items-center gap-[12px] px-[16px] pb-[4px]">
          <IconButton icon="/figma/icon-xmark.svg" label="Close" href={closeHref} transitionTypes={["sheet-down"]} />
          <div className="flex min-w-px flex-1 flex-col items-center">
            <p className="text-[17px] leading-[22px] font-semibold text-text">{title}</p>
            {subtitle && <p className="text-[13px] leading-[18px] text-muted">{subtitle}</p>}
          </div>
          <div className="flex size-[44px] shrink-0 items-center justify-center">{action}</div>
        </div>
      </div>
    </div>
  );
}

/** Sheet grabber (HIG: resizable sheets show one at the top). */
export function SheetGrabber() {
  return (
    <div className="flex w-full justify-center pt-[6px]">
      <span aria-hidden className="h-[5px] w-[36px] rounded-full bg-[rgba(235,235,245,0.3)]" />
    </div>
  );
}

/** iOS switch, 51 x 31. */
export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-[31px] w-[51px] shrink-0 rounded-full transition-colors duration-200 ease-out ${checked ? "bg-good" : "bg-[rgba(120,120,128,0.32)]"}`}
    >
      <span
        className={`absolute top-[2px] size-[27px] rounded-full bg-white shadow-[0_3px_8px_rgba(0,0,0,0.15)] transition-[left] duration-200 ease-out ${checked ? "left-[22px]" : "left-[2px]"}`}
      />
    </button>
  );
}

/** HIG prominent button: tint fill, capsule, 50pt tall. Keep to one or two per view. */
export function PrimaryButton({
  children,
  href,
  onClick,
  type = "button",
  className = "",
  transitionTypes = ["nav-forward"],
}: {
  children: ReactNode;
  href?: string;
  transitionTypes?: NavType[];
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}) {
  const cls = `flex h-[50px] w-full shrink-0 items-center justify-center gap-[8px] rounded-full bg-blue px-[20px] text-[17px] leading-[22px] font-semibold text-white transition-[opacity,scale] duration-150 ease-out hover:opacity-90 active:scale-[0.98] active:opacity-80 ${className}`;
  if (href)
    return (
      <Link href={href} transitionTypes={transitionTypes} className={cls}>
        {children}
      </Link>
    );
  return (
    <button type={type} onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="flex shrink-0 items-start overflow-clip rounded-full bg-chip px-[12px] py-[7px] text-[13px] leading-[18px] text-text">
      {children}
    </span>
  );
}

export function Pager({ count, active }: { count: number; active: number }) {
  return (
    <div className="flex items-center gap-[8px]" aria-label={`Step ${active + 1} of ${count}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`size-[7px] rounded-full ${i === active ? "bg-text" : "bg-[rgba(235,235,245,0.3)]"}`} />
      ))}
    </div>
  );
}

/** Radial glow background used on the welcome screens. */
export function Glow({
  height,
  cy,
  ry,
  stops,
}: {
  height: number | string;
  cy: string;
  ry: string;
  stops: string;
}) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0"
      style={{
        height,
        background: `radial-gradient(50% ${ry} at 50% ${cy}, ${stops})`,
      }}
    />
  );
}
