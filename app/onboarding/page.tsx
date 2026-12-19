import type { Metadata, Viewport } from "next";
import { ShoeMosaic } from "./shoe-mosaic";

export const metadata: Metadata = {
  title: "Welcome | DROPS",
  description: "A cool shoe collection, just a tap away.",
};

export const viewport: Viewport = { themeColor: "#FFFFFF" };

export default function OnboardingPage() {
  return (
    <main className="onboarding-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
      <ShoeMosaic />
      <section className="onboarding-copy px-4 text-center" aria-labelledby="welcome-title">
        <h1 id="welcome-title" className="text-2xl font-medium leading-[29px]">
          A cool shoe collection,<br className="onboarding-line-break" /> just a tap away.
        </h1>
        <p className="onboarding-description text-sm leading-[21px]">
          Start your new journey with the best shoes from<br className="onboarding-line-break" /> Drops to feel more confident every day.
        </p>
        <div className="onboarding-actions flex flex-col gap-3">
          <a href="/auth/sign-in" className="onboarding-button flex items-center justify-center bg-drops-splash text-white">
            I already have an account
          </a>
          <a href="/auth" className="onboarding-button flex items-center justify-center border border-[#f0f0f0] bg-white text-drops-splash">
            I don’t already have an account
          </a>
        </div>
        <p className="onboarding-legal text-sm leading-[21px]">
          By proceeding to use Drops, you agree to our<br className="onboarding-line-break" />{" "}
          <span className="onboarding-policy">terms of service</span>{" "}and{" "}
          <span className="onboarding-policy">service policy</span>.
        </p>
      </section>
    </main>
  );
}
