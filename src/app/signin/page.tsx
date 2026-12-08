import Link from "next/link";
import { ArcRing } from "@/components/ring";
import { BottomInset, Glow, Screen, TopInset } from "@/components/ui";

/** Figma 2:2356 — Sign in. */
export default function SignIn() {
  return (
    <Screen>
      <Glow height={460} cy="78.6%" ry="35.7%" stops="rgba(10,132,255,0.22) 0%, rgba(10,132,255,0) 100%" />
      <TopInset />
      <div className="relative flex w-full flex-1 flex-col items-center gap-[28px] overflow-clip px-[16px] pt-[8px]">
        <ArcRing size={220} src="/figma/arc-ring-signin.svg" width={228.8} height={228.8} left={-4.4} top={-4.4}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/figma/logo-mark-56.svg" alt="" width={56} height={56} />
        </ArcRing>
        <div className="flex w-full flex-col items-center gap-[12px] text-center">
          <h1 className="w-full font-display text-[34px] leading-[41px] text-text">
            Train with what your body is telling you
          </h1>
          <p className="w-full text-[17px] leading-[22px] text-muted">
            Create your account to sync your devices and get your first readiness score tomorrow
            morning.
          </p>
        </div>
      </div>
      <div className="relative flex w-full flex-col items-center gap-[12px] px-[16px] pb-[8px] pt-[16px]">
        <Link
          transitionTypes={["nav-forward"]}
          href="/today"
          className="flex h-[50px] w-full items-center justify-center rounded-full bg-white px-[20px] text-[17px] leading-[22px] font-semibold text-black transition-opacity hover:opacity-90"
        >
          <span className="whitespace-pre">{"  Continue with Apple"}</span>
        </Link>
        <Link transitionTypes={["nav-forward"]}
          href="/today"
          className="flex h-[50px] w-full items-center justify-center rounded-full bg-fill-icon px-[22px] text-[17px] leading-[22px] font-semibold text-blue transition-colors hover:opacity-90"
        >
          Continue with email
        </Link>
        <p className="w-full text-center text-[15px] leading-[20px] text-muted">
          By continuing you agree to the Terms and Privacy Policy.
        </p>
      </div>
      <BottomInset />
    </Screen>
  );
}
