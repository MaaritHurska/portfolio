// Sections only the Kindgarden World page has; shared pieces live in project-detail.tsx.
import { cn } from "@/lib/utils";

import { kindgarden } from "./content";
import { Reveal } from "./motion";
import { Em, SectionHeading, SectionNumber, container } from "./sections";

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
