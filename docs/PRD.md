# Product Requirements Document (PRD): TechGear Support Chat Widget

> **Project**: E-commerce AI Customer Service Chatbot with Agent Handoff  
> **Subdomain**: `support.availlogic.com`  
> **Service**: Customer AI  
> **Document Version**: 1.0  
> **Status**: Approved / Implementation-Ready  
> **Owner**: Product Management (`availlogic.com`)  

---

## 1. Executive Summary

The **TechGear Support Chat Widget** ("TechGear Customer Support") is an enterprise-grade, e-commerce customer service AI demonstration hosted at `support.availlogic.com`. It provides online shoppers with 24/7 instant, context-aware assistance for routine operational inquiries—such as order status tracking, return and refund policy execution, and technical product specifications.

When an inquiry exceeds the AI's capabilities or when customer frustration is detected, the system executes an empathetic, context-preserving escalation to a human agent, accompanied by a real-time, auto-generated **Handoff Summary Card**. Concurrently, an **Insights Sidebar** renders live operational telemetry (intent classification, sentiment tracking, turn counts, average latency, and escalation risk scores) to demonstrate the tangible business value of contextual AI automation to e-commerce and CX leaders.

---

## 2. Background

Across global e-commerce retail in 2026, 60% to 70% of inbound support tickets consist of predictable operational queries ("Where Is My Order?", return window rules, and product compatibility). First-generation chatbots degraded consumer trust due to rigid keyword scripts, inability to retain multi-turn context, and contextless human handoffs that forced shoppers to repeat details to human representatives.

Modern CX strategies mandate a **hybrid human-AI partnership model**. The AI handles high-volume routine inquiries autonomously with sub-2.0 second latency, detects escalation triggers early, and transitions edge cases to human agents with structured executive summaries. The TechGear Support Chat Widget demonstrates this capability within a lightweight, serverless architecture deployed on Cloudflare Pages.

---

## 3. Problem Statement

1. **Limited Support Hours**: Online shoppers expect round-the-clock assistance, but support teams are constrained by standard business hours.
2. **High Repetitive Ticket Volume**: Support queues are flooded with repetitive operational questions, inflating support handling costs ($6.00 – $13.00 per human ticket vs. $0.50 – $2.00 per AI resolution).
3. **Escalation Context Loss**: Traditional chatbot-to-human transfers discard session state, frustrating shoppers and increasing Average Handle Time (AHT) by up to 30%.
4. **Agent Fatigue & Turnover**: Support personnel suffer burnout from answering mundane repetitive questions daily.

---

## 4. Product Vision Alignment

This PRD directly aligns with the strategic vision set forth in `docs/Vision.md`, `docs/Constraints.md`, and `docs/Research_Report.md`:
- **Automated Routine Resolution**: Delivers instant, accurate responses for pre-loaded TechGear products and orders using British English.
- **Context-Aware Escalation**: Prevents context loss by generating multi-dimensional handoff summaries (Summary, Key Issue, Sentiment, Suggested Action) upon escalation.
- **Real-Time Operations Telemetry**: Displays live operational insights (intent, sentiment, turn count, latency, escalation risk).
- **Showcase AI Value**: Provides a client-ready interactive demonstration for prospective enterprise clients without marketing clutter or live backend overhead.

---

## 5. Goals

- **G-1 (Autonomous Resolution)**: Achieve sub-2.0s average response latency while resolving routine order tracking, return guidance, and product specification queries.
- **G-2 (Zero Context Loss)**: Auto-generate 100% complete Handoff Summary Cards upon escalation, preserving key facts, customer sentiment, and suggested agent actions.
- **G-3 (Live Telemetry Visibility)**: Update operational telemetry metrics (intent, sentiment, turn count, response latency, resolution status, escalation risk) in real-time on every turn.
- **G-4 (Cross-Device Responsive UX)**: Deliver a seamless layout across Desktop (dual-column), Tablet (slide-over drawer), and Mobile (inline handoff cards with min 44x44px touch targets).
- **G-5 (Regulatory Compliance)**: Enforce EU AI Act Article 50 transparency disclosure (explicit notice that the user is conversing with an AI) and GDPR data minimization.

---

## 6. Non-Goals

- **NG-1**: Live human agent workspace, queue management, or multi-agent routing backend.
- **NG-2**: Production payment gateway (Stripe/PayPal) or live carrier API (Royal Mail/DHL) integrations.
- **NG-3**: Dark mode styling or alternative themes.
- **NG-4**: Marketing CTAs, lead generation forms, or consultation booking modals.
- **NG-5**: Multi-tenant user login or persistent cross-session database transcript storage.

---

## 7. Target Users & Stakeholders

1. **E-Commerce & CX Leaders**: Business owners, VP of CX, and support directors evaluating AI customer service solutions.
2. **Online Shoppers**: End customers interacting with the TechGear storefront requiring instant, accurate assistance.
3. **Human Support Agents**: CX representatives who receive transferred chats alongside structured handoff cards.

---

## 8. Personas

### Persona A: Sarah (Director of Customer Experience)
- **Background**: Manages a team of 15 support agents for a growing online electronics brand.
- **Goal**: Automate 60%+ of routine ticket volume while improving customer satisfaction (CSAT).
- **Pain Point**: Skeptical of AI bots hallucinating policies or annoying frustrated customers during transfers.
- **Needs**: Visible real-time telemetry and proof of structured context-preserving handoffs.

### Persona B: Alex (Online Shopper)
- **Background**: Purchased the TechGear UltraSound Pro Headphones (Order #TG-12345).
- **Goal**: Check current shipping status late at night.
- **Pain Point**: Hates waiting until morning business hours or searching through long email receipts.
- **Needs**: Quick, instant status verification with tracking numbers and ETA.

### Persona C: Marcus (Frustrated Shopper)
- **Background**: Received a shipping notification 5 days ago, but tracking shows no updates.
- **Goal**: Resolve delayed delivery or talk to a human agent immediately.
- **Pain Point**: Frustrated by rigid decision-tree bots that refuse to connect him to a real person.
- **Needs**: Empathetic response, early escalation detection, and assurance that his issue is summarized for the agent.

---

## 9. User Journeys

```
                    ┌───────────────────────────┐
                    │ Visitor Lands on Demo     │
                    │ (support.availlogic.com)  │
                    └─────────────┬─────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │  Bot Welcome & Quick      │
                    │  Actions Displayed        │
                    └─────────────┬─────────────┘
                                  │
         ┌────────────────────────┼────────────────────────┐
         │                        │                        │
┌────────▼────────┐      ┌────────▼────────┐      ┌────────▼────────┐
│ 1. Order Status │      │ 2. Return Policy│      │ 3. Product Q&A  │
│ - Quick Action  │      │ - Quick Action  │      │ - Quick Action  │
│ - Order # Input │      │ - Policy Specs  │      │ - Specs / Price │
│ - Status Delivered     │ - Return Steps  │      │ - Catalog Info  │
└────────┬────────┘      └────────┬────────┘      └────────┬────────┘
         │                        │                        │
         └────────────────────────┼────────────────────────┘
                                  │
                   ┌──────────────▼──────────────┐
                   │  Is Escalation Triggered?   │
                   │  (Explicit request / high   │
                   │   frustration / out-of-scope)│
                   └──────────────┬──────────────┘
                           YES    │    NO
         ┌────────────────────────┴────────────────────────┐
         ▼                                                 ▼
┌─────────────────────────┐               ┌─────────────────────────┐
│ Generates Empathetic    │               │ Continues Autonomous    │
│ Response + Handoff Card │               │ Multi-Turn AI Chat      │
│ (Inline + Sidebar)      │               └─────────────────────────┘
└─────────────────────────┘
```

---

## 10. User Stories

- **US-1 (Welcome Greeting)**: As an online shopper, when I open the chat widget, I want to see a clear AI greeting and quick action buttons so that I know what tasks the assistant can help with immediately.
- **US-2 (Order Tracking)**: As a customer, when I provide an order number (e.g., `TG-12345`), I want the AI to retrieve shipping status, ETA, and tracking links so I can track my package.
- **US-3 (Return Instructions)**: As a customer, when I ask about returns, I want clear return window policies and step-by-step return instructions so I can send back items hassle-free.
- **US-4 (Product Inquiry)**: As a prospective buyer, when I ask about TechGear product specifications or prices, I want instant, accurate details from the catalog.
- **US-5 (Escalation Trigger)**: As a customer, if I request a human agent or express frustration, I want the bot to recognize my intent and connect me to an agent without arguing.
- **US-6 (Handoff Summary Card)**: As a human support agent (or CX leader observing the demo), when an escalation occurs, I want an auto-generated summary card detailing the problem, customer sentiment, and recommended action so no context is lost.
- **US-7 (Real-Time Telemetry)**: As an enterprise buyer, I want to view a live Insights Panel showing real-time intent, sentiment, turn counts, latency, and escalation risk so I can evaluate AI performance metrics.
- **US-8 (Responsive Layout)**: As a mobile or tablet user, I want the chat and telemetry views to adapt cleanly to my screen size with touch-friendly controls.

---

## 11. Functional Requirements

### FR-1: Topbar & AvailLogic Navigation
- **FR-1.1**: Display AvailLogic logo on the left, demo title ("Support Chat Demo") centered, and return link to `availlogic.com` on the right.
- **FR-1.2**: Topbar MUST NOT contain marketing CTAs, sales popups, or lead capture forms.

### FR-2: Scene Header & Brand Identity
- **FR-2.1**: Render TechGear logo, title ("TechGear Customer Support"), and tagline ("Premium electronics, delivered fast.").
- **FR-2.2**: Use Teal-600 (`#0D9488`) primary branding accent with dark slate accents.

### FR-3: Chat Interface & Quick Action Guidance
- **FR-3.1**: Display initial bot welcome message explicitly disclosing AI status:
  > "Hi! I'm TechGear's AI assistant. I can help you with order tracking, returns, product questions, and more. What can I help you with today?"
- **FR-3.2**: Provide 4 pill-shaped quick action buttons below welcome message:
  1. "Check Order Status"
  2. "Returns & Refunds"
  3. "Product Questions"
  4. "Contact Human Agent"
- **FR-3.3**: Quick action clicks automatically submit the corresponding user prompt into the chat stream.

### FR-4: Multi-Turn Conversational AI Engine (`/api/chat`)
- **FR-4.1**: Endpoint MUST accept `POST /api/chat` payload:
  ```json
  {
    "message": "string",
    "conversationHistory": [
      { "role": "user" | "assistant", "content": "string" }
    ]
  }
  ```
- **FR-4.2**: Retain up to the last 10 turns of conversation history in session state to support multi-turn contextual queries.
- **FR-4.3**: Integrate Anthropic API (`claude-3-5-sonnet-20241022`) via Cloudflare Pages Functions.
- **FR-4.4**: Enforce British English spelling, polite empathetic tone, and plain text formatting with `**bold**` key attributes.

### FR-5: In-Memory Mock Knowledge Base & Order DB
- **FR-5.1**: Catalog MUST contain 5 core TechGear products (`src/data/products.ts`):
  1. *UltraSound Pro Headphones* (£149, Wireless ANC, 40hr battery, Bluetooth 5.3)
  2. *MechType K1 Keyboard* (£89, Mechanical, RGB, Hot-swappable, USB-C/Wireless)
  3. *ClearView 27" Monitor* (£349, 4K IPS, 144Hz, USB-C hub)
  4. *PowerDock Pro* (£39, 3-in-1 wireless charger, MagSafe compatible)
  5. *SmartHub Mini* (£69, Smart home hub, Zigbee/Thread/WiFi, Out of Stock)
- **FR-5.2**: Order DB MUST support simulated lookup (`src/data/orders.ts`):
  - `TG-12345`: UltraSound Pro Headphones, ordered July 15, shipped July 17, In Transit, ETA July 28, Royal Mail `RM123456789GB`.
  - `TG-67890`: MechType K1 Keyboard, ordered July 10, Delivered July 14.
  - `TG-11111`: ClearView Monitor, ordered July 20, Processing, ETA Aug 1.
  - *Unrecognized Order #*: Respond gracefully with simulated processing status (1-2 business days ETA).
- **FR-5.3**: Policy Rules: 30-day return window, original packaging, free return shipping, 5-7 business day refund timeline, 2-year warranty on all items.

### FR-6: Operational Telemetry & Insights Panel
- **FR-6.1**: Endpoint MUST return JSON structured metadata alongside text reply:
  ```json
  {
    "reply": "string",
    "metadata": {
      "intent": "string",
      "sentiment": "neutral" | "positive" | "frustrated" | "angry",
      "escalationRisk": "low" | "medium" | "high",
      "resolved": boolean,
      "shouldEscalate": boolean,
      "handoffSummary": {
        "summary": "string",
        "keyIssue": "string",
        "suggestedAction": "string",
        "customerSentiment": "string"
      } | null
    }
  }
  ```
- **FR-6.2**: Insights Sidebar MUST display live metrics:
  - **Intent**: Current classified user intent (Order Status, Return Request, Product Inquiry, Escalation, General).
  - **Sentiment**: Color-coded badge (Neutral = Teal/Slate, Positive = Green, Frustrated = Amber, Angry = Red).
  - **Turn Count**: Count of active conversation turns.
  - **Status**: "AI Handling" or "Escalated to Agent".
  - **Response Time**: Client-measured average turn latency (seconds).
  - **Questions Resolved**: Counter of successfully resolved queries.
  - **Escalation Risk**: Low / Medium / High indicator based on sentiment trajectory.

### FR-7: Intelligent Escalation & Handoff Summary Card
- **FR-7.1**: Trigger `shouldEscalate = true` when:
  - User explicitly requests a human agent ("talk to a person", "agent", "human").
  - User displays high frustration/anger (repeated complaints or hostile language).
  - Issue falls outside AI scope (billing disputes, legal threats, complex damages).
  - Customer expresses frustration 3+ times in session.
- **FR-7.2**: Render a structured **Handoff Summary Card** both inline within the chat stream and in the Insights Sidebar.
- **FR-7.3**: Summary Card MUST contain:
  - **Conversation Summary**: 2-3 sentence AI overview.
  - **Customer Sentiment**: Current state indicator.
  - **Key Issue**: Identified root cause.
  - **Suggested Action**: Specific recommended resolution step for human agent.
- **FR-7.4**: Display agent transfer confirmation message:
  > "You've been connected to the next available agent. In a live system, a human agent would take over here with full context of our conversation."

### FR-8: Rate Limiting & Error States
- **FR-8.1**: Enforce IP-based sliding window rate limiting via Cloudflare KV (`RATE_LIMIT_KV`, `rate:{IP}`) with limit `RATE_LIMIT_MAX` (default: 10 requests/hour per IP).
- **FR-8.2**: Return HTTP 429 when rate limit is exceeded, triggering rate limit banner in chat interface:
  > "This demo has reached its usage limit. Visit availlogic.com to see how we can build this for your business."
- **FR-8.3**: Display user-friendly error message on API network failure ("I'm having a temporary issue. Please try sending your message again.").
- **FR-8.4**: Disable chat send button when input field is empty or whitespace-only.

---

## 12. Non-Functional Requirements

### NFR-1: Performance & Latency
- Average AI turn latency MUST remain between **1.2s and 2.0s**.
- Initial static web assets load time sub-1.0s on standard 4G connections.

### NFR-2: UI/UX & Design Tokens
- **Theme**: Strictly Light Mode only.
- **Colors**:
  - Background: White (`#FFFFFF`)
  - Chat Area: Slate-50 (`#F8FAFC`)
  - Primary Accent: Teal-600 (`#0D9488`)
  - Bot Tint: Teal-50 (`#F0FDFA`)
  - User Tint: Blue-50 (`#EFF6FF`)
  - Escalation Urgent: Red-500 (`#EF4444`)
  - Medium Risk: Amber-500 (`#F59E0B`)
- **Typography**: Inter UI font family (14px body, 15px chat bubble text).
- **Touch Targets**: Minimum 44x44px for all buttons and interactive elements on mobile devices.

### NFR-3: Responsive Viewport Boundaries
- **Desktop (>= 1024px)**: Dual-column layout (Chat ~60%, Insights Sidebar ~40%).
- **Tablet (768px - 1023px)**: Full-width chat layout; Insights Sidebar collapses into a top-right floating toggle button with slide-over drawer animation.
- **Mobile (< 768px)**: Full-width chat interface; compact "View Insights" button below input; inline handoff summary cards in chat stream.

### NFR-4: Accessibility & Usability
- Full keyboard focus navigation support (Tab order, Enter/Space activation).
- Semantic HTML5 structure with accessible ARIA labels on chat input and quick action buttons.

### NFR-5: Security & Regulatory Compliance
- **EU AI Act (Article 50)**: Explicit initial greeting notice disclosing AI nature of assistant and immediate access to human escalation path.
- **GDPR Compliance**: No persistent PII transcript storage across user browser sessions.
- **Secret Management**: API keys managed securely via `wrangler secret put` (`LLM_API_KEY`).

---

## 13. Business Rules

- **BR-1 (AI Disclosure)**: The bot MUST introduce itself as an AI assistant in its very first turn.
- **BR-2 (Empathetic Tone)**: Frustrated customer input MUST be acknowledged with empathy before providing solutions or escalating.
- **BR-3 (No Hallucination Boundary)**: Product specifications and order statuses MUST strictly mirror pre-loaded static datasets (`products.ts`, `orders.ts`).
- **BR-4 (Zero Marketing CTAs)**: No sales popups, lead generation forms, or booking links are permitted anywhere in the UI.

---

## 14. Assumptions

1. Simulated database queries against `src/data/products.ts` and `src/data/orders.ts` accurately represent e-commerce backend interactions.
2. Human agent escalation completes synthetically on the frontend without requiring a live agent socket connection.
3. Client-side response timing accurately reflects real user latency experience.

---

## 15. Constraints

- **Stack**: React 18, TypeScript, Vite, Vanilla CSS / TailwindCSS.
- **Backend Functions**: Cloudflare Pages Functions (`/api/chat`).
- **Deployment Platform**: Cloudflare Pages (`support.availlogic.com`).
- **Development Methodology**: Strict Test-Driven Development (TDD) using Vitest and Playwright.

---

## 16. Dependencies

- Cloudflare Pages Functions runtime (Node.js 20.x).
- Anthropic API key (`LLM_API_KEY`).
- Cloudflare KV Namespace (`RATE_LIMIT_KV`).

---

## 17. Risks & Mitigations

| Risk | Consequence | Severity | Mitigation |
| :--- | :--- | :--- | :--- |
| **LLM Latency Spike (> 2.0s)** | Degraded demonstration impact | Medium | Optimize system prompt length; stream or limit context turns to 10. |
| **JSON Metadata Parsing Error** | Telemetry panel breakdown | High | Enforce strict schema fallback handling in `/api/chat` function. |
| **API Cost Volatility / Abuse** | Unbounded Anthropic API costs | High | KV IP sliding window rate limiting (`RATE_LIMIT_MAX = 10` requests/hour) returning HTTP 429. |
| **Cross-Viewport Layout Overflow** | Poor mobile experience | Medium | Comprehensive Playwright test suite validating 375px, 768px, and 1280px viewports. |

---

## 18. Acceptance Criteria

- **AC-1 (Greeting & Quick Actions)**: On initial load, welcome message and 4 quick action pills render correctly.
- **AC-2 (Order Tracking Scenario)**: Submitting order # `TG-12345` returns status "In Transit", ETA July 28, and Royal Mail tracking number `RM123456789GB`.
- **AC-3 (Return Policy Scenario)**: Asking about returns returns 30-day return policy, original packaging requirement, and free return shipping terms.
- **AC-4 (Product Q&A Scenario)**: Inquiring about UltraSound Pro Headphones returns £149 price, ANC feature, and 40hr battery specs.
- **AC-5 (Escalation Handoff)**: Requesting a human agent triggers `shouldEscalate: true`, renders inline and sidebar Handoff Summary Cards, and displays agent connection message.
- **AC-6 (Live Telemetry Update)**: Telemetry sidebar reflects accurate intent, sentiment badge color, turn count increment, and latency on every turn.
- **AC-7 (Rate Limit Enforcement)**: Exceeding `RATE_LIMIT_MAX` (default 10) requests/hour from a single IP returns HTTP 429 and renders rate limit banner.
- **AC-8 (E2E Test Suite Pass)**: All Playwright tests pass cleanly across Desktop (1280x800), Tablet (768x1024), and Mobile (375x667) viewports.

---

## 19. Success Metrics

- **100% Context Retention**: Zero missing fields in generated Handoff Summary Cards.
- **Sub-2.0s Response Latency**: 95%+ of turns complete within 2.0 seconds.
- **100% Automated Test Pass Rate**: Zero regressions in Vitest unit tests or Playwright E2E browser tests.

---

## 20. Scope Summary

### In-Scope
- Multi-turn AI chat stream with order tracking, return guidance, product Q&A, and escalation.
- Quick action button triggers.
- Live Insights Telemetry panel.
- Handoff Summary Card generation (inline + sidebar).
- Cloudflare Pages Function `/api/chat` with KV rate limiting.
- Vitest unit tests & Playwright cross-viewport E2E tests.

### Out-of-Scope
- Live human agent queue workspace or routing backend.
- Live payment gateway or shipping carrier API integrations.
- Dark mode styling.
- Marketing CTAs or lead generation forms.

---

## 21. Future Scope

- Integration with Cloudflare Vectorize RAG index for catalog expansion (> 100 products).
- Real-time streaming LLM response tokens via Server-Sent Events (SSE).
- Connectors to production CX platforms (Zendesk, Gorgias, Intercom).

---

## 22. Open Questions

1. **Client-Side vs. Server-Side Latency Measurement**: *Resolved* - Measure latency on the client side (`performance.now()`) to reflect total end-to-end network & LLM duration experienced by the user.
2. **Product Catalog RAG Vector Search**: *Resolved* - Use static system prompt context for current 5-product scope to maintain sub-2.0s latency; defer Vectorize RAG to future scope.

---

## 23. Change Log

| Timestamp | Type | Summary | Sections |
| :--- | :--- | :--- | :--- |
| 2026-07-24T17:04:39Z | Add | Initial creation of Product Requirements Document (PRD) from Vision, Constraints, Research Report, and Idea specifications. | All |
