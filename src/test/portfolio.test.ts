import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  PORTFOLIO_PROJECTS,
  REMOVED_UNVERIFIED_CLAIMS,
  getListedProjects,
  getPublicListing,
  getPublicProject,
  getPublicProjects,
  getPublishedProjectPaths,
  getPublishedProjects,
  toPublicProject,
} from "@/lib/portfolio";
import { validPageRoutes } from "@/lib/routes";

/**
 * Guards the portfolio publication model.
 *
 * The previous /portfolio page hard-coded invented performance claims and
 * linked every card to a private preview URL. These tests make that class of
 * regression impossible to reintroduce silently:
 *
 *  - Only `published` projects may reach a component, and only through
 *    `toPublicProject()`, which strips private fields.
 *  - Every published project must be a real route in the registry, the edge
 *    middleware, the worker and the sitemap.
 *  - Nothing unpublished may appear in the sitemap.
 *  - The removed claims must stay removed.
 */

const read = (p: string) => readFileSync(resolve(process.cwd(), p), "utf8");

const PRIVATE_FIELDS = [
  "previewUrl",
  "highLevelLocationId",
  "aiStudioProjectId",
] as const;

describe("portfolio registry integrity", () => {
  it("has unique slugs", () => {
    const slugs = PORTFOLIO_PROJECTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("classifies every project with a known engagement type", () => {
    const allowed = new Set([
      "client-engagement",
      "active-development",
      "internal-product",
      "prospect",
      "demonstration-build",
      "unclassified",
    ]);
    for (const p of PORTFOLIO_PROJECTS) {
      expect(allowed.has(p.engagementType), p.slug).toBe(true);
    }
  });

  it("never labels an unclassified project as a client engagement", () => {
    for (const p of PORTFOLIO_PROJECTS) {
      if (p.engagementType === "unclassified") {
        expect(p.publicationStatus, p.slug).not.toBe("published");
      }
    }
  });

  it("records an audit date on every project", () => {
    for (const p of PORTFOLIO_PROJECTS) {
      expect(p.lastAuditDate, p.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});

describe("published projects", () => {
  const published = getPublishedProjects();

  it("exist", () => {
    expect(published.length).toBeGreaterThan(0);
  });

  it("carry the content a detail page needs", () => {
    for (const p of published) {
      expect(p.challenge, `${p.slug} challenge`).toBeTruthy();
      expect(p.scope, `${p.slug} scope`).toBeTruthy();
      expect(p.deliverables?.length, `${p.slug} deliverables`).toBeGreaterThan(
        0,
      );
      expect(
        p.relatedServices?.length,
        `${p.slug} related services`,
      ).toBeGreaterThan(0);
    }
  });

  it("give every measurement a source and a date", () => {
    for (const p of published) {
      for (const m of p.measurements ?? []) {
        expect(m.source, `${p.slug} / ${m.label}`).toBeTruthy();
        expect(m.measuredAt, `${p.slug} / ${m.label}`).toMatch(
          /^\d{4}(-\d{2})?(-\d{2})?$/,
        );
      }
    }
  });

  it("never publish an unapproved testimonial", () => {
    for (const p of published) {
      if (p.testimonial) {
        expect(p.testimonial.approved, p.slug).toBe(true);
      }
    }
  });

  it("only publish outcomes that exist", () => {
    for (const p of published) {
      for (const outcome of p.outcomes ?? []) {
        expect(outcome.trim().length, p.slug).toBeGreaterThan(0);
      }
    }
  });
});

describe("public projection", () => {
  it("returns null for anything not published", () => {
    for (const p of PORTFOLIO_PROJECTS) {
      if (p.publicationStatus === "published") continue;
      expect(toPublicProject(p), p.slug).toBeNull();
    }
  });

  it("strips every private field", () => {
    const publicProjects = getPublicProjects();
    expect(publicProjects.length).toBeGreaterThan(0);
    for (const p of publicProjects) {
      for (const field of PRIVATE_FIELDS) {
        expect(
          p as unknown as Record<string, unknown>,
          `${p.slug} ${field}`,
        ).not.toHaveProperty(field);
      }
    }
  });

  it("never exposes a preview host", () => {
    const serialized = JSON.stringify(getPublicProjects());
    expect(serialized).not.toContain("vibepreview");
  });

  it("never exposes internal account identifiers", () => {
    const serialized = JSON.stringify(getPublicProjects());
    expect(serialized).not.toMatch(/Qox9LgP4rnP1Zvis428l/);
  });

  it("returns null for an unknown slug", () => {
    expect(getPublicProject("does-not-exist")).toBeNull();
  });

  it("returns the project for a published slug", () => {
    for (const slug of getPublishedProjects().map((p) => p.slug)) {
      expect(getPublicProject(slug)?.slug).toBe(slug);
    }
  });
});

describe("public listing", () => {
  const listing = getPublicListing();

  it("includes the published project", () => {
    for (const p of getPublishedProjects()) {
      expect(listing.map((l) => l.slug)).toContain(p.slug);
    }
  });

  it("excludes drafts and internal-only projects", () => {
    const hidden = PORTFOLIO_PROJECTS.filter(
      (p) =>
        p.publicationStatus === "draft" ||
        p.publicationStatus === "internal-only",
    ).map((p) => p.slug);
    for (const slug of hidden) {
      expect(listing.map((l) => l.slug)).not.toContain(slug);
    }
  });

  it("carries no metrics, links or preview URLs", () => {
    for (const item of listing) {
      const record = item as unknown as Record<string, unknown>;
      expect(record).not.toHaveProperty("previewUrl");
      expect(record).not.toHaveProperty("liveUrl");
      expect(record).not.toHaveProperty("measurements");
      expect(record).not.toHaveProperty("outcomes");
    }
  });

  it("only lists projects that are actually deployed somewhere", () => {
    for (const item of listing) {
      expect(item.deploymentStatus).not.toBe("none");
    }
  });
});

describe("published routes are registered everywhere", () => {
  const paths = getPublishedProjectPaths();

  it("exist", () => {
    expect(paths.length).toBeGreaterThan(0);
  });

  it("are in the authoritative route registry", () => {
    for (const path of paths) {
      expect(validPageRoutes).toContain(path);
    }
  });

  it("are wired in App.tsx", () => {
    const app = read("src/App.tsx");
    for (const path of paths) {
      expect(app, path).toContain(`path="${path}"`);
    }
  });

  it("are in the edge middleware and the worker", () => {
    const middleware = read("functions/_middleware.ts");
    const worker = read("cloudflare/edge-routing-worker.js");
    for (const path of paths) {
      expect(middleware, path).toContain(`"${path}"`);
      expect(worker, path).toContain(`"${path}"`);
    }
  });

  it("are in the sitemap", () => {
    const sitemap = read("public/sitemap.xml");
    for (const path of paths) {
      expect(sitemap, path).toContain(`<loc>https://ymbs.pro${path}</loc>`);
    }
  });

  it("keeps unpublished projects out of the sitemap", () => {
    const sitemap = read("public/sitemap.xml");
    for (const p of PORTFOLIO_PROJECTS) {
      if (p.publicationStatus === "published") continue;
      expect(sitemap, p.slug).not.toContain(`/portfolio/${p.slug}<`);
    }
  });
});

describe("the portfolio page renders only governed data", () => {
  const page = read("src/pages/Portfolio.tsx");

  it("reads from the public listing selector, not the raw registry", () => {
    expect(page).toContain("getPublicListing");
    expect(page).not.toContain("PORTFOLIO_PROJECTS");
  });

  it("does not hard-code a preview host", () => {
    expect(page).not.toContain("vibepreview");
  });

  it("does not hard-code a percentage result claim", () => {
    expect(page).not.toMatch(/\+\d+%\s/);
  });

  it("states how publication works", () => {
    expect(page).toContain("How this portfolio is published");
  });
});

describe("removed unverified claims stay removed", () => {
  it("records the audit trail", () => {
    expect(REMOVED_UNVERIFIED_CLAIMS.length).toBeGreaterThanOrEqual(10);
    for (const entry of REMOVED_UNVERIFIED_CLAIMS) {
      expect(entry.project).toBeTruthy();
      expect(entry.claim).toBeTruthy();
      expect(entry.reason).toBeTruthy();
    }
  });

  it("does not re-publish any of them on the portfolio page", () => {
    const page = read("src/pages/Portfolio.tsx");
    for (const entry of REMOVED_UNVERIFIED_CLAIMS) {
      expect(page, entry.claim).not.toContain(entry.claim);
    }
  });

  it("does not re-publish any of them in the registry", () => {
    const serialized = JSON.stringify(PORTFOLIO_PROJECTS);
    for (const entry of REMOVED_UNVERIFIED_CLAIMS) {
      expect(serialized, entry.claim).not.toContain(entry.claim);
    }
  });
});
