import { createFileRoute } from "@tanstack/react-router";

import { kindgarden } from "@/components/portfolio/content";
import {
  DetailDecisions,
  DetailFooter,
  DetailHeader,
  DetailHero,
  DetailIntro,
  DetailLearnings,
  DetailRoles,
  DetailStats,
  DetailTimeline,
} from "@/components/portfolio/kindgarden";
import { CursorGlow } from "@/components/portfolio/motion";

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
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <noscript>
        <style
          dangerouslySetInnerHTML={{
            __html: ".reveal{opacity:1!important;transform:none!important}",
          }}
        />
      </noscript>
      <CursorGlow />
      <DetailHeader />
      <main>
        <DetailHero />
        <DetailIntro />
        <DetailTimeline />
        <DetailDecisions />
        <DetailRoles />
        <DetailLearnings />
        <DetailStats />
      </main>
      <DetailFooter />
    </div>
  );
}
