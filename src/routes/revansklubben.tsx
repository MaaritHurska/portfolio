import { createFileRoute } from "@tanstack/react-router";

import { revansklubben } from "@/components/portfolio/content";
import {
  DetailCards,
  DetailFooter,
  DetailHero,
  DetailIntro,
  DetailPage,
  DetailStats,
  DetailTimeline,
  TagRow,
} from "@/components/portfolio/project-detail";

const { title, description } = revansklubben.meta;

export const Route = createFileRoute("/revansklubben")({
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
  component: RevansklubbenPage,
});

function RevansklubbenPage() {
  const { hero, features, progress, ownWork, back } = revansklubben;
  return (
    <DetailPage back={back}>
      <main>
        <DetailHero
          label={hero.label}
          title={hero.title}
          subtitle={hero.subtitle}
          back={back}
          secondary={hero.webApp}
        >
          <TagRow label={hero.techLabel} tags={hero.tech} />
        </DetailHero>
        <DetailIntro
          n="01"
          intro={revansklubben.intro}
          label={features.label}
          title={features.title}
          text={features.text}
        />
        <DetailTimeline
          n="02"
          label={progress.label}
          title={progress.title}
          steps={progress.steps}
        />
        <DetailCards
          n="03"
          label={ownWork.label}
          title={ownWork.title}
          items={ownWork.items}
          columns={2}
        />
        <DetailStats
          label={revansklubben.statsLabel}
          stats={revansklubben.stats}
          note={revansklubben.statsNote}
        />
      </main>
      <DetailFooter cta={hero.webApp} back={back} />
    </DetailPage>
  );
}
