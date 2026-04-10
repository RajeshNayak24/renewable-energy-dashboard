# Reflection

> **Fill this in before submission.**

## What I Built
- I built a **Renewable Energy Investment Dashboard** that combines market data, financial modeling, geographic context, and AI-assisted analysis into a single workflow.

<!-- List the tabs and features you completed. Be specific — mention what works and what doesn't. -->
### Key Features

- **Market Overview**
  - Integrated EIA API to fetch real electricity price data
  - Visualized trends using a line chart
  - Displayed key metrics (latest price, average, trend)

- **Project Economics Calculator**
  - User inputs: system size, capacity factor, installation cost, electricity rate
  - Outputs:
    - Annual energy production
    - Revenue
    - Total cost
    - NPV, IRR, Payback Period
  - Real-time recalculation based on input changes

- **Geographic Visualization**
  - Interactive map using Leaflet
  - Clickable locations (California, Texas, New York)
  - Selecting a location updates electricity rate → recalculates project economics

- **AI Research Assistant**
  - Integrated OpenAI API to provide investment insights
  - AI receives real project inputs and calculated metrics (IRR, NPV, etc.)
  - Provides contextual recommendations instead of generic responses
  - Includes a fallback mechanism to ensure reliability if API fails
  - Implemented as a floating modal for better UX

- **Cross-Tab Data Flow**
  - Centralized store connects:
    - Map → Calculator → AI
  - Example:
    - Clicking a map location updates electricity rate
    - Calculator recalculates results
    - AI uses updated values for analysis

- **UI/UX**
  - Dark-themed dashboard layout (grid-based, not stacked)
  - KPI cards, charts, calculator panel, and map arranged like a real SaaS dashboard
  - Modern AI chat UI with modal interaction
  - Consistent styling, hover effects, and formatted financial values

---


## What I'd Do Differently

<!-- With more time, what would you improve, fix, or add? -->
With more time, I would:

- **Use real geographic datasets**
  - Replace static locations with dynamic data (e.g., NREL or EIA regional datasets)
  - Add region-based filtering and overlays

- **Improve state management**
  - Replace the polling-based store sync with a more reactive approach (e.g., Zustand or Context API)
  - Reduce reliance on intervals for UI updates

- **Enhance financial modeling**
  - Add more detailed assumptions (degradation, financing, tax credits)
  - Support scenario comparison (multiple projects side-by-side)

- **Expand AI capabilities**
  - Add multi-turn conversation memory
  - Include structured outputs (e.g., bullet summaries, risk scoring)
  - Allow exporting AI-generated reports

- **UI/UX enhancements**
  - Add animations and transitions
  - Introduce loading skeletons
  - Improve mobile responsiveness

---

## AI Tools Used

<!-- Which AI coding tools did you use (Claude, Copilot, Cursor, etc.) and how did they help?
Be specific — e.g. "Used Claude to scaffold the financial calculations and debug the IRR formula." -->
I used AI tools extensively throughout the development process:

- **Copilot**
  - Helped design the overall architecture and break the problem into phases
  - Assisted in building and debugging:
    - financial calculations (NPV, IRR, payback)
    - API integration
    - React component structure
  - Provided guidance on UI improvements and dashboard layout
  - Helped identify and fix architectural issues (e.g., frontend → backend data flow for AI)

- **AI-assisted iteration**
  - Used AI to quickly prototype components and refine them step by step
  - Leveraged AI for debugging runtime issues (Leaflet SSR, OpenAI quota handling, state sync)

Overall, AI significantly accelerated development, especially for:
- structuring the application
- resolving integration issues
- improving UI/UX decisions

However, I made conscious decisions on:
- architecture
- tradeoffs
- feature prioritization

to ensure the final product was coherent and aligned with the problem statement.