import {
  ArrowUpRight,
  Bot,
  Code2,
  Mail,
  MessagesSquare,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { ReactNode } from "react";

import portrait from "@/assets/maarit.jpg.asset.json";
import { cn } from "@/lib/utils";

import { aiPoints, contact, jobTitles, navLinks, projects, skillGroups, timeline } from "./content";
import { Blob, GardenIllustration, GithubIcon, LinkedinIcon, Sprout, Wave } from "./decor";
import { RotatingTitles } from "./rotating-titles";

const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

function SectionHeading({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="label-caps">{label}</p>
      <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">{title}</h2>
      {intro ? <p className="mt-4 text-lg text-muted-foreground">{intro}</p> : null}
    </div>
  );
}

function PillLink({
  href,
  tone,
  children,
  external = false,
}: {
  href: string;
  tone: "peach" | "forest" | "sage";
  children: ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-medium shadow-soft transition-transform duration-300 hover:-translate-y-0.5",
        tone === "peach" && "bg-peach text-accent-foreground",
        tone === "forest" && "bg-forest text-primary-foreground",
        tone === "sage" && "bg-sage text-secondary-foreground",
      )}
    >
      {children}
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className={cn(container, "flex h-16 items-center justify-between gap-4")}>
        <a href="#alku" className="flex min-w-0 items-center gap-2">
          <Sprout className="size-7 shrink-0" />
          <span className="truncate font-serif text-lg font-semibold text-forest">
            Maarit Hurskainen
          </span>
        </a>
        <nav aria-label="Päävalikko" className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="link-peach text-sm font-medium">
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#yhteys"
          className="shrink-0 rounded-full bg-peach px-4 py-2 text-sm font-medium text-accent-foreground transition-transform duration-300 hover:-translate-y-0.5"
        >
          Ota yhteyttä
        </a>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="alku" className="relative overflow-hidden">
      <Blob className="pointer-events-none absolute -left-32 -top-24 size-80 text-sage/15" />
      <div
        className={cn(
          container,
          "relative grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr]",
        )}
      >
        <div>
          <p className="label-caps">Hei, olen</p>
          <h1 className="mt-3 text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            Maarit Hurskainen
            <Sprout className="sway ml-3 size-10 align-baseline sm:size-12" />
          </h1>
          <div className="mt-6">
            <RotatingTitles titles={jobTitles} />
          </div>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-foreground/85">
            Koodaan, testaan ja rakennan — ja välillä teen muutakin.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <PillLink href="#projektit" tone="peach">
              Katso projektit
            </PillLink>
            <PillLink href="#minusta" tone="forest">
              Tutustu minuun
            </PillLink>
          </div>
        </div>
        <GardenIllustration className="mx-auto w-full max-w-sm lg:max-w-md" />
      </div>
    </section>
  );
}

export function About() {
  return (
    <div>
      <Wave className="-mb-px text-card" />
      <section id="minusta" className="scroll-mt-20 bg-card">
        <div className={cn(container, "grid items-center gap-12 py-14 sm:py-20 md:grid-cols-2")}>
          <div>
            <SectionHeading label="Minusta" title="Luova ihminen, joka sattuu koodaamaan" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed">
              <p>
                Olen vastavalmistunut ICT-alan osaaja Suomesta. Pidän siitä, kun asiat toimivat — ja
                siitä, kun saan selvittää, miksi ne eivät toimi. Teen IT-tukea, testiautomaatiota ja
                web-kehitystä, ja rakennan omia pelejä.
              </p>
              <p>
                Koodin ulkopuolella valokuvaan, maalaan akvarelleilla ja pelaan shakkia. Uskon, että
                sama uteliaisuus ja kärsivällisyys näkyy kaikessa mitä teen.
              </p>
              <p lang="en" className="border-l-2 border-peach pl-4 font-serif italic text-muted-foreground">
                In English: I'm a Finnish ICT graduate who codes, tests and builds — and paints,
                photographs and plays chess in between.
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <Blob className="absolute -right-12 -top-12 size-56 text-peach/40" />
            <Blob className="absolute -bottom-14 -left-14 size-64 text-sage/35" />
            <img
              src={portrait.url}
              alt="Maarit Hurskainen"
              loading="lazy"
              width={800}
              height={1000}
              className="card-soft relative aspect-[4/5] w-full bg-background object-cover"
            />
            <div className="absolute -bottom-5 -right-3 rotate-[-6deg] rounded-full bg-peach px-5 py-3 font-serif text-lg font-semibold text-accent-foreground shadow-soft sm:-right-6">
              Valmistunut 2026
            </div>
          </div>
        </div>
      </section>
      <Wave flip className="-mt-px text-card" />
    </div>
  );
}

export function Skills() {
  return (
    <section id="taidot" className="scroll-mt-20">
      <div className={cn(container, "py-14 sm:py-20")}>
        <SectionHeading
          label="Taidot"
          title="Mitä osaan"
          intro="Ei prosenttipalkkeja — vain asioita, joita oikeasti käytän."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title} className="card-soft bg-card p-7">
              <h3 className="text-xl font-semibold">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className={cn(
                      "rounded-full px-4 py-1.5 text-sm font-medium",
                      group.tone === "peach" ? "bg-peach/45" : "bg-sage/35",
                    )}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const aiIcons = {
  chat: MessagesSquare,
  code: Code2,
  bot: Bot,
  shield: ShieldCheck,
} as const;

export function AiHighlight() {
  return (
    <section aria-labelledby="ai-otsikko" className={cn(container, "pb-16 sm:pb-24")}>
      <div className="relative overflow-hidden rounded-[2rem] bg-sage p-8 text-secondary-foreground shadow-lift sm:p-12">
        <Blob className="pointer-events-none absolute -right-20 -top-24 size-80 text-background/20" />
        <div className="relative">
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em]">
            <Sparkles className="size-4" /> Tekoälyosaaminen
          </p>
          <h2 id="ai-otsikko" className="mt-2 max-w-2xl text-3xl font-semibold text-foreground sm:text-4xl">
            Tekoäly on työkalu — ei taikatemppu
          </h2>
          <p className="mt-4 max-w-2xl text-lg">
            Käytän tekoälyä käytännön työssä joka päivä. Tässä mitä se tarkoittaa minulle.
          </p>
          <ul className="mt-9 grid gap-5 sm:grid-cols-2">
            {aiPoints.map((point) => {
              const Icon = aiIcons[point.icon];
              return (
                <li key={point.title} className="flex gap-4 rounded-2xl bg-background/75 p-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-peach text-accent-foreground">
                    <Icon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold">{point.title}</h3>
                    <p className="mt-1 text-foreground/85">{point.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Timeline() {
  return (
    <div>
      <Wave className="-mb-px text-card" />
      <section id="polku" className="scroll-mt-20 bg-card">
        <div className={cn(container, "py-14 sm:py-20")}>
          <SectionHeading label="Polku" title="Opinnot ja kokemus" />
          <ol className="relative mt-10 max-w-3xl border-l-2 border-sage/50 pl-8 sm:ml-3">
            {timeline.map((item, i) => (
              <li key={item.title} className="relative pb-8 last:pb-0">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-[2.6rem] top-6 size-5 rounded-full ring-4 ring-card",
                    i % 2 === 0 ? "bg-peach" : "bg-sage",
                  )}
                />
                <div className="card-soft card-lift bg-background p-6">
                  <p className="label-caps">{item.period}</p>
                  <h3 className="mt-1 text-2xl font-semibold">{item.title}</h3>
                  <p className="font-medium text-muted-foreground">{item.subtitle}</p>
                  <p className="mt-3 leading-relaxed">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Wave flip className="-mt-px text-card" />
    </div>
  );
}

export function Projects() {
  return (
    <section id="projektit" className="scroll-mt-20">
      <div className={cn(container, "py-14 sm:py-20")}>
        <SectionHeading
          label="Projektit"
          title="Asioita, joita olen rakentanut"
          intro="Sovelluksia, pelejä ja verkkosivuja — osa työksi, osa ilosta."
        />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <li
              key={project.title}
              className="card-soft card-lift flex flex-col overflow-hidden bg-card"
            >
              <div className={cn("h-3", i % 2 === 0 ? "bg-peach" : "bg-sage")} />
              <div className="flex flex-1 flex-col p-7">
                <p className="label-caps">{project.kind}</p>
                <h3 className="mt-1 text-2xl font-semibold">{project.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed">{project.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li key={tag} className="rounded-full bg-background px-3 py-1 text-sm">
                      {tag}
                    </li>
                  ))}
                </ul>
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="link-peach mt-5 inline-flex items-center gap-1 self-start font-medium text-forest"
                  >
                    Avaa {project.title} <ArrowUpRight className="size-4" />
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <div>
      <Wave className="-mb-px text-card" />
      <section id="yhteys" className="scroll-mt-20 bg-card">
        <div className={cn(container, "py-14 text-center sm:py-20")}>
          <Sprout className="sway mx-auto size-12" />
          <p className="label-caps mt-4">Yhteys</p>
          <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">Jutellaanko?</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed">
            Etsitkö tekijää tiimiisi, onko sinulla idea tai haluatko vain vaihtaa ajatuksia
            shakista tai akvarelleista? Laita viestiä — vastaan mielelläni.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <PillLink href={`mailto:${contact.email}`} tone="peach">
              <Mail className="size-5" /> Sähköposti
            </PillLink>
            <PillLink href={contact.linkedin} tone="forest" external>
              <LinkedinIcon className="size-5" /> LinkedIn
            </PillLink>
            <PillLink href={contact.github} tone="sage" external>
              <GithubIcon className="size-5" /> GitHub
            </PillLink>
          </div>
        </div>
        <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
          © 2026 Maarit Hurskainen · Tehty käsin, teen ja kärsivällisyyden voimalla
        </footer>
      </section>
    </div>
  );
}
