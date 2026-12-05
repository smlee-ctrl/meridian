import type { ReactNode } from "react";
import { ScreenTransition } from "@/components/screen-transition";

export default function Template({ children }: { children: ReactNode }) {
  return <ScreenTransition>{children}</ScreenTransition>;
}
