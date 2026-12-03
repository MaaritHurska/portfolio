import { createFileRoute } from "@tanstack/react-router";

import { aiAgentti } from "@/components/portfolio/content";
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

const { title, description } = aiAgentti.meta;

export const Route = createFileRoute("/ai-agentti")({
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
  component: AiAgenttiPage,
});

// No public demo exists, so this page has no external links.
function AiAgenttiPage() {
  const { hero, work, ownWork, back } = aiAgentti;
  return (
    <DetailPage back={back}>
      <main>
        <DetailHero label={hero.label} title={hero.title} subtitle={hero.subtitle} back={back}>
          <TagRow label={hero.techLabel} tags={hero.tech} />
        </DetailHero>
        <DetailIntro n="01" intro={aiAgentti.intro} />
        <DetailTimeline n="02" label={work.label} title={work.title} steps={work.steps} />
        <DetailCards
          n="03"
          label={ownWork.label}
          title={ownWork.title}
          items={ownWork.items}
          columns={2}
        />
        <DetailStats label={aiAgentti.statsLabel} stats={aiAgentti.stats} />
      </main>
      <DetailFooter back={back} />
    </DetailPage>
  );
}
