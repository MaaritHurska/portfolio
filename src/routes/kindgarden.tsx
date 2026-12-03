import { createFileRoute } from "@tanstack/react-router";

import { kindgarden } from "@/components/portfolio/content";
import { DetailLearnings, DetailRoles } from "@/components/portfolio/kindgarden";
import {
  DetailCards,
  DetailFooter,
  DetailHero,
  DetailIntro,
  DetailPage,
  DetailStats,
  DetailTimeline,
  MetaLines,
} from "@/components/portfolio/project-detail";

const { title, description } = kindgarden.meta;

export const Route = createFileRoute("/kindgarden")({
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
  component: KindgardenPage,
});

function KindgardenPage() {
  const { hero, background, progress, decisions } = kindgarden;
  return (
    <DetailPage back={kindgarden.back}>
      <main>
        <DetailHero
          label={hero.label}
          title={hero.title}
          subtitle={hero.subtitle}
          back={kindgarden.back}
          primary={hero.primary}
          secondary={hero.secondary}
        >
          <MetaLines lines={hero.meta} />
        </DetailHero>
        <DetailIntro
          n="01"
          intro={kindgarden.intro}
          label={background.label}
          title={background.title}
          text={background.text}
        />
        <DetailTimeline
          n="02"
          label={progress.label}
          title={progress.title}
          steps={progress.steps}
        />
        <DetailCards
          n="03"
          label={decisions.label}
          title={decisions.title}
          items={decisions.items}
        />
        <DetailRoles />
        <DetailLearnings />
        <DetailStats label={kindgarden.statsLabel} stats={kindgarden.stats} />
      </main>
      <DetailFooter cta={hero.primary} back={kindgarden.back} />
    </DetailPage>
  );
}
