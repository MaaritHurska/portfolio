import { createFileRoute } from "@tanstack/react-router";

import { wowSiivous } from "@/components/portfolio/content";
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

const { title, description } = wowSiivous.meta;

export const Route = createFileRoute("/wowsiivous")({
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
  component: WowSiivousPage,
});

function WowSiivousPage() {
  const { hero, progress, ownWork, back } = wowSiivous;
  return (
    <DetailPage back={back}>
      <main>
        <DetailHero
          label={hero.label}
          title={hero.title}
          subtitle={hero.subtitle}
          back={back}
          secondary={hero.site}
        >
          <TagRow label={hero.techLabel} tags={hero.tech} />
        </DetailHero>
        <DetailIntro n="01" intro={wowSiivous.intro} />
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
        <DetailStats label={wowSiivous.statsLabel} stats={wowSiivous.stats} />
      </main>
      <DetailFooter cta={hero.site} back={back} />
    </DetailPage>
  );
}
