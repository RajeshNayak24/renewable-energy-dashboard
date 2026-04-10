# Architecture Overview

> Fill this in **after building**, not before. This documents how your app was actually implemented.
> Compare this against your `planning/PLANNING.md` to reflect on where your plan changed and why.

---

## Final Tech Stack

<!-- What framework, language, and key libraries did you end up using?
Did anything change from your original plan in PLANNING.md? If so, why? -->
- **Framework / Language:** Next.js (App Router), TypeScript  
- **Styling:** Tailwind CSS  
- **Data Visualization:** Recharts  
- **Map:** Leaflet (react-leaflet)  
- **AI Integration:** OpenAI API (with fallback handling)  
- **Data Source:** EIA Open Data API 

### Changes from Plan

- Focused on a single reliable data source (EIA) instead of multiple APIs to reduce integration complexity
- Used a lightweight custom global store instead of a full state management library to prioritize speed and simplicity
- Added an AI fallback mechanism to ensure demo reliability 



## Folder Structure

<!-- Paste your actual src/ folder structure and briefly describe what each part does.
Example:
src/
├── components/     # Shared UI components
├── tabs/           # One folder per dashboard tab
├── hooks/          # Custom React hooks for data fetching
└── lib/            # API clients and calculation utilities
-->

## Folder Structure
src/
├── app/
│   ├── page.tsx              # Main dashboard (all sections)
│
├── components/
│   ├── dashboard/
│   │   └── MetricCard.tsx    # Market summary cards
│   │
│   ├── calculator/
│   │   ├── InputPanel.tsx    # User inputs for project parameters
│   │   └── ResultsPanel.tsx  # Displays calculated outputs
│   │
│   ├── ai/
│   │   └── AIChat.tsx        # AI assistant interface
|   |   └── AIChatModal.tsx   # Floating modal wrapper
│   │
│   ├── map/
│   │   └── MapView.tsx       # Geographic visualization
│
├── lib/
│   ├── store.ts              # Global shared state (core of data flow)
│   ├── calculations.ts       # Financial logic (IRR, NPV, payback)
│   └── api.ts                # External API integration (EIA)
│
├── pages/api/
│   └── ai.ts                 # AI backend endpoint

## Cross-Tab Data Flow

<!-- How does data actually move between tabs in your final implementation?
List at least 2 concrete examples with specifics — not just "tab 1 feeds tab 2" but how (shared state, context, URL params, etc.) -->
The application uses a **shared global store (`store.ts`)** to connect different parts of the system.

### Example 1: Map → Calculator
- User clicks a location on the map  
- `MapView.tsx` updates:
  - `store.location`
  - `store.electricityRate`
- `InputPanel.tsx` syncs with store values
- `calculateProject()` runs automatically
- `ResultsPanel.tsx` updates in real time  

- This connects geographic data directly to financial modeling.

---

### Example 2: Calculator → AI Assistant
- Calculator updates:
  - `store.inputs`
  - `store.results`
- `AIChat.tsx` sends these values to `/api/ai`
- AI generates responses using real project metrics  

- This ensures AI outputs are grounded in actual analysis, not generic responses.

---

## AI Integration Design

<!-- How did you integrate the AI feature?
- What context do you pass to the model?
- How do you handle the boundary between AI output and verified data?
- What prompt engineering decisions did you make? -->
### Context Injection
The AI receives:
- User question
- Project inputs (system size, cost, electricity rate)
- Calculated outputs (IRR, NPV, payback, revenue)

This enables **context-aware investment insights**.
---

### Prompt Engineering
The prompt instructs the model to:
- act as a renewable energy investment analyst  
- use provided data explicitly  
- give concise, actionable insights  

---

### Data Boundary (Important)
- Financial calculations are computed **client-side (trusted)**
- AI is used only for:
  - interpretation
  - explanation
  - recommendations  

- This ensures accuracy while leveraging AI effectively.

---

### Reliability Strategy
- If OpenAI API fails (quota or error):
  - fallback response is generated using real project data  
- Ensures the application never breaks during demo  

---

## What Changed From the Plan

<!-- Where did your implementation diverge from PLANNING.md and why?
This is not a penalty — honest reflection here is valued. -->
- Reduced API scope to focus on stability and speed
- Used static geographic data instead of live datasets to ensure reliable interaction
- Implemented polling-based state synchronization instead of complex state management libraries
- Enhanced AI integration with fallback handling to improve robustness
- Prioritized working features and clean UX over advanced but risky additions

These decisions were made to balance:
- time constraints  
- reliability  
- clarity of the final product