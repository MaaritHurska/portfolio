import { createFileRoute } from "@tanstack/react-router";

import { minusta } from "@/components/portfolio/content";
import { Blob, Wave } from "@/components/portfolio/decor";
import { Reveal } from "@/components/portfolio/motion";
import { BackLink, DetailFooter, DetailPage } from "@/components/portfolio/project-detail";
import { Em, SectionHeading, container } from "@/components/portfolio/sections";
import { cn } from "@/lib/utils";

const { title, description } = minusta.meta;

export const Route = createFileRoute("/minusta")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MinustaPage,
});

function MinustaPage() {
  const { intro, path, team, hobbies, paintings, back } = minusta;
  return (
    <DetailPage back={back} backHash="">
      <main className="text-lg leading-relaxed">
        <section className="relative overflow-hidden">
          <Blob className="float-up pointer-events-none absolute right-[-20%] top-[-10%] w-[min(46rem,110vw)] text-sage/15" />
          <div className={cn(container, "relative pb-16 pt-14 sm:pb-24 sm:pt-24")}>
            <BackLink label={back} hash="" className="enter-fade sm:hidden" />
            <p className="label-caps enter-fade mt-8 [--enter-delay:0.1s] sm:mt-0">
              {minusta.label}
            </p>
            <h1 className="enter-left mt-5 max-w-4xl text-[clamp(2.5rem,7vw,5.5rem)] font-black leading-[1] [--enter-delay:0.2s]">
              <Em text={minusta.title} />
            </h1>
            <p className="enter-fade mt-10 max-w-2xl text-xl leading-relaxed [--enter-delay:0.35s] sm:text-2xl sm:leading-relaxed">
              {intro.lead}
            </p>
            <div className="mt-12">
              <Columns paragraphs={intro.paragraphs} />
            </div>
          </div>
        </section>

        {/* Same look as the home page "Polku" timeline, without dates or titles. */}
        <Wave className="-mb-px text-card" />
        <section className="bg-card">
          <div className={cn(container, "grid gap-12 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]")}>
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="text-4xl font-bold leading-[1.02] sm:text-5xl lg:text-6xl">
                <Em text={path.title} />
              </h2>
            </Reveal>
            <ol className="relative border-l-2 border-sage/50 pl-8">
              {path.steps.map((step, i) => (
                <Reveal as="li" key={step.text} className="relative pb-7 last:pb-0">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "dot-pulse absolute -left-[2.6rem] top-7 size-5 rounded-full ring-4 ring-card",
                      i % 2 === 0 ? "bg-peach" : "bg-sage",
                    )}
                  />
                  <div
                    className={cn(
                      "card-soft card-lift overflow-hidden bg-background",
                      step.highlight && "border-t-4 border-peach",
                    )}
                  >
                    <p className={cn("p-7", step.highlight && "text-xl leading-relaxed")}>
                      <Em text={step.text} />
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
        <Wave flip className="-mt-px text-card" />

        <section className={cn(container, "py-16 sm:py-24")}>
          <SectionHeading label={minusta.label} title={team.title} />
          <Reveal className="mt-10 max-w-2xl">
            <p>{team.intro}</p>
          </Reveal>
          <LabeledList items={team.items} />
          <Reveal className="mt-12 max-w-2xl">
            <p className="text-xl leading-relaxed">{team.closing}</p>
          </Reveal>
        </section>

        <section className={cn(container, "pb-16 sm:pb-24")}>
          <SectionHeading label={minusta.label} title={hobbies.title} />
          <LabeledList items={hobbies.items} />
          {/* Widths follow the proportions, so uncropped paintings end up equally tall. */}
          <div className="mt-14 flex flex-col gap-6 sm:flex-row">
            {paintings.map(({ src, alt, width, height }, i) => (
              <div key={src} className="min-w-0 sm:basis-0" style={{ flexGrow: width / height }}>
                <Reveal delay={i * 0.1}>
                  <img
                    src={src}
                    alt={alt}
                    width={width}
                    height={height}
                    loading="lazy"
                    className="h-auto w-full rounded-2xl shadow-soft"
                  />
                </Reveal>
              </div>
            ))}
          </div>
        </section>
      </main>
      <DetailFooter back={back} backHash="" />
    </DetailPage>
  );
}

/** Paragraphs side by side on wide screens, stacked in reading order on phones. */
function Columns({ paragraphs }: { paragraphs: readonly string[] }) {
  return (
    <div className="grid gap-x-16 gap-y-6 md:grid-cols-2">
      {paragraphs.map((paragraph, i) => (
        <Reveal key={paragraph} delay={i * 0.1} className="max-w-xl">
          <p>{paragraph}</p>
        </Reveal>
      ))}
    </div>
  );
}

/** Short labelled points in three columns, stacked on phones. */
function LabeledList({ items }: { items: readonly { label: string; text: string }[] }) {
  return (
    <ul className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
      {items.map((item, i) => (
        <Reveal as="li" key={item.label} delay={i * 0.1} className="border-t-2 border-sage/50 pt-6">
          <h3 className="text-2xl font-semibold">{item.label}</h3>
          <p className="mt-2">{item.text}</p>
        </Reveal>
      ))}
    </ul>
  );
}
