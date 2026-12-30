import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { whoWeHelp } from "@/components/layout/navData";

const source = (path: string) =>
  readFileSync(join(process.cwd(), path), "utf8");

describe("YMBS homepage conversion guardrails", () => {
  it("keeps the core story, disciplines, deliverables, SCALE and final CTA", () => {
    // Below-fold sections moved into a lazy chunk (HomeBelowFold) so the hero
    // LCP image is not blocked by their parse/hydrate cost. The guardrail still
    // asserts every section renders on the homepage — it just spans both files.
    const home =
      source("src/pages/Index.tsx") +
      source("src/components/home/HomeBelowFold.tsx");
    for (const component of [
      "HeroSection",
      "BusinessTransformationStory",
      "FourDisciplines",
      "WhoWeServe",
      "ProblemDiscovery",
      "HowWeWork",
      // Renamed to DeliverablesLibrary in Phase 2.4 — renders the full
      // deliverables library (superset of the former Deliverables section).
      "DeliverablesLibrary",
      "ScaleSection",
      "TeamSection",
      "FinalCta",
    ]) {
      expect(home).toContain("<" + component + " ");
    }
    expect(home).not.toContain("<SelfIdentification");
    expect(home).not.toContain("<CoreStatement");
    // EngagementModels is intentionally on the homepage per Phase 2.3
    // (flexible engagement model section).
  });

  it("uses all five canonical audiences with actionable destination links", () => {
    const component = source("src/components/home/WhoWeServe.tsx");
    expect(whoWeHelp).toHaveLength(5);
    expect(component).toContain("whoWeHelp.map");
    expect(component).toContain("to={audience.href}");
  });

  it("preserves a visitor's challenge while the second step unmounts", () => {
    const contact = source("src/pages/Contact.tsx");
    expect(contact).toContain('const [challenge, setChallenge] = useState("")');
    expect(contact).toContain("value={challenge}");
    expect(contact).toContain("onChange={(e) => setChallenge(e.target.value)}");
    // The inquiry message is now assembled from the discovery answers, with the
    // free-text challenge first. Assert the intent (challenge reaches the CRM
    // message) rather than the exact one-line formatting it used to have.
    expect(contact).toContain("const message = [");
    expect(contact).toContain("challenge.trim(),");
    expect(contact).toContain("const [contactDetails, setContactDetails]");
    for (const key of ["firstName", "lastName", "email", "phone", "company"]) {
      expect(contact).toContain("value={contactDetails." + key + "}");
    }
    expect(contact).toContain("[CRM_FIELDS.inquiryMessage]: message");
  });

  it("tracks submitted requests without falsely claiming a booked call", () => {
    const contact = source("src/pages/Contact.tsx");
    expect(contact).toContain("track.contactFormSubmitted");
    expect(contact).not.toContain("track.discoveryCallBooked");
    expect(contact).not.toContain("A copy of your request has been sent");
  });

  it("keeps client-facing labels accurate", () => {
    expect(source("src/components/layout/Header.tsx")).toContain("Help Center");
    expect(source("src/pages/ClientResults.tsx")).toContain(
      "Our Experience & Deliverables",
    );
    expect(source("src/components/TrustSignals.tsx")).not.toContain("<Star");
  });
});
