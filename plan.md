# Plan: Real URL Shortener with Monetization (Frontend Prototype)

This plan outlines the creation of a URL shortener application with a gatekeeper password system, advertisement placeholders, and a dashboard for tracking. **Note: As per session constraints, there is no backend/Supabase; data will be persisted via `localStorage`.**

## Scope Summary
- **Gatekeeper Page:** A mandatory password entry page with a "5-attempt lockout" policy.
- **URL Shortener Dashboard:** A tool for the user to create shortened links.
- **Shortened Link Landing Page:** The page users see when clicking a shortened link, featuring "Ads" and a "Continue" button.
- **Finance/Withdrawal Dashboard:** A page displaying earnings (simulated) and the Binance ID provided by the user.
- **Security:** IP-based blocking logic (simulated using `localStorage`).

## Non-Goals
- Real server-side IP blocking (limited to client-side detection).
- Actual ad network integration (will use placeholders).
- Real payment processing (simulated).

## Assumptions & Open Questions
- **Password:** The default password will be set to `YOUTUBER2024`.
- **IP Blocking:** Since there is no backend, "IP blocking" will be simulated by storing a flag in `localStorage`. If the user clears their browser data, they can try again.

## Affected Areas
- **Frontend:** New pages (Home, Login, Dashboard, Link-Gate, Finance).
- **State Management:** `localStorage` for links and block status.

## Ordered Phases

### Phase 1: Security & Gatekeeper
- Create a `SecurityGate` component.
- Implement the "5 attempts = block" logic.
- Set password to `YOUTUBER2024`.
- **Owner:** `frontend_engineer`

### Phase 2: Link Shortener Dashboard
- UI for inputting a long URL and generating a "shortened" path.
- List of existing links.
- Store data in `localStorage`.
- **Owner:** `frontend_engineer`

### Phase 3: The "Ad" Landing Page
- A page that intercepts the shortened link.
- Display "Hidden" and "Visible" ad placeholders.
- A countdown timer (e.g., 5 seconds) before the "Skip Ad / Continue" button appears.
- **Owner:** `frontend_engineer`

### Phase 4: Finance & Binance Integration
- Display the Binance ID: `1210098577` and Name: `User-db212`.
- Show a "Total Earnings" counter that increments (simulated) when links are visited.
- **Owner:** `frontend_engineer`

### Phase 5: Routing & Polish
- Set up `react-router-dom` for navigation.
- Apply RTL/Arabic support for the UI.
- **Owner:** `frontend_engineer`

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the entire multi-page application as it is primarily UI and local state.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4, 5
- **Scope:** 
    - Install `react-router-dom` and `lucide-react`.
    - Create a router with paths: `/` (Gatekeeper), `/dashboard` (Admin), `/finance` (Earnings), `/s/:id` (Short link landing).
    - **Password Logic:** In `/`, require password `YOUTUBER2024`. If failed 5 times, set `isBlocked: true` in localStorage and show a "Banned" screen.
    - **Shortener:** In `/dashboard`, allow creating objects `{id, originalUrl, clicks}`.
    - **Landing Page:** In `/s/:id`, show a 5-second timer surrounded by `div` boxes labeled "Advertisement". After timer, show "Get Link".
    - **Finance:** Show a static page with the Binance ID `1210098577` and Name `User-db212`.
- **Files:** `src/App.tsx`, `src/components/*`
- **Depends on:** none
- **Acceptance criteria:** 
    - User cannot access dashboard without password.
    - 5 wrong passwords blocks the user.
    - "Shortened" links lead to an ad-filled page with a timer.
    - Finance page correctly shows Binance details.
