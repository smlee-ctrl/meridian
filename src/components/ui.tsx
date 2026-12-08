"use client";

import Link from "next/link";
import type { NavType } from "@/components/screen-transition";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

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
    "flex size-[44px] shrink-0 items-center justify-center rounded-[22px] bg-fill-icon transition-[background-color,scale] duration-150 ease-out hover:bg-white/10 active:scale-[0.92] active:bg-white/15";
  // eslint-disable-next-line @next/next/no-img-element
  const img = <img alt="" src={icon} width={20} height={20} />;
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

/** Centered-title nav header with back button and optional action slot. */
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
    <div className="flex h-[62px] w-full shrink-0 items-center gap-[12px] px-[16px] pt-[6px]">
      <BackButton href={backHref} transitionTypes={backTransition} />
      <p className="min-w-px flex-1 text-center text-[16px] leading-[22px] font-semibold text-text">
        {title}
      </p>
      <div className="flex size-[44px] shrink-0 items-center justify-center">{action}</div>
    </div>
  );
}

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
  const cls = `flex h-[56px] w-full shrink-0 items-center justify-center gap-[8px] rounded-[28px] bg-text px-[22px] text-[16px] leading-[22px] font-semibold text-on-light transition-[opacity,scale] duration-150 ease-out hover:opacity-90 active:scale-[0.98] active:opacity-80 ${className}`;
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
    <span className="flex shrink-0 items-start overflow-clip rounded-[16px] border-[0.5px] border-line-strong bg-chip px-[12px] py-[7px] text-[13px] leading-[18px] text-text">
      {children}
    </span>
  );
}

export function Pager({ count, active }: { count: number; active: number }) {
  return (
    <div className="flex items-center gap-[6px]" aria-label={`Step ${active + 1} of ${count}`}>
      {Array.from({ length: count }).map((_, i) =>
        i === active ? (
          <div key={i} className="h-[6px] w-[20px] rounded-[3px] bg-text" />
        ) : (
          <div key={i} className="size-[6px] rounded-[3px] bg-[rgba(244,244,246,0.28)]" />
        ),
      )}
    </div>
  );
}

/** Radial blue glow background used on onboarding screens. */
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
