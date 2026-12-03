# CTA Registry — Phase 2.2

## CTA Hierarchy

### Primary CTA
| Attribute | Value |
|-----------|-------|
| Label | Get Clarity |
| Destination | /contact |
| Treatment | Gold button, `btn-glow`, `rounded-full` |
| Locations | Header (desktop), MobileNav (mobile), FinalCta (homepage) |
| CRM | Lead created via submitLead() with source attribution |

### Secondary CTA
| Attribute | Value |
|-----------|-------|
| Label | Take the SCALE™ Assessment |
| Destination | /scale/assessment |
| Treatment | Outline/secondary button |
| Locations | HeroSection (modal preview), FinalCta (homepage) |
| CRM | Assessment lead with 9 custom fields |

### Contextual CTAs (Section-Appropriate)
| Label | Destination | Used In |
|-------|-------------|---------|
| Explore Operations | /services/operations | FourDisciplines |
| Explore Technology | /services/technology | FourDisciplines |
| Explore Communications | /services/communications | FourDisciplines |
| Explore Leadership | /services/leadership | FourDisciplines |

## CTA Standardization Rules
1. One primary CTA per section — never two equal-weight buttons.
2. "Get Clarity" is the only approved primary CTA label site-wide.
3. "Take the SCALE™ Assessment" is the only approved secondary CTA label.
4. No invented CTA phrases (e.g., "Book a Free Discovery Call" — removed in Phase 1).
5. All CTAs route to real pages — no broken destinations.
6. Analytics: `track.discoveryCallClick()` fires on primary CTA clicks.

## Verification
- Header CTA: ✅ Get Clarity → /contact
- MobileNav CTA: ✅ Get Clarity → /contact
- Hero primary: ✅ Get Clarity → /contact
- Hero secondary: ✅ Take the SCALE™ Assessment → modal
- FinalCta primary: ✅ Get Clarity → /contact
- FinalCta secondary: ✅ Take the SCALE™ Assessment → /scale/assessment
- FourDisciplines: ✅ Explore [Discipline] → /services/*
- No competing primary CTAs found in same section.