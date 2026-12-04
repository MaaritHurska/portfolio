import { createFileRoute } from "@tanstack/react-router";

import { portfolioPage } from "@/components/portfolio/content";
import {
  DetailCards,
  DetailFooter,
  DetailHero,
  DetailIntro,
  DetailPage,
  DetailReflection,
  DetailStats,
  DetailTimeline,
  TagRow,
} from "@/components/portfolio/project-detail";

const { title, description } = portfolioPage.meta;

export const Route = createFileRoute("/portfolio")({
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
  component: PortfolioPage,
});

// The site itself is the demo, so this page has no external links.
function PortfolioPage() {
  const { hero, progress, ownWork, reflection, back } = portfolioPage;
  return (
    <DetailPage back={back}>
      <main>
        <DetailHero label={hero.label} title={hero.title} subtitle={hero.subtitle} back={back}>
          <TagRow label={hero.techLabel} tags={hero.tech} />
        </DetailHero>
        <DetailIntro n="01" intro={portfolioPage.intro} />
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
        <DetailStats label={portfolioPage.statsLabel} stats={portfolioPage.stats} />
        <DetailReflection title={reflection.title} paragraphs={reflection.paragraphs} />
      </main>
      <DetailFooter back={back} />
    </DetailPage>
  );
}
