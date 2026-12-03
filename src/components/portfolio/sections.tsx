import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import {
  about,
  contact,
  hero,
  jobTitles,
  navLinks,
  processSteps,
  projects,
  sectionCopy,
  skillGroups,
  timeline,
} from "./content";
import { Blob, GithubIcon, LinkedinIcon, Sprout, Wave } from "./decor";
import { Reveal } from "./motion";
import { RotatingTitles } from "./rotating-titles";

// Served from public/ so the photo loads on any static host (GitHub Pages), not only on Lovable.
const portraitSrc = "/kuvat/profiilikuva_maarit_hurskainen.jpg";

export const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

/** Renders *starred* words as italic serif emphasis. */
export function Em({ text }: { text: string }) {
  return (
    <>
      {text.split("*").map((part, i) =>
        i % 2 === 1 ? (
          <em key={i} className="font-serif font-normal italic">
            {part}
          </em>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function SectionNumber({ n, className }: { n: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("section-number absolute text-forest/[0.07]", className)}
    >
      {n}
    </span>
  );
}

export function SectionHeading({
  label,
  title,
  intro,
}: {
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <Reveal className="grid items-end gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
      <div>
        <p className="label-caps">{label}</p>
        <h2 className="mt-4 text-4xl font-bold leading-[1.02] sm:text-5xl lg:text-6xl">
          <Em text={title} />
        </h2>
      </div>
      {intro ? <p className="text-lg text-muted-foreground lg:pb-2">{intro}</p> : null}
    </Reveal>
  );
}

export function PillLink({
  href,
  tone,
  children,
  external = false,
}: {
  href: string;
  tone: "peach" | "ghost-teal" | "ghost";
  children: ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border-2 px-7 py-3 text-base font-medium transition-[transform,background-color] duration-300 hover:-translate-y-0.5",
        tone === "peach" && "border-peach bg-peach text-accent-foreground shadow-soft",
        tone === "ghost-teal" && "border-sage text-forest hover:bg-sage/20",
        tone === "ghost" && "border-foreground/25 text-foreground hover:bg-foreground/5",
      )}
    >
      {children}
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="nav-drop sticky top-0 z-40 bg-background/80 backdrop-blur-md">
      <div className={cn(container, "flex h-16 items-center justify-between gap-4")}>
        <a
          href="#alku"
          aria-label={`${hero.firstName} ${hero.lastName}`}
          className="flex min-w-0 items-baseline gap-1.5"
        >
          <Sprout className="size-6 shrink-0 self-center" />
          <span className="font-script text-3xl font-bold leading-none text-forest">
            {hero.firstName}
          </span>
          <span className="hidden truncate font-serif text-sm font-semibold uppercase tracking-[0.18em] text-foreground min-[420px]:inline">
            {hero.lastName}
          </span>
        </a>
        <nav aria-label={sectionCopy.nav.menuLabel} className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="link-underline text-sm font-medium">
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#yhteys"
          className="shrink-0 rounded-full bg-peach px-5 py-2 text-sm font-medium text-accent-foreground transition-transform duration-300 hover:-translate-y-0.5"
        >
          {sectionCopy.nav.cta}
        </a>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="alku" className="relative overflow-hidden">
      <Blob className="pointer-events-none absolute left-[12%] top-[-6%] w-[min(54rem,120vw)] text-sage/15 float-up" />
      <div
        aria-hidden="true"
        className="float-down pointer-events-none absolute bottom-[8%] right-[6%] size-24 rounded-full bg-peach/35 sm:size-36"
      />
      <div
        className={cn(
          container,
          "relative flex min-h-[calc(100svh-4rem)] flex-col justify-center py-16",
        )}
      >
        <p className="label-caps enter-fade [--enter-delay:0.1s]">{hero.label}</p>
        <h1 className="display-name mt-5">
          <span className="enter-left block [--enter-delay:0.2s]">{hero.firstName}</span>
          <span className="enter-left block [--enter-delay:0.35s] md:pl-[0.6em]">
            {hero.lastName}
          </span>
        </h1>
        <div className="mt-10 max-w-xl sm:mt-14 lg:ml-[42%]">
          <div className="enter-fade [--enter-delay:0.5s]">
            <RotatingTitles titles={jobTitles} />
            <p className="mt-5 text-2xl font-semibold leading-snug">
              <Em text={hero.statement} />
            </p>
            <p className="mt-4 text-lg leading-relaxed text-foreground/85">{hero.subtitle}</p>
          </div>
          <div className="enter-fade mt-9 flex flex-wrap gap-4 [--enter-delay:0.65s]">
            <PillLink href="#projektit" tone="peach">
              {hero.primaryCta}
            </PillLink>
            <PillLink href="#minusta" tone="ghost-teal">
              {hero.secondaryCta}
            </PillLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="minusta" className="relative scroll-mt-16 overflow-hidden">
      <SectionNumber n="01" className="-right-4 top-6 sm:right-6" />
      <div
        className={cn(
          container,
          "relative grid items-center gap-16 py-20 sm:py-28 md:grid-cols-[1.15fr_0.85fr]",
        )}
      >
        <Reveal>
          <p className="label-caps">{about.label}</p>
          <h2 className="mt-5 whitespace-pre-line text-[clamp(2.5rem,6.2vw,4.75rem)] font-bold leading-[1.02]">
            <Em text={about.heading} />
          </h2>
          <div className="mt-9 max-w-xl space-y-5 text-lg leading-relaxed">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>
                <Em text={paragraph} />
              </p>
            ))}
            <p
              lang="en"
              className="border-l-2 border-sage pl-5 font-serif italic text-muted-foreground"
            >
              {about.english}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="relative mx-auto w-full max-w-sm md:mt-24">
          <Blob className="absolute -right-10 -top-12 w-[85%] text-peach/45" />
          <Blob className="absolute -bottom-12 -left-12 w-[70%] rotate-90 text-sage/30" />
          <img
            src={portraitSrc}
            alt={about.photoAlt}
            loading="lazy"
            width={800}
            height={1000}
            className="blob-photo relative aspect-[4/5] w-full bg-card object-cover"
          />
          <div className="absolute -bottom-4 right-0 rotate-[-6deg] rounded-full bg-peach px-5 py-3 font-serif text-lg font-semibold text-accent-foreground shadow-soft sm:-right-5">
            {about.badge}
          </div>
        </Reveal>

        {/* Second row, under the story: the photo stays beside the original text. */}
        <Reveal className="md:col-start-1">
          <h3 className="text-3xl font-semibold leading-tight">{about.approach.heading}</h3>
          <div className="mt-6 max-w-xl space-y-5 text-lg leading-relaxed">
            {about.approach.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Process() {
  const copy = sectionCopy.process;
  return (
    <section id="tyotapa" className="relative scroll-mt-16">
      <div className={cn(container, "relative pb-8 pt-4 sm:pb-12")}>
        <SectionHeading label={copy.label} title={copy.title} />
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <Reveal as="li" key={step.n} delay={i * 0.1} className="border-t-2 border-sage/50 pt-6">
              <span aria-hidden="true" className="font-serif text-4xl italic text-peach">
                {step.n}
              </span>
              <h3 className="mt-3 text-2xl font-semibold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Skills() {
  const copy = sectionCopy.skills;
  return (
    <div>
      <Wave className="-mb-px text-card" />
      <section id="taidot" className="relative scroll-mt-16 overflow-hidden bg-card">
        <SectionNumber n="03" className="-left-3 top-0 sm:left-4" />
        <div className={cn(container, "relative py-16 sm:py-24")}>
          <SectionHeading label={copy.label} title={copy.title} intro={copy.intro} />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {skillGroups.map((group, i) => (
              <Reveal
                key={group.title}
                delay={i * 0.1}
                className={cn("flex", skillGroups.length % 2 === 1 && "sm:last:col-span-2")}
              >
                <div className="card-soft w-full bg-background p-8">
                  <h3 className="text-2xl font-semibold">{group.title}</h3>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className={cn(
                          "rounded-full px-4 py-1.5 text-sm font-medium transition-[scale,background-color] duration-150 ease-in-out motion-safe:hover:scale-105",
                          group.tone === "peach"
                            ? "bg-peach/50 hover:bg-peach/65"
                            : "bg-sage/40 hover:bg-sage/55",
                        )}
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      {/* No bottom wave: the Polku section continues on the same card background. */}
    </div>
  );
}

export function Timeline() {
  const copy = sectionCopy.timeline;
  return (
    <div>
      <section id="polku" className="relative scroll-mt-16 overflow-hidden bg-card">
        <SectionNumber n="04" className="-right-4 top-0 sm:right-6" />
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
            <ul className="mt-8 flex gap-6 text-sm font-medium">
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="size-3 rounded-full bg-peach" />
                {copy.education}
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="size-3 rounded-full bg-sage" />
                {copy.work}
              </li>
            </ul>
          </Reveal>
          <ol className="relative border-l-2 border-sage/50 pl-8">
            {timeline.map((item) => (
              <Reveal as="li" key={item.title} className="relative pb-7 last:pb-0">
                <span
                  aria-hidden="true"
                  className={cn(
                    "dot-pulse absolute -left-[2.6rem] top-7 size-5 rounded-full ring-4 ring-card",
                    item.kind === "education" ? "bg-peach" : "bg-sage",
                  )}
                />
                <div className="card-soft card-lift bg-background p-7">
                  <p className="label-caps">{item.period}</p>
                  <h3 className="mt-2 text-2xl font-semibold">{item.title}</h3>
                  <p className="font-medium text-muted-foreground">{item.subtitle}</p>
                  {item.text ? <p className="mt-3 leading-relaxed">{item.text}</p> : null}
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

export function Projects() {
  const copy = sectionCopy.projects;
  return (
    <section id="projektit" className="relative scroll-mt-16 overflow-hidden">
      <SectionNumber n="02" className="-left-3 top-4 sm:left-4" />
      <div className={cn(container, "relative py-16 sm:py-24")}>
        <SectionHeading label={copy.label} title={copy.title} intro={copy.intro} />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal
              as="li"
              key={project.title}
              delay={i * 0.1}
              className={cn("flex", projects.length % 2 === 1 && "sm:last:col-span-2")}
            >
              <div className="group card-soft card-lift flex w-full flex-col overflow-hidden bg-card">
                <div
                  className={cn(
                    "h-2.5 transition-[filter] duration-[250ms] ease-in-out group-hover:brightness-110 group-hover:saturate-125",
                    i % 2 === 0 ? "bg-peach" : "bg-sage",
                  )}
                />
                <div className="flex flex-1 flex-col p-8">
                  <p className="label-caps">{project.kind}</p>
                  <h3 className="mt-2 text-3xl font-semibold">{project.title}</h3>
                  <p className="mt-3 max-w-2xl flex-1 leading-relaxed">{project.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li key={tag} className="rounded-full bg-background px-3 py-1 text-sm">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  {project.href || project.detailHref ? (
                    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                      {project.detailHref ? (
                        <Link
                          to={project.detailHref}
                          className="link-peach inline-flex items-center gap-1 font-medium text-forest"
                        >
                          {copy.readMore}
                          <span className="sr-only">: {project.title}</span>
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                      ) : null}
                      {project.href ? (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noreferrer"
                          className="link-peach inline-flex items-center gap-1 font-medium text-forest"
                        >
                          {copy.open} {project.title}{" "}
                          <ArrowUpRight className="size-4 transition-transform duration-[250ms] ease-in-out motion-safe:group-hover:translate-x-1" />
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Contact() {
  const copy = sectionCopy.contact;
  return (
    <div>
      <Wave className="-mb-px text-card" />
      <section id="yhteys" className="relative scroll-mt-16 overflow-hidden bg-card">
        <SectionNumber n="05" className="-right-4 top-0 sm:right-6" />
        <div className={cn(container, "relative py-16 sm:py-24")}>
          <Reveal>
            <p className="label-caps">{copy.label}</p>
            {/* Smaller than the old one-word title so the long question fits on phones. */}
            <h2 className="mt-4 max-w-5xl text-[clamp(2.5rem,8vw,6rem)] font-black leading-[0.95]">
              {copy.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 max-w-xl lg:ml-[42%]">
            <div className="space-y-5 text-lg leading-relaxed">
              {copy.paragraphs.map((paragraph) => (
                <p key={paragraph}>
                  <Em text={paragraph} />
                </p>
              ))}
            </div>
            <div className="mt-9 flex flex-wrap gap-4">
              <PillLink href={`mailto:${contact.email}`} tone="peach">
                {copy.emailButton}
              </PillLink>
              <PillLink href={contact.linkedin} tone="ghost-teal" external>
                <LinkedinIcon className="size-5" /> LinkedIn
              </PillLink>
              <PillLink href={contact.github} tone="ghost" external>
                <GithubIcon className="size-5" /> GitHub
              </PillLink>
            </div>
            <p className="mt-8 break-words text-muted-foreground">
              {copy.location} · {contact.email}
            </p>
          </Reveal>
        </div>
        <footer
          className={cn(container, "border-t border-border py-6 text-sm text-muted-foreground")}
        >
          {copy.footer}
        </footer>
      </section>
    </div>
  );
}
