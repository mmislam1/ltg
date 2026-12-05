"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChartNoAxesColumnIncreasing,
  ClipboardList,
  CookingPot,
  Footprints,
  Plus,
  Salad,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { useAppSelector } from "./store/hooks";

const features = [
  {
    title: "Plan meals around your day",
    description:
      "Build a daily diet chart, add meals as you go, and keep your food plan easy to follow.",
    image: "/landing/diet-chart.svg",
    alt: "Diet chart screen with a day summary and meal list",
    icon: ClipboardList,
  },
  {
    title: "Understand your nutrition",
    description:
      "See your calories and macros alongside daily targets, water, steps, and weight.",
    image: "/landing/daily-report.svg",
    alt: "Daily report screen showing activity and nutrition progress",
    icon: Salad,
  },
  {
    title: "Notice progress over time",
    description:
      "Review activity and weight trends across a week, a month, or a longer stretch.",
    image: "/landing/progress.svg",
    alt: "Progress screen with a trend chart and weekly activity summary",
    icon: ChartNoAxesColumnIncreasing,
  },
];

export default function LandingPage() {
  const user = useAppSelector((state) => state.auth.user);
  const primaryHref = user ? "/add_meal" : "/auth/signup";
  const primaryLabel = user ? "Add a meal" : "Create your account";

  return (
    <div className="min-h-screen overflow-hidden bg-canvas text-ink">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="text-lg font-bold tracking-[-0.04em] text-ink sm:text-xl"
          aria-label="Lose To Gain home"
        >
          Lose to Gain
        </Link>
        <nav className="flex items-center gap-2 sm:gap-3" aria-label="Main navigation">
          <Link
            href="#features"
            className="hidden rounded-full px-4 py-2.5 text-sm font-semibold text-muted transition hover:text-brand sm:inline-flex"
          >
            Features
          </Link>
          {user ? (
            <Link href="/dashboard" className="btn btn-primary btn-sm sm:!min-h-11 sm:!px-5">
              Open app <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ) : (
            <>
              <Link href="/auth/signin" className="btn btn-ghost btn-sm sm:!min-h-11 sm:!px-4">
                Sign in
              </Link>
              <Link href="/auth/signup" className="btn btn-primary btn-sm sm:!min-h-11 sm:!px-5">
                Get started <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </>
          )}
        </nav>
      </header>

      <main>
        <section className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:px-12 lg:pb-28 lg:pt-16">
          <div className="max-w-2xl">
            <h1 className="text-[2.6rem] font-bold leading-[1.08] tracking-[-0.055em] text-ink sm:text-5xl lg:text-[3.75rem]">
              Make progress that fits your life.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:mt-6 sm:text-lg sm:leading-8">
              Plan meals, understand your nutrition, and build everyday habits with a clear view of what you&apos;re working toward.
            </p>
            <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row sm:mt-8">
              <Link href={primaryHref} className="btn btn-primary btn-lg w-full min-[420px]:w-auto">
                {user && <Plus size={18} aria-hidden="true" />}
                {primaryLabel} <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/foodList/Breakfast" className="btn btn-secondary btn-lg w-full min-[420px]:w-auto">
                Browse food list
              </Link>
            </div>
            {user ? (
              <Link href="/custom_recipe" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl px-2 text-sm font-bold text-brand transition hover:text-brand-hover">
                <CookingPot size={18} aria-hidden="true" /> Create a recipe <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ) : (
              <Link href="/auth/signin" className="mt-4 inline-flex min-h-11 items-center rounded-xl px-2 text-sm font-bold text-brand transition hover:text-brand-hover">
                Already have an account? Sign in <ArrowRight size={16} className="ml-2" aria-hidden="true" />
              </Link>
            )}
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-muted sm:mt-10">
              <span className="inline-flex items-center gap-2"><ShieldCheck size={17} className="text-brand" /> Personal daily targets</span>
              <span className="inline-flex items-center gap-2"><Footprints size={17} className="text-brand" /> Meals and activity together</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[650px] lg:max-w-none">
            <div aria-hidden="true" className="absolute -inset-5 -z-10 rounded-[2.5rem] bg-brand-soft/70 blur-2xl sm:-inset-8" />
            <div className="overflow-hidden rounded-[1.25rem] border border-line/80 bg-surface p-1.5 shadow-[0_28px_80px_rgba(22,70,44,0.13)] sm:rounded-[1.75rem] sm:p-2.5">
              <Image
                src="/landing/daily-report.svg"
                alt="Example daily report with nutrition targets, water, steps, and weight"
                width={1000}
                height={720}
                priority
                className="h-auto w-full rounded-xl sm:rounded-2xl"
              />
            </div>
            <div className="absolute -bottom-4 left-3 flex items-center gap-3 rounded-2xl border border-line/80 bg-surface px-4 py-3 shadow-lg sm:bottom-6 sm:-left-7 sm:px-5 sm:py-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand"><Scale size={20} aria-hidden="true" /></span>
              <span><span className="block text-xs font-semibold text-muted">Your plan, at a glance</span><span className="mt-0.5 block text-sm font-bold text-ink">Small steps add up</span></span>
            </div>
          </div>
        </section>

        <section id="features" className="scroll-mt-8 border-y border-line/70 bg-surface/70">
          <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-4xl">
                A clearer picture of your daily routine.
              </h2>
              <p className="mt-4 text-base leading-7 text-muted sm:text-lg">
                Keep the things that support your goal in one simple place, then use your own records to see how you&apos;re doing.
              </p>
            </div>

            <div className="mt-9 grid gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
              {features.map(({ title, description, image, alt, icon: Icon }) => (
                <article key={title} className="group overflow-hidden rounded-3xl border border-line/80 bg-canvas transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(22,70,44,0.09)]">
                  <div className="overflow-hidden border-b border-line/70 bg-[#edf4ef] p-3 sm:p-4">
                    <Image src={image} alt={alt} width={720} height={470} className="h-auto w-full rounded-2xl" />
                  </div>
                  <div className="p-5 sm:p-6">
                    <span className="mb-4 flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand"><Icon size={20} aria-hidden="true" /></span>
                    <h3 className="text-lg font-bold tracking-tight sm:text-xl">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted sm:text-base sm:leading-7">{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 py-14 sm:px-8 sm:py-16 md:flex-row md:items-center md:justify-between lg:px-12 lg:py-20">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold leading-tight tracking-[-0.04em] sm:text-3xl">Start with one day. Build from there.</h2>
            <p className="mt-3 text-sm leading-6 text-muted sm:text-base sm:leading-7">Set up your profile to get daily nutrition targets and a place to keep your plan moving.</p>
          </div>
          <Link href={primaryHref} className="btn btn-primary btn-lg w-full shrink-0 sm:w-auto">
            {primaryLabel} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </section>
      </main>

      <footer className="border-t border-line/70 bg-surface">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-5 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <span className="font-bold text-ink">Lose to Gain</span>
          <span>Your progress, your pace.</span>
        </div>
      </footer>
    </div>
  );
}
