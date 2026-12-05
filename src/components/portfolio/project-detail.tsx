// Building blocks shared by the project detail pages and the /minusta page.
// Copy comes in as props from content.ts; these components only render it.
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { hero as homeHero, sectionCopy } from "./content";
import { Blob, Sprout, Wave } from "./decor";
import { CursorGlow, Reveal } from "./motion";
import { Em, PillLink, SectionHeading, SectionNumber, container } from "./sections";

type ExternalLink = { label: string; href: string };

/** Wraps a detail page: header, main content and the shared noscript/cursor setup. */
export function DetailPage({
  back,
  backHash,
  children,
}: {
  back: string;
  backHash?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <noscript>
        <style
          dangerouslySetInnerHTML={{
            __html: ".reveal{opacity:1!important;transform:none!important}",
          }}
        />
      </noscript>
      <CursorGlow />
      <DetailHeader back={back} backHash={backHash} />
      {children}
    </div>
  );
}

export function BackLink({
  label,
  // Project pages are opened from the projects section; pass "" for the top of the home page.
  hash = "projektit",
  className,
}: {
  label: string;
  hash?: string | undefined;
  className?: string;
}) {
  return (
    <Link to="/" hash={hash} className={cn("link-underline text-sm font-medium", className)}>
      {label}
    </Link>
  );
}

function DetailHeader({ back, backHash }: { back: string; backHash?: string | undefined }) {
  return (
    <header className="nav-drop sticky top-0 z-40 bg-background/80 backdrop-blur-md">
      <div className={cn(container, "flex h-16 items-center justify-between gap-4")}>
        <Link
          to="/"
          aria-label={`${homeHero.firstName} ${homeHero.lastName}`}
          className="flex min-w-0 items-baseline gap-1.5"
        >
          <Sprout className="size-6 shrink-0 self-center" />
          <span className="font-script text-3xl font-bold leading-none text-forest">
            {homeHero.firstName}
          </span>
          <span className="hidden truncate font-serif text-sm font-semibold uppercase tracking-[0.18em] text-foreground lg:inline">
            {homeHero.lastName}
          </span>
        </Link>
        <BackLink label={back} hash={backHash} className="hidden sm:inline" />
        <Link
          to="/"
          hash="yhteys"
          className="shrink-0 rounded-full bg-peach px-5 py-2 text-sm font-medium text-accent-foreground transition-transform duration-300 hover:-translate-y-0.5"
        >
          {sectionCopy.nav.cta}
        </Link>
      </div>
    </header>
  );
}

export function DetailHero({
  label,
  title,
  subtitle,
  back,
  primary,
  secondary,
  children,
}: {
  label: string;
  title: string;
  subtitle: string;
  back: string;
  /** Filled peach button; omit to show only the ghost button. */
  primary?: ExternalLink;
  secondary?: ExternalLink;
  /** Small muted details under the buttons. */
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden">
      <Blob className="pointer-events-none absolute right-[-20%] top-[-10%] w-[min(46rem,110vw)] text-sage/15 float-up" />
      <div
        aria-hidden="true"
        className="float-down pointer-events-none absolute bottom-[10%] left-[4%] size-20 rounded-full bg-peach/35 sm:size-28"
      />
      <div className={cn(container, "relative py-14 sm:py-24")}>
        <BackLink label={back} className="enter-fade sm:hidden" />
        <p className="label-caps enter-fade mt-8 [--enter-delay:0.1s] sm:mt-0">{label}</p>
        <h1 className="enter-left mt-5 text-[clamp(3rem,10vw,7rem)] font-black leading-[0.95] [--enter-delay:0.2s]">
          {title}
        </h1>
        <p className="enter-fade mt-6 max-w-2xl font-serif text-xl italic leading-relaxed text-foreground/85 [--enter-delay:0.35s] sm:text-2xl">
          {subtitle}
        </p>
        {primary || secondary ? (
          <div className="enter-fade mt-9 flex flex-wrap gap-4 [--enter-delay:0.5s]">
            {primary ? (
              <PillLink href={primary.href} tone="peach" external>
                {primary.label} <ArrowUpRight className="size-4" aria-hidden="true" />
              </PillLink>
            ) : null}
            {secondary ? (
              <PillLink href={secondary.href} tone="ghost-teal" external>
                {secondary.label} <ArrowUpRight className="size-4" aria-hidden="true" />
              </PillLink>
            ) : null}
          </div>
        ) : null}
        {children ? <div className="enter-fade mt-8 [--enter-delay:0.6s]">{children}</div> : null}
      </div>
    </section>
  );
}

/** Small muted lines, e.g. role and technologies. */
export function MetaLines({ lines }: { lines: readonly string[] }) {
  return (
    <ul className="space-y-1 text-sm text-muted-foreground">
      {lines.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  );
}

/** Small muted tags, styled like the tags on the home page project cards. */
export function TagRow({ tags, label }: { tags: readonly string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className="rounded-full bg-card px-3 py-1 text-sm text-muted-foreground">
          {tag}
        </li>
      ))}
    </ul>
  );
}

/** Intro paragraph on the left, a titled text block on the right. */
export function DetailIntro({
  n,
  intro,
  label,
  title,
  text,
}: {
  n: string;
  intro: string;
  /** Optional titled block beside the intro; without it the intro stands alone. */
  label?: string;
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden">
      <SectionNumber n={n} className="-right-4 top-0 sm:right-6" />
      <div
        className={cn(container, "relative grid gap-12 pb-16 sm:pb-24 lg:grid-cols-2 lg:gap-16")}
      >
        <Reveal>
          <p className="border-l-2 border-sage pl-5 text-xl leading-relaxed">{intro}</p>
        </Reveal>
        {title ? (
          <Reveal delay={0.1}>
            {label ? <p className="label-caps">{label}</p> : null}
            <h2 className="mt-4 text-4xl font-bold leading-[1.02] sm:text-5xl">{title}</h2>
            {text ? <p className="mt-6 text-lg leading-relaxed">{text}</p> : null}
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

export type TimelineStep = {
  /** Small caps label above the title; optional for steps without a date. */
  date?: string;
  title: string;
  text: string;
  /** Marks a setback (e.g. a rejection) with a muted red dot and this badge text. */
  badge?: string;
};

/** Vertical timeline on a card band, styled like the home page "Polku" section. */
export function DetailTimeline({
  n,
  label,
  title,
  steps,
}: {
  n: string;
  label: string;
  title: string;
  steps: readonly TimelineStep[];
}) {
  return (
    <div>
      <Wave className="-mb-px text-card" />
      <section className="relative overflow-hidden bg-card">
        <SectionNumber n={n} className="-left-3 top-0 sm:left-4" />
        <div
          className={cn(
            container,
            "relative grid gap-12 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]",
          )}
        >
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="label-caps">{label}</p>
            <h2 className="mt-4 text-4xl font-bold leading-[1.02] sm:text-5xl lg:text-6xl">
              <Em text={title} />
            </h2>
          </Reveal>
          <ol className="relative border-l-2 border-sage/50 pl-8">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.title} className="relative pb-7 last:pb-0">
                <span
                  aria-hidden="true"
                  className={cn(
                    "dot-pulse absolute -left-[2.6rem] top-7 size-5 rounded-full ring-4 ring-card",
                    step.badge ? "bg-destructive/45" : i % 2 === 0 ? "bg-peach" : "bg-sage",
                  )}
                />
                <div className="card-soft card-lift bg-background p-7">
                  {step.date || step.badge ? (
                    <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                      {step.date ? <p className="label-caps">{step.date}</p> : null}
                      {step.badge ? (
                        <span className="rounded-full bg-destructive/10 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-destructive">
                          {step.badge}
                        </span>
                      ) : null}
                    </div>
                  ) : null}
                  <h3 className="text-2xl font-semibold">{step.title}</h3>
                  <p className="mt-3 leading-relaxed">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <Wave flip className="-mt-px text-card" />
    </div>
  );
}

/** Numbered cards with a colored top bar. */
export function DetailCards({
  n,
  label,
  title,
  items,
  columns = 3,
}: {
  n: string;
  label: string;
  title: string;
  items: readonly { title: string; text: string }[];
  columns?: 2 | 3;
}) {
  return (
    <section className="relative overflow-hidden">
      <SectionNumber n={n} className="-right-4 top-4 sm:right-6" />
      <div className={cn(container, "relative py-16 sm:py-24")}>
        <SectionHeading label={label} title={title} />
        <ul className={cn("mt-14 grid gap-6 sm:grid-cols-2", columns === 3 && "lg:grid-cols-3")}>
          {items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % columns) * 0.1} className="flex">
              <div className="card-soft card-lift flex w-full flex-col overflow-hidden bg-card">
                <div className={cn("h-2.5", i % 2 === 0 ? "bg-peach" : "bg-sage")} />
                <div className="flex-1 p-7">
                  <span
                    aria-hidden="true"
                    className="font-serif text-lg font-semibold text-forest/50"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1 text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-relaxed">{item.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function DetailStats({
  label,
  stats,
  note,
}: {
  label: string;
  stats: readonly { value: string; label: string }[];
  note?: string;
}) {
  return (
    <section aria-label={label} className={cn(container, "pb-16 sm:pb-24")}>
      <ul
        className={cn(
          "grid gap-6",
          stats.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4",
        )}
      >
        {stats.map((stat, i) => (
          <Reveal as="li" key={stat.value} delay={i * 0.1} className="flex">
            <div className="card-soft w-full border-t-4 border-peach bg-card p-7">
              <p className="whitespace-nowrap font-serif text-4xl font-black leading-none text-forest lg:text-[1.75rem] xl:text-3xl">
                {stat.value}
              </p>
              <p className="mt-3 text-muted-foreground">{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </ul>
      {note ? <p className="mt-5 text-sm text-muted-foreground">{note}</p> : null}
    </section>
  );
}

/** Closing thoughts: heading on the left, paragraphs on the right. */
export function DetailReflection({
  title,
  paragraphs,
}: {
  title: string;
  paragraphs: readonly string[];
}) {
  return (
    <section className={cn(container, "grid gap-8 pb-16 sm:pb-24 lg:grid-cols-2 lg:gap-16")}>
      <Reveal>
        <h2 className="text-4xl font-bold leading-[1.02] sm:text-5xl">{title}</h2>
      </Reveal>
      <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Reveal>
    </section>
  );
}

/** Closing band: an optional external call to action and the back link. */
export function DetailFooter({
  cta,
  back,
  backHash,
}: {
  cta?: ExternalLink;
  back: string;
  backHash?: string | undefined;
}) {
  return (
    <div>
      <Wave className="-mb-px text-card" />
      <section className="relative overflow-hidden bg-card">
        <div
          className={cn(
            container,
            "relative flex flex-wrap items-center gap-x-8 gap-y-6 py-16 sm:py-20",
          )}
        >
          {cta ? (
            <PillLink href={cta.href} tone="peach" external>
              {cta.label} <ArrowUpRight className="size-4" aria-hidden="true" />
            </PillLink>
          ) : null}
          <BackLink label={back} hash={backHash} className="text-base" />
        </div>
        <footer
          className={cn(container, "border-t border-border py-6 text-sm text-muted-foreground")}
        >
          {sectionCopy.contact.footer}
        </footer>
      </section>
    </div>
  );
}
