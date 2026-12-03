import { createFileRoute } from "@tanstack/react-router";

import { CursorGlow } from "@/components/portfolio/motion";
import {
  About,
  AiHighlight,
  Contact,
  Hero,
  Projects,
  SiteHeader,
  Skills,
  Timeline,
} from "@/components/portfolio/sections";

const title = "Maarit Hurskainen · AI-automaatio";
const description =
  "Alanvaihtaja, joka opettelee rakentamaan AI-automaatiota, josta on yritykselle oikeaa hyötyä. AI liike-elämässä -opinnot OAMKissa alkavat tammikuussa 2027.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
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
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <AiHighlight />
        <Timeline />
        <Contact />
      </main>
    </div>
  );
}
