import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

import { hero as homeHero, kindgarden, sectionCopy } from "./content";
import { Blob, Sprout, Wave } from "./decor";
import { Reveal } from "./motion";
import { Em, PillLink, SectionHeading, SectionNumber, container } from "./sections";

function BackLink({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("link-underline text-sm font-medium", className)}>
      {kindgarden.back}
    </Link>
  );
}

export function DetailHeader() {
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
        <BackLink className="hidden sm:inline" />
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

export function DetailHero() {
  const copy = kindgarden.hero;
  return (
    <section className="relative overflow-hidden">
      <Blob className="pointer-events-none absolute right-[-20%] top-[-10%] w-[min(46rem,110vw)] text-sage/15 float-up" />
      <div
        aria-hidden="true"
        className="float-down pointer-events-none absolute bottom-[10%] left-[4%] size-20 rounded-full bg-peach/35 sm:size-28"
      />
      <div className={cn(container, "relative py-14 sm:py-24")}>
        <BackLink className="enter-fade sm:hidden" />
        <p className="label-caps enter-fade mt-8 [--enter-delay:0.1s] sm:mt-0">{copy.label}</p>
        <h1 className="enter-left mt-5 text-[clamp(3rem,10vw,7rem)] font-black leading-[0.95] [--enter-delay:0.2s]">
          {copy.title}
        </h1>
        <p className="enter-fade mt-6 max-w-2xl font-serif text-xl italic leading-relaxed text-foreground/85 [--enter-delay:0.35s] sm:text-2xl">
          {copy.subtitle}
        </p>
        <div className="enter-fade mt-9 flex flex-wrap gap-4 [--enter-delay:0.5s]">
          <PillLink href={copy.primary.href} tone="peach" external>
            {copy.primary.label} <ArrowUpRight className="size-4" aria-hidden="true" />
          </PillLink>
          <PillLink href={copy.secondary.href} tone="ghost-teal" external>
            {copy.secondary.label} <ArrowUpRight className="size-4" aria-hidden="true" />
          </PillLink>
        </div>
        <ul className="enter-fade mt-8 space-y-1 text-sm text-muted-foreground [--enter-delay:0.6s]">
          {copy.meta.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function DetailIntro() {
  const copy = kindgarden.background;
  return (
    <section className="relative overflow-hidden">
      <SectionNumber n="01" className="-right-4 top-0 sm:right-6" />
      <div
        className={cn(container, "relative grid gap-12 pb-16 sm:pb-24 lg:grid-cols-2 lg:gap-16")}
      >
        <Reveal>
          <p className="border-l-2 border-sage pl-5 text-xl leading-relaxed">{kindgarden.intro}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="label-caps">{copy.label}</p>
          <h2 className="mt-4 text-4xl font-bold leading-[1.02] sm:text-5xl">{copy.title}</h2>
          <p className="mt-6 text-lg leading-relaxed">{copy.text}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function DetailTimeline() {
  const copy = kindgarden.progress;
  return (
    <div>
      <Wave className="-mb-px text-card" />
      <section className="relative overflow-hidden bg-card">
        <SectionNumber n="02" className="-left-3 top-0 sm:left-4" />
        <div
          className={cn(
            container,
            "relative grid gap-12 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]",
          )}
        >
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="label-caps">{copy.label}</p>
            <h2 className="mt-4 text-4xl font-bold leading-[1.02] sm:text-5xl lg:text-6xl">
              <Em text={copy.title} />
            </h2>
          </Reveal>
          <ol className="relative border-l-2 border-sage/50 pl-8">
            {copy.steps.map((step, i) => (
              <Reveal as="li" key={step.date} className="relative pb-7 last:pb-0">
                <span
                  aria-hidden="true"
                  className={cn(
                    "dot-pulse absolute -left-[2.6rem] top-7 size-5 rounded-full ring-4 ring-card",
                    i % 2 === 0 ? "bg-peach" : "bg-sage",
                  )}
                />
                <div className="card-soft card-lift bg-background p-7">
                  <p className="label-caps">{step.date}</p>
                  <h3 className="mt-2 text-2xl font-semibold">{step.title}</h3>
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

export function DetailDecisions() {
  const copy = kindgarden.decisions;
  return (
    <section className="relative overflow-hidden">
      <SectionNumber n="03" className="-right-4 top-4 sm:right-6" />
      <div className={cn(container, "relative py-16 sm:py-24")}>
        <SectionHeading label={copy.label} title={copy.title} />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {copy.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 3) * 0.1} className="flex">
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

export function DetailRoles() {
  const copy = kindgarden.roles;
  return (
    <section className="relative">
      <div className={cn(container, "relative pb-16 sm:pb-24")}>
        <SectionHeading label={copy.label} title={copy.title} />
        <Reveal className="mt-12">
          <div className="card-soft overflow-hidden">
            <table className="w-full table-fixed border-collapse text-left text-sm leading-relaxed sm:text-base">
              <thead>
                <tr className="border-b-4 border-peach bg-background">
                  <th scope="col" className="px-4 py-4 font-serif text-xl text-forest sm:px-7">
                    {copy.me}
                  </th>
                  <th scope="col" className="px-4 py-4 font-serif text-xl text-forest sm:px-7">
                    {copy.ai}
                  </th>
                </tr>
              </thead>
              <tbody>
                {copy.rows.map(([me, ai], i) => (
                  <tr key={me} className={i % 2 === 0 ? "bg-card" : "bg-background"}>
                    <td className="px-4 py-4 align-top sm:px-7">{me}</td>
                    <td className="px-4 py-4 align-top text-foreground/85 sm:px-7">{ai}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function DetailLearnings() {
  const copy = kindgarden.learnings;
  return (
    <section className={cn(container, "pb-16 sm:pb-24")}>
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-sage p-8 text-secondary-foreground sm:p-14">
        <SectionNumber n="04" className="-right-2 -top-2 text-background/20 sm:right-6" />
        <div className="relative">
          <p className="label-caps text-foreground">{copy.label}</p>
          <h2 className="mt-4 text-4xl font-bold leading-[1.04] text-background sm:text-5xl lg:text-6xl">
            <Em text={copy.title} />
          </h2>
          <ul className="mt-12 grid gap-5 lg:grid-cols-2">
            {copy.items.map((item, i) => {
              const [lead, ...rest] = item.split(". ");
              return (
                <Reveal
                  as="li"
                  key={item}
                  delay={(i % 2) * 0.1}
                  className={cn(
                    "rounded-2xl bg-background/85 p-7",
                    i === copy.items.length - 1 && copy.items.length % 2 === 1 && "lg:col-span-2",
                  )}
                >
                  <span aria-hidden="true" className="block h-1 w-10 rounded-full bg-peach" />
                  <p className="mt-4 leading-relaxed text-foreground/85">
                    <strong className="font-serif text-xl font-semibold text-forest">
                      <Em text={`${lead}.`} />
                    </strong>{" "}
                    <Em text={rest.join(". ")} />
                  </p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

export function DetailStats() {
  return (
    <section aria-label={kindgarden.statsLabel} className={cn(container, "pb-16 sm:pb-24")}>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {kindgarden.stats.map((stat, i) => (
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
    </section>
  );
}

export function DetailFooter() {
  const copy = kindgarden.hero.primary;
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
          <PillLink href={copy.href} tone="peach" external>
            {copy.label} <ArrowUpRight className="size-4" aria-hidden="true" />
          </PillLink>
          <BackLink className="text-base" />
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
