# QA Test Strategy Specification: TechGear Customer Support Widget

> **Project**: TechGear Customer Support AI Demonstration  
> **Subdomain**: `support.availlogic.com`  
> **Service**: Customer AI  
> **Document Version**: 1.0  
> **Status**: Approved QA Architecture Specification  
> **Author**: Senior QA Architect (`availlogic.com`)  

---

## 1. Executive Summary

This document specifies the comprehensive QA Test Strategy for the **TechGear Support Chat Widget**. It defines the testing scope, test levels, risk-based prioritization, automation strategy, TDD workflow alignment, and release readiness quality gates. 

The strategy ensures 100% bidirectional traceability between product requirements (`docs/PRD.md`), user flows (`docs/User-Flows.md`), component specifications (`docs/Screen-Specs.md`, `docs/UI-Layouts.md`), edge architecture (`docs/Architecture.md`), API contracts (`docs/API_Spec.md`), and mock data models (`docs/Database.md`).

---

## 2. Upstream Discrepancies & Issue Log

During cross-domain specification analysis, the following issues were identified in upstream design documents and are tracked for QA resolution:

| Issue ID | Upstream Documents | Severity | Description & Discrepancy | QA Resolution & Mapping |
| :--- | :--- | :--- | :--- | :--- |
| **ISSUE-01** | `Screen-Specs.md` §3.3 vs `API_Spec.md` §3.2 | **MEDIUM** | Frontend specs limit chat input to 500 characters, whereas API JSON schema allows `maxLength: 1000`. | Test frontend validation at 500 characters and API contract validation up to 1000 characters. |
| **ISSUE-02** | `PRD.md` FR-4.2 vs `API_Spec.md` §3.2 | **LOW** | PRD specifies history retention of up to 10 turns, while API JSON Schema specifies `maxItems: 20` for array items. | 10 turns equal 20 role/content message items. Verify edge truncation exact count of 20 items (10 turns). |
| **ISSUE-03** | `Database.md` §2.1 vs `PRD.md` FR-5.1 | **MEDIUM** | `SmartHub Mini` is listed as `inStock: false`, but PRD does not specify explicit escalation rules for out-of-stock item queries. | Test that out-of-stock responses handle stock status gracefully without false escalation triggers unless frustration occurs. |

---

## 3. Test Levels & Scope Definition

```
                       ┌─────────────────────────┐
                       │  End-to-End (Playwright)│
                       │  - Full User Journeys   │
                       │  - Cross-Viewport UX    │
                       └────────────┬────────────┘
                                    │
                       ┌────────────▼────────────┐
                       │ Integration (Vitest)    │
                       │ - API ↔ Client State    │
                       │ - CF Functions & KV     │
                       └────────────┬────────────┘
                                    │
                       ┌────────────▼────────────┐
                       │ Unit (Vitest / React)   │
                       │ - Formatting Utilities  │
                       │ - Custom State Hooks    │
                       └─────────────────────────┘
```

### 3.1 Unit Testing Level
- **Scope**: Pure logic functions, state hooks, and isolated UI component rendering.
- **Key Modules**:
  - `src/utils/formatters.ts` (British English dates, prices, currency).
  - `src/utils/api.ts` (Latency measurement timer using `performance.now()`).
  - `src/hooks/useChat.ts` (Message appending, typing state, 10-turn cap).
  - `src/hooks/useTelemetry.ts` (Live metric aggregation and latency averaging).
  - `src/hooks/useViewport.ts` (Breakpoint detection for Desktop, Tablet, Mobile).
- **Execution Target**: Vitest runner, execution time < 5 seconds.

### 3.2 Integration Testing Level
- **Scope**: Boundaries between React SPA, Cloudflare Pages Functions (`/api/chat`), rate-limiting middleware (`_middleware.ts`), and mock datasets (`orders.ts`, `products.ts`).
- **Key Boundaries**:
  - `POST /api/chat` contract validation (headers, payload schema, metadata response).
  - IP-based sliding window rate limiting via Cloudflare KV (`RATE_LIMIT_KV`, `rate:{IP}`, default 10 req/hr).
  - Anthropic Messages API payload construction and JSON fallback parser resilience.
  - State synchronization between LLM response `metadata` and `InsightsSidebar` telemetry.
- **Execution Target**: Vitest edge integration suite & HTTP API harness.

### 3.3 System & Component Testing Level
- **Scope**: Full UI state transitions and view layout rendering across viewport breakpoints.
- **Key Areas**:
  - Component rendering for `Topbar`, `SceneHeader`, `ChatInterface`, `HandoffCard`, `InsightsSidebar`, `SentimentBadge`, and `RateLimitBanner`.
  - Accessible keyboard focus navigation (Tab order, Enter/Space activation).
  - EU AI Act Article 50 disclosure notice rendering on initial load.

### 3.4 End-to-End (E2E) Testing Level
- **Scope**: Multi-step real-world customer journeys executed in actual browser environments (Chromium, WebKit).
- **Key Journeys**:
  - Order status tracking (`TG-12345`, `TG-67890`, `TG-11111`, unrecognized orders).
  - Return & refund policy queries.
  - Product specifications and stock status Q&A.
  - Intelligent escalation triggering inline & sidebar `HandoffCard` rendering.
  - Cross-viewport responsive behavior (Desktop 1280x800, Tablet 768x1024, Mobile 375x667).

---

## 4. Coverage & Risk-Based Prioritization Model

### 4.1 Feature Coverage Mapping Matrix

| PRD Feature ID | Feature Name | Test Level | Risk Level | Target Coverage |
| :--- | :--- | :--- | :--- | :--- |
| **FR-1** | Topbar & AvailLogic Navigation | Unit / E2E | Low | 100% |
| **FR-2** | Scene Header & Brand Identity | Unit | Low | 100% |
| **FR-3** | Chat Stream & Quick Action Guidance | Functional / E2E | High | 100% |
| **FR-4** | Multi-Turn Conversational Engine (`/api/chat`) | Integration / E2E | **Critical** | 100% |
| **FR-5** | In-Memory Mock Datasets (`products.ts`, `orders.ts`)| Unit / Integration | High | 100% |
| **FR-6** | Operational Telemetry & Insights Panel | Functional / Integration| High | 100% |
| **FR-7** | Intelligent Escalation & Handoff Summary Card | Functional / E2E | **Critical** | 100% |
| **FR-8** | Rate Limiting (HTTP 429) & Error Banner | Integration / E2E | **Critical** | 100% |
| **NFR-1** | Response Latency (1.2s - 2.0s Target) | Integration / E2E | High | 95%+ |
| **NFR-3** | Cross-Viewport Responsiveness | E2E | High | 100% |

### 4.2 Business-Critical Paths
1. **Critical Path 1 (Order Resolution)**: User enters order # `TG-12345` → AI looks up mock order → Returns "In Transit", ETA "28 July", Royal Mail `RM123456789GB` → Telemetry updates intent to `Order Status`.
2. **Critical Path 2 (Zero Context Escalation)**: User expresses high frustration or requests agent → AI sets `shouldEscalate: true` → Generates structured `HandoffSummary` (Summary, Sentiment, Key Issue, Action) → Renders inline & sidebar cards → Agent transfer notice displayed.
3. **Critical Path 3 (Rate Limit Safeguard)**: IP sends > 30 requests/hour → Edge middleware blocks request → Returns HTTP 429 → UI disables input and displays `RateLimitBanner`.

---

## 5. Automation Strategy & TDD Workflow Alignment

### 5.1 Automation vs. Manual Matrix

| Category | Automated Scope (Vitest / Playwright) | Manual Testing Scope |
| :--- | :--- | :--- |
| **Functional UI** | Button clicks, message rendering, input validation, typing indicators | Visual polish evaluation, subtle animation smoothness |
| **API & Data** | Contract schema validation, mock lookups, KV counter increments | None |
| **Escalation** | Trigger conditions (`shouldEscalate`), HandoffCard key field presence | Qualitative evaluation of AI tone empathy |
| **Responsiveness** | Viewport bounds (1280px, 768px, 375px), drawer open/close | Real mobile device physical touch feel |
| **Accessibility** | ARIA attributes, semantic tags, basic tab order | Screen reader auditory experience (VoiceOver/NVDA) |

### 5.2 TDD Workflow Rules for Coding Agents
1. **Red Phase**: Write failing unit or integration tests before implementing component features or API handlers.
2. **Green Phase**: Implement minimal production code required to satisfy failing assertions.
3. **Refactor Phase**: Optimize code structure without altering external behavior; ensure tests stay green.
4. **Regression Protection**: Pre-commit execution of `npm run test` (Vitest) and `npm run test:e2e` (Playwright).

---

## 6. Quality Gates & Release Readiness

### 6.1 Entry Criteria for QA Phase
- Clean build compilation (`npm run build`) without TypeScript errors.
- Upstream specifications (`PRD.md`, `Architecture.md`, `API_Spec.md`) fully baselined.
- All unit and integration test files created under `tests/unit` and `tests/integration`.

### 6.2 Exit Criteria & Release Readiness Conditions
- **100% Test Pass Rate**: Zero failing unit, integration, or E2E tests.
- **100% Core Requirements Coverage**: Every FR and NFR mapped to a passing test case.
- **Zero Critical / High Bugs**: No open defects causing application crash, API schema failure, or lost escalation context.
- **Performance Gate**: 95%+ of `/api/chat` turns return responses within **1.2s to 2.0s**.
- **EU AI Act & GDPR Gate**: Verification of initial AI disclosure greeting and absence of cross-session PII storage.
