# Planning Document

> Complete this document **before writing any code**. This is part of the evaluation.
> Your intent here will be compared against what you actually built in `docs/architecture.md`.

---

## Tech Stack

**Framework / Language:**
- Next.js (React, TypeScript)
- Tailwind CSS
> Why did you choose this stack?
- Next.js enables fast full-stack development with built-in API routes, making it ideal for a time-constrained hackathon. It supports server-side and client-side rendering, which helps with performance and flexibility. Tailwind allows rapid UI development with consistent styling.
**Key Libraries:**
- Chart.js / Recharts (data visualization)
- Leaflet (interactive maps)
- Axios / Fetch API (data fetching)
**AI Provider:**
- OpenAI API
> Which AI provider are you using and why?
- OpenAI provides reliable and fast responses with strong support for structured prompting. It allows easy integration of external data context, which is critical for grounding responses in real-time API data.
---

## Phases & Priorities

> How are you breaking the time before the April 12 deadline into phases? What are you building first and why?

| Phase | Target Dates | Goals|
|-------|-------------|-------|
| 1     |  04/07/2026 | Finalize planning, set up project, define architecture, create base layout     |
| 2     |  04/08/2026 | Build Market Overview tab and integrate EIA API      |
| 3     |  04/09/2026 | Implement Project Economics calculator (client-side logic)    |
| 4     |  04/10/2026 | Add AI Research Assistant and Geographic Map      |
| 5     |  04/11/2026 | Polish UI, deploy, finalize documentation, record walkthrough      |

---

## What I'll Cut If Time Is Short

> Be honest. What's the first thing you'd drop, and what's the last?
* First to cut:
    * Advanced UI polish and animations
    * Supporting both solar and wind (focus only on solar)
* If needed:
    * Reduce complexity of map overlays
    * Limit AI features to core Q&A (skip advanced comparisons)
* Last to cut (must remain):
    * All Tier 1 tabs (Market, Calculator, AI, Map)
    * Basic cross-tab data flow
    * Deployment
---

## Open Questions / Risks

> Any uncertainties or technical risks you've identified upfront?
* API reliability and rate limits (EIA / NREL)
* Ensuring clean data normalization across sources
* Managing shared state across tabs without overcomplicating architecture
* Keeping AI responses grounded in real data instead of generic answers
* Time constraint for implementing financial calculations (IRR, NPV correctly)