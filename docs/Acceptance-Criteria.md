# Acceptance Criteria & Definition of Done Specification: TechGear Support Chat Widget

> **Project**: TechGear Customer Support AI Demonstration  
> **Subdomain**: `support.availlogic.com`  
> **Service**: Customer AI  
> **Document Version**: 1.0  
> **Status**: Approved QA Architecture Specification  
> **Author**: Senior QA Architect (`availlogic.com`)  

---

## 1. Executive Summary

This document specifies the deterministic Acceptance Criteria (AC) and Definition of Done (DoD) for all core features of the **TechGear Support Chat Widget**. Derived directly from `docs/PRD.md`, `docs/Architecture.md`, `docs/API_Spec.md`, and `docs/Screen-Specs.md`, these criteria define unambiguous conditions that must be met before any story or feature is marked complete.

---

## 2. Feature Acceptance Criteria

### 2.1 Feature 1: Topbar & Merchant Branding (FR-1, FR-2)

- **Feature Name**: Global Header Navigation & Brand Identity
- **Acceptance Conditions**:
  - [ ] Topbar displays AvailLogic logo on left, central title `"Support Chat Demo"`, and return link to `https://availlogic.com` on right.
  - [ ] Topbar contains zero marketing CTAs, sales popups, or lead capture forms (FR-1.2).
  - [ ] Scene Header renders TechGear logo, title `"TechGear Customer Support"`, tagline `"Premium electronics, delivered fast."`, and Teal-600 (`#0D9488`) branding accent.
- **Definition of Done (DoD)**:
  - Component unit tests pass cleanly in Vitest.
  - Visual layout verified against `docs/Visual-Guidelines.md` tokens.

---

### 2.2 Feature 2: Welcome Greeting & Quick Action Guidance (FR-3, BR-1)

- **Feature Name**: EU AI Act Compliant Welcome Greeting & Quick Actions
- **Acceptance Conditions**:
  - [ ] On initial page load, AI assistant automatically streams welcome greeting disclosing AI status (BR-1, EU AI Act Art. 50):
        > *"Hi! I'm TechGear's AI assistant. I can help you with order tracking, returns, product questions, and more. What can I help you with today?"*
  - [ ] Four pill-shaped quick action buttons render below welcome message: `[Check Order Status]`, `[Returns & Refunds]`, `[Product Questions]`, `[Contact Human Agent]`.
  - [ ] Clicking a quick action pill automatically submits its exact text as the user's turn prompt into the chat stream.
- **Definition of Done (DoD)**:
  - Passes Vitest component test `FT-CHAT-01` and `FT-CHAT-02`.
  - Passes E2E Playwright test `E2E-FLOW-01`.

---

### 2.3 Feature 3: Conversational Engine & Input Validation (FR-4, NFR-2)

- **Feature Name**: Multi-Turn Chat Engine & Input Field Rules
- **Acceptance Conditions**:
  - [ ] Chat input field displays placeholder `"Ask about orders, returns, specs..."`.
  - [ ] Send button is disabled (`disabled={true}`) when input is empty or contains whitespace only.
  - [ ] Input character length is restricted to **500 characters** on the frontend (`maxLength={500}`).
  - [ ] Client transmits up to the last 10 conversation turns (20 message items) in session state payload to `POST /api/chat`.
  - [ ] Chat responses use plain text with `**bold**` key terms and British English spelling (e.g. "colour", "cancelled").
- **Definition of Done (DoD)**:
  - Passes Vitest unit tests `FT-CHAT-03` through `FT-CHAT-05`.
  - Edge function API handler satisfies JSON Schema in `API_Spec.md`.

---

### 2.4 Feature 4: Order Status Tracking (FR-5.2, AC-2)

- **Feature Name**: In-Memory Mock Order Lookup
- **Acceptance Conditions**:
  - [ ] Querying order number `TG-12345` returns status **In Transit**, ETA **28 July**, carrier **Royal Mail**, and tracking number `RM123456789GB`.
  - [ ] Querying order number `TG-67890` returns status **Delivered** on 14 July.
  - [ ] Querying order number `TG-11111` returns status **Processing**, ETA 1 August.
  - [ ] Querying an unknown order format (e.g. `TG-99999`) returns simulated processing status (1-2 business days ETA) without error.
- **Definition of Done (DoD)**:
  - Passes integration scenario `IT-DB-01`.
  - Passes Playwright E2E test `E2E-FLOW-02`.

---

### 2.5 Feature 5: Return Policy & Product Q&A (FR-5.1, FR-5.3, AC-3, AC-4)

- **Feature Name**: Catalog Specification & Return Guidance
- **Acceptance Conditions**:
  - [ ] Return policy queries return 30-day return window, original packaging requirement, free return shipping, 5-7 business day refund timeline, and 2-year warranty.
  - [ ] Product query for `UltraSound Pro Headphones` returns £149 price, Wireless ANC, and 40hr battery specs.
  - [ ] Product query for `MechType K1 Keyboard` returns £89 price, mechanical switches, and RGB backlighting.
  - [ ] Product query for `ClearView 27" Monitor` returns £349 price, 4K IPS, 144Hz refresh rate, and USB-C hub specs.
  - [ ] Product query for `PowerDock Pro` returns £39 price and MagSafe compatibility.
  - [ ] Product query for `SmartHub Mini` explicitly states item is **Out of Stock** (£69 price).
- **Definition of Done (DoD)**:
  - Passes integration scenario `IT-DB-02`.
  - Passes E2E Playwright tests `E2E-FLOW-01` and `E2E-FLOW-03`.

---

### 2.6 Feature 6: Operational Telemetry & Insights Panel (FR-6, AC-6)

- **Feature Name**: Real-Time Operational Insights Panel
- **Acceptance Conditions**:
  - [ ] Telemetry sidebar updates live on every turn with: Intent, Sentiment badge, Turn Count, Response Latency (s), Resolved Count, and Escalation Risk.
  - [ ] Sentiment badge maps visually: Neutral (Teal/Slate), Positive (Green), Frustrated (Amber), Angry (Red).
  - [ ] Client latency is measured via `performance.now()` from request dispatch to response render.
- **Definition of Done (DoD)**:
  - Passes functional component test `FT-TEL-02` and `FT-TEL-03`.

---

### 2.7 Feature 7: Intelligent Escalation & Handoff Summary (FR-7, AC-5)

- **Feature Name**: Zero Context Loss Handoff Summary Card
- **Acceptance Conditions**:
  - [ ] `shouldEscalate: true` triggers when user explicitly requests an agent, displays high frustration, or presents out-of-scope issues.
  - [ ] Generates a non-null `handoffSummary` containing: `summary` (2-3 sentences), `keyIssue`, `suggestedAction`, and `customerSentiment`.
  - [ ] Renders `HandoffCard` inline within chat stream and persistently inside `InsightsSidebar`.
  - [ ] Displays agent connection banner: *"You've been connected to the next available agent..."*.
  - [ ] Sidebar status badge switches from `AI Handling` to `Escalated to Agent`.
- **Definition of Done (DoD)**:
  - Passes integration scenario `IT-ESC-01`.
  - Passes E2E scenario `E2E-FLOW-04`.

---

### 2.8 Feature 8: Rate Limit & Error Handling (FR-8, AC-7)

- **Feature Name**: HTTP 429 Rate Limit Enforcement & Failure Fallbacks
- **Acceptance Conditions**:
  - [ ] Exceeding `RATE_LIMIT_MAX` (default 10) requests/hour per IP (`RATE_LIMIT_KV`, `rate:{IP}`) returns HTTP 429.
  - [ ] Displays `RateLimitBanner` across header with commercial message: *"This demo has reached its usage limit. Visit availlogic.com to see how we can build this for your business."*.
  - [ ] Disables chat input and quick action buttons when rate limited.
  - [ ] Displays inline error notification on API network timeout/failure without crashing UI.
- **Definition of Done (DoD)**:
  - Passes integration scenario `IT-KV-01` and `IT-FALLBACK-01`.
  - Passes E2E scenario `E2E-FLOW-06`.

---

## 3. Global Definition of Done (DoD) Checklist

For the TechGear Support Chat Widget project to be considered complete and ready for release, all of the following conditions MUST be met:

- [ ] **Functional Completeness**: All 8 PRD Acceptance Criteria (AC-1 through AC-8) are satisfied and verified.
- [ ] **Automated Test Coverage**: 100% pass rate across Vitest unit tests, Vitest integration tests, and Playwright E2E tests.
- [ ] **Performance SLA**: 95%+ of `/api/chat` turns return response within **1.2s to 2.0s**.
- [ ] **Responsive UX**: Flawless layout rendering across Desktop (1280px), Tablet (768px with drawer toggle), and Mobile (375px inline).
- [ ] **Compliance & Privacy**: Initial AI disclosure notice (EU AI Act Art. 50) verified; zero persistent PII storage across sessions (GDPR).
- [ ] **Build & Code Standards**: `npm run build` succeeds cleanly with zero TypeScript errors or linter warnings.
