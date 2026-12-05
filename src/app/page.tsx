"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { BottomInset, Glow, Screen, TopInset } from "@/components/ui";

/** Figma 2:2072 — Onboarding first page (splash). */
export default function Splash() {
  const router = useRouter();
  useEffect(() => {
    const t = setTimeout(() => router.push("/onboarding/meet"), 1800);
    return () => clearTimeout(t);
  }, [router]);

  return (
    <Screen>
      <Glow
        height="100%"
        cy="50%"
        ry="50%"
        stops="rgba(38,58,224,0.45) 0%, rgba(38,58,224,0.08) 60%, rgba(38,58,224,0) 100%"
      />
      <TopInset />
      <button
        type="button"
        onClick={() => router.push("/onboarding/meet")}
        className="relative flex w-full flex-1 flex-col items-center justify-center gap-[20px]"
        aria-label="Get started"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/figma/logo-mark-88.svg" alt="" width={88} height={88} />
        <p className="font-serif text-[34px] leading-[40px] tracking-[-0.17px] text-text">Meridian</p>
      </button>
      <BottomInset />
    </Screen>
  );
}
