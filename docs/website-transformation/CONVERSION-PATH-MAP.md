# Conversion Path Map — Phase 2.1

## Primary Conversion Paths

### Path A: SCALE™ Assessment Journey
```
Homepage Hero → "Take the SCALE™ Assessment" (modal preview)
  → /scale/assessment (26-question assessment)
  → Lead capture (name, email, organization)
  → CRM submission with 9 custom fields (scores + answers)
  → /assessments/results (scorecard + recommendations)
  → "Get Clarity" → /contact
```

### Path B: Direct Contact Journey
```
Homepage Hero → "Get Clarity"
  → /contact (multi-step form)
  → CRM submission with attribution
  → Success state
```

### Path C: Problem Discovery Journey
```
Homepage → "What's holding your organization back?" section
  → Select a problem (e.g., "Technology isn't working together")
  → Routes to relevant service/assessment page
  → Service page CTA → "Get Clarity" → /contact
```

### Path D: Discipline Exploration
```
Homepage → Four Disciplines cards
  → "Explore Operations/Technology/Communications/Leadership"
  → Service landing page
  → Cross-discipline section
  → CTA → "Get Clarity" → /contact
```

### Path E: Engagement Model
```
Homepage → AssessBuildLead section
  → Understand engagement stages
  → Ecosystem section (SCALE™, Elevation links)
  → Final CTA → "Get Clarity" or "Take the SCALE™ Assessment"
```

## CTA Placement Summary

| Location | Primary CTA | Secondary CTA |
|---|---|---|
| Hero | Get Clarity → /contact | Take the SCALE™ Assessment → modal |
| FourDisciplines | Explore [Discipline] → /services/* | — |
| AssessBuildLead | (informational) | — |
| ProblemDiscovery | (routes to services) | — |
| Ecosystem | Explore [Framework] → /scale, /elevation | — |
| FinalCta | Get Clarity → /contact | Take the SCALE™ Assessment → /scale/assessment |

## CRM Integration
- All forms use centralized `submitLead()` in `src/lib/crm.ts`
- Attribution captured via `buildAttributionPayload()`
- 9 SCALE™ custom fields registered and mapped
- Honeypot + throttle abuse prevention active
- No silent failures — success only after confirmed CRM response

## Analytics Events
- `track.discoveryCallClick(location)` — primary CTA clicks
- `track.assessmentStarted("SCALE")` — assessment entry
- `track.assessmentFunnelStep("SCALE", step)` — funnel progression
- `track.highIntentPageView("/", "Home")` — homepage view
- Scroll depth tracking via `initScrollDepthTracking("/")`
