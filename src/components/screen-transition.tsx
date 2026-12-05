import { ViewTransition } from "react";
import type { ReactNode } from "react";

/**
 * Navigation kinds, passed to <Link transitionTypes={[...]}>.
 * - nav-forward / nav-back: push into a detail screen / pop back out
 * - tab-forward / tab-back: switch tabs (direction follows tab order)
 * - sheet-up / sheet-down: present / dismiss a full-screen sheet
 * Any untyped navigation gets a quick crossfade.
 */
export type NavType = "nav-forward" | "nav-back" | "tab-forward" | "tab-back" | "sheet-up" | "sheet-down";

const kinds: NavType[] = ["nav-forward", "nav-back", "tab-forward", "tab-back", "sheet-up", "sheet-down"];

// Separate class names for the entering and leaving screen, so CSS can
// animate them independently and control which one sits on top.
const enter = Object.fromEntries([...kinds.map((k) => [k, `${k}-in`]), ["default", "fade-in"]]);
const exit = Object.fromEntries([...kinds.map((k) => [k, `${k}-out`]), ["default", "fade-out"]]);

/** Wraps a route segment (used from template.tsx) so screens animate in and out. */
export function ScreenTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={enter} exit={exit} default="none">
      {children}
    </ViewTransition>
  );
}
