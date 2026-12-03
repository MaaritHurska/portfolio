import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches the Kindgarden World project page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/kindgarden").at(-1)?.routeId).toBe("/kindgarden");
    expect(router.matchRoutes("/kindgarden/").at(-1)?.routeId).toBe("/kindgarden");
  });

  it("matches the Revansklubben project page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/revansklubben").at(-1)?.routeId).toBe("/revansklubben");
  });

  it("matches the portfolio project page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/portfolio").at(-1)?.routeId).toBe("/portfolio");
  });

  it("matches the WOW! Siivous project page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/wowsiivous").at(-1)?.routeId).toBe("/wowsiivous");
  });

  it("matches the AI agent project page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/ai-agentti").at(-1)?.routeId).toBe("/ai-agentti");
  });
});
