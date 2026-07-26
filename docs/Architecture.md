# System Architecture Document: TechGear Support Chat Widget

> **Project**: E-commerce AI Customer Service Chatbot with Agent Handoff  
> **Subdomain**: `support.availlogic.com`  
> **Service**: Customer AI  
> **Document Version**: 1.0  
> **Status**: Approved / Implementation-Ready  
> **Author**: Senior Software Architect (`availlogic.com`)  

---

## 1. Architecture Overview & Design Goals

The **TechGear Support Chat Widget** is a serverless, hybrid human-AI customer service application hosted on **Cloudflare Pages**. It combines a responsive React single-page frontend with Cloudflare Pages Functions edge microservices to deliver sub-2.0 second AI multi-turn support interactions.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                                 BROWSER CLIENT                                   │
│  ┌────────────────────────────────────────────────────────────────────────────┐  │
│  │                              React 18 SPA                                  │  │
│  │  ┌───────────────┐ ┌────────────────┐ ┌────────────────┐ ┌───────────────┐ │  │
│  │  │ Topbar        │ │ SceneHeader    │ │ ChatInterface  │ │InsightsSidebar│ │  │
│  │  └───────────────┘ └────────────────┘ └────────────────┘ └───────────────┘ │  │
│  │  ┌──────────────────────────────────────────────────────────────────────┐  │  │
│  │  │                     Client State & Hooks                             │  │  │
│  │  │  (useChatState, useTelemetryState, useViewportLayout, apiService)     │  │  │
│  │  └──────────────────────────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────┬────────────────────────────────────────┘  │
└──────────────────────────────────────┼───────────────────────────────────────────┘
                                       │ HTTPS / POST /api/chat
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│                           CLOUDFLARE PAGES EDGE RUNTIME                          │
│                                                                                  │
│   ┌──────────────────────────────────────────────────────────────────────────┐   │
│   │ Middleware Layer (`functions/api/_middleware.ts`)                         │   │
│   │ - IP Extraction & CORS                                                   │   │
│   │ - KV Sliding Window Rate Limit Enforcement (RATE_LIMIT_KV: rate:{IP})       │   │
│   └──────────────────────────────────┬───────────────────────────────────────┘   │
│                                      │ (Pass)                                    │
│   ┌──────────────────────────────────▼───────────────────────────────────────┐   │
│   │ Chat Function (`functions/api/chat.ts`)                                  │   │
│   │ - Request Validation & History Truncation (Max 10 turns)                 │   │
│   │ - System Prompt Construction (Catalog, Orders, Policies, Metadata rules) │   │
│   │ - Anthropic Messages API Handler                                         │   │
│   │ - JSON Structured Response Parser & Schema Fallback Safeguard            │   │
│   └──────────────────────────────────┬───────────────────────────────────────┘   │
└──────────────────────────────────────┼───────────────────────────────────────────┘
                                       │ HTTPS / POST /v1/messages
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│                            EXTERNAL LLM PROVIDER                                 │
│   ┌──────────────────────────────────────────────────────────────────────────┐   │
│   │ Anthropic API (`claude-3-5-sonnet-20241022`)                             │   │
│   └──────────────────────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### Key Architectural Principles:
1. **Edge Serverless Execution**: Zero cold-start overhead via Cloudflare Pages Functions.
2. **Stateless Edge, Session Client State**: Multi-turn history is managed strictly within browser session memory and transmitted per request to comply with GDPR data minimization.
3. **Structured Telemetry Decoupling**: LLM responses deliver both user-facing text (`reply`) and operational metadata (`metadata`) in a single JSON payload.
4. **Resilient Fallback Safety**: Schema validation safeguards ensure that unexpected LLM outputs do not break frontend rendering or telemetry telemetry widgets.
5. **Responsive Layout Componentization**: Clean separation between chat interaction components, telemetry sidebar widgets, and shared state hooks.

---

## 2. Technology Stack & Architectural Boundaries

| Layer | Technology | Version / Spec | Justification |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | React + TypeScript | React 18.3+, TS 5.x | Strongly-typed component tree for high UI reliability. |
| **Build Tooling** | Vite | Vite 5.x | Instant HMR during development, optimized static bundle generation. |
| **Styling Architecture** | Vanilla CSS / TailwindCSS | CSS Modern Tokens | Custom CSS design tokens for Teal (`#0D9488`), Slate, and Blue tints. |
| **Edge Backend** | Cloudflare Pages Functions | Node.js 20.x compat | Distributed, zero-latency serverless execution. |
| **Rate Limit Storage** | Cloudflare KV | `RATE_LIMIT_KV` | Distributed low-latency IP request counting. |
| **LLM Engine** | Anthropic Messages API | `claude-3-5-sonnet-20241022` | High precision, structured JSON output compliance, low latency. |
| **Unit Testing** | Vitest + Testing Library | Vitest 1.x | Fast unit and component assertion suite following TDD. |
| **E2E Automation** | Playwright | Playwright 1.x | Multi-viewport end-to-end user scenario validation (Desktop/Tablet/Mobile). |

---

## 3. Module & Component Decomposition

### 3.1 Directory Structure
```
support-demo/
├── docs/
│   ├── Vision.md
│   ├── Constraints.md
│   ├── Idea.md
│   ├── Research_Report.md
│   ├── PRD.md
│   ├── Architecture.md             # (This document)
│   ├── API_Spec.md                 # API contract specification
│   └── Database.md                 # Mock schema & KV data specs
├── src/
│   ├── main.tsx                    # Application entrypoint
│   ├── App.tsx                     # Top-level application layout controller
│   ├── index.css                   # Global CSS design tokens and base styles
│   ├── components/
│   │   ├── Topbar.tsx              # AvailLogic brand header & exit navigation
│   │   ├── SceneHeader.tsx         # TechGear merchant header
│   │   ├── ChatInterface.tsx       # Main chat container & scroll area
│   │   ├── ChatMessage.tsx         # Message bubble component (User vs Bot)
│   │   ├── QuickActions.tsx        # Pill buttons for instant prompts
│   │   ├── TypingIndicator.tsx     # Animated 3-dot loading state
│   │   ├── HandoffCard.tsx         # Contextual handoff summary card
│   │   ├── InsightsSidebar.tsx     # Live telemetry metrics panel
│   │   ├── SentimentBadge.tsx      # Color-coded sentiment badge
│   │   └── RateLimitBanner.tsx     # HTTP 429 warning banner
│   ├── data/
│   │   ├── products.ts             # 5 core TechGear product specifications
│   │   └── orders.ts               # Simulated order lookup database
│   ├── hooks/
│   │   ├── useChat.ts              # Core chat state machine & message handling
│   │   ├── useTelemetry.ts         # Live analytics & latency metric calculator
│   │   └── useViewport.ts          # Responsive breakpoint detector (Desktop/Tablet/Mobile)
│   ├── types/
│   │   ├── chat.ts                 # Chat & message type definitions
│   │   ├── telemetry.ts            # Metadata & telemetry type definitions
│   │   └── data.ts                 # Product & Order data interfaces
│   └── utils/
│       ├── api.ts                  # API client wrapper with latency tracking
│       └── formatters.ts           # Date, price, and British English formatters
├── functions/
│   └── api/
│       ├── _middleware.ts          # IP rate limiting middleware via RATE_LIMIT_KV
│       └── chat.ts                 # POST /api/chat endpoint function
├── tests/
│   ├── unit/                       # Vitest unit test suite
│   └── e2e/                        # Playwright cross-viewport test suite
├── package.json
├── tsconfig.json
├── vite.config.ts
├── wrangler.toml                   # Cloudflare configuration file
└── README.md                       # Project documentation & build guide
```

### 3.2 Component Responsibilities

#### `Topbar` (`src/components/Topbar.tsx`)
- Displays AvailLogic brand logo, demo title ("Support Chat Demo"), and clean link returning to `availlogic.com`.
- Strictly excludes marketing CTAs or lead forms.

#### `SceneHeader` (`src/components/SceneHeader.tsx`)
- Renders TechGear merchant logo, title ("TechGear Customer Support"), tagline ("Premium electronics, delivered fast."), and status indicator ("Online").

#### `ChatInterface` (`src/components/ChatInterface.tsx`)
- Renders scrollable conversation history stream, greeting bubble, quick actions, typing indicator, handoff cards, and text input form.
- Disables submit button when input is empty/whitespace or when API request is pending.

#### `ChatMessage` (`src/components/ChatMessage.tsx`)
- Formats individual user (Blue tint, right-aligned) and bot (Teal tint, left-aligned with avatar) messages.
- Supports markdown rendering for `**bold**` key details.

#### `HandoffCard` (`src/components/HandoffCard.tsx`)
- Renders structured summary card (Conversation Summary, Customer Sentiment badge, Key Issue, Suggested Agent Action).
- Rendered inline within `ChatInterface` and persistently inside `InsightsSidebar`.

#### `InsightsSidebar` (`src/components/InsightsSidebar.tsx`)
- Displays live telemetry: Intent, Sentiment badge, Turn Count, Status ("AI Handling" / "Escalated to Agent"), Response Latency (s), Resolved Count, and Escalation Risk.
- Desktop: Rendered in fixed ~40% right column.
- Tablet: Slide-over drawer toggled by floating top-right action button.
- Mobile: Collapsible card accessible below chat input stream.

---

## 4. Sequence Diagrams & Data Flows

### 4.1 End-to-End User Chat Turn Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as Online Shopper
    participant UI as React SPA (ChatInterface)
    participant Hook as useChat / api.ts
    participant MW as CF Middleware (_middleware.ts)
    participant KV as RATE_LIMIT_KV
    participant CF as CF Function (chat.ts)
    participant AI as Anthropic API (Claude 3.5)

    User->>UI: Types message or clicks Quick Action
    UI->>Hook: submitMessage(text)
    Hook->>Hook: Start latency timer (performance.now())
    Hook->>UI: Append User Message & set isTyping = true
    Hook->>MW: POST /api/chat { message, conversationHistory }
    
    MW->>KV: GET rate:{ip}
    MW->>MW: Filter timestamps older than 1hr (now - ts < 3600000)
    alt Limit Exceeded (timestamps.length >= RATE_LIMIT_MAX)
        MW-->>Hook: HTTP 429 Too Many Requests (with Retry-After header)
        Hook->>UI: Display RateLimitBanner
    else Limit OK
        MW->>KV: PUT rate:{ip} (append now timestamp, expirationTtl: 3600s)
        MW->>CF: Forward Request
        
        CF->>CF: Truncate history to last 10 turns
        CF->>CF: Construct System Prompt (Catalog, Orders, Policies, JSON Rules)
        CF->>AI: POST /v1/messages (System Prompt + History + User Msg)
        AI-->>CF: Returns JSON String response
        
        CF->>CF: Parse & Validate JSON (reply + metadata)
        alt JSON Parse Fail / Malformed
            CF->>CF: Apply Fallback Metadata Schema
        end
        
        CF-->>Hook: HTTP 200 OK { reply, metadata }
        Hook->>Hook: Stop latency timer (calc turnLatency)
        Hook->>UI: Append Bot Message & Update Telemetry Metrics
        UI-->>User: Render Bot Reply & Update Insights Sidebar
    end
```

### 4.2 Escalation & Agent Handoff Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as Online Shopper
    participant UI as ChatInterface & InsightsSidebar
    participant Hook as useChat State
    participant CF as CF Function (chat.ts)
    participant AI as Anthropic API

    User->>UI: "I want to speak to a real person!"
    UI->>CF: POST /api/chat
    CF->>AI: Call LLM with escalation classification prompt
    AI-->>CF: JSON with shouldEscalate: true & handoffSummary object
    CF-->>UI: Response with metadata.shouldEscalate = true
    
    UI->>Hook: Update status = "Escalated to Agent"
    Hook->>UI: Render Inline HandoffSummaryCard in Chat Stream
    Hook->>UI: Render Agent Connection Confirmation Message
    Hook->>UI: Render Persistent HandoffSummaryCard in Insights Sidebar
    UI-->>User: Display Escalation State & Handoff Card
```

---

## 5. Non-Functional Architecture & Resilience

### 5.1 Latency Budget (Target: Sub-2.0s Average)
- **Client Latency Overhead**: ~10ms - 20ms (React state update & DOM render).
- **Edge Routing Overhead**: ~30ms - 50ms (Cloudflare Pages Function + KV lookup).
- **LLM Processing Overhead**: ~1.0s - 1.5s (Anthropic API `claude-3-5-sonnet-20241022` with max 500 completion tokens).
- **Total End-to-End Latency Target**: **1.2s - 1.8s**.

### 5.2 Error Handling & Fallbacks
1. **LLM JSON Schema Disruption**: If the LLM returns invalid JSON or unparseable metadata, `chat.ts` catches the exception and returns a fallback JSON response containing the raw text reply with default `neutral` metadata.
2. **Network Disruption**: If the API call fails or times out, the client catches the network exception and appends an empathetic retry message ("I'm having a temporary issue. Please try sending your message again.") without breaking application state.
3. **Rate Limiting (HTTP 429)**: Exceeding `RATE_LIMIT_MAX` (default 10 requests/hour) per IP triggers a clean 429 HTTP status with `Retry-After` header and renders `RateLimitBanner` guiding users to `availlogic.com`. If KV fails, requests fail open to ensure service availability.

### 5.3 Security & Regulatory Compliance
- **EU AI Act Article 50 Disclosure**: Initial bot welcome message explicitly states: *"Hi! I'm TechGear's AI assistant..."* making AI identity clear upfront.
- **GDPR Data Minimization**: No chat transcripts or PII are stored in persistent databases. All history lives strictly in transient client memory for the duration of the browser tab session.
- **Secret Hygiene**: Anthropic API keys (`LLM_API_KEY`) are managed strictly via Cloudflare Pages environment secrets (`wrangler secret put`). Never exposed to frontend bundles.

---

## 6. Cross-Device Responsive Layout Strategy

```
Desktop Viewport (>= 1024px)       Tablet Viewport (768px - 1023px)    Mobile Viewport (< 768px)
┌──────────────────────────────┐   ┌──────────────────────────────┐    ┌──────────────────────────────┐
│ Topbar                       │   │ Topbar                [📊]  │    │ Topbar                       │
├──────────────┬───────────────┤   ├──────────────────────────────┤    ├──────────────────────────────┤
│ SceneHeader  │ SceneHeader   │   │ SceneHeader                  │    │ SceneHeader                  │
├──────────────┼───────────────┤   ├──────────────────────────────┤    ├──────────────────────────────┤
│ Chat (~60%)  │ Insights      │   │ Chat (100% width)            │    │ Chat (100% width)            │
│              │ Sidebar (~40%)│   │                              │    │ - Inline Handoff Cards       │
│              │               │   │ [Slide-over drawer available]│    │                              │
│              │               │   │                              │    │                              │
└──────────────┴───────────────┘   └──────────────────────────────┘    ├──────────────────────────────┤
                                                                       │ Input & [View Insights]      │
                                                                       └──────────────────────────────┘
```

---

## 7. Traceability Matrix (PRD Requirements to Architecture)

| PRD Req ID | Architectural Module / Component | Verification / Implementation Path |
| :--- | :--- | :--- |
| **FR-1** | `Topbar.tsx` | AvailLogic branding header & exit link to `availlogic.com`. |
| **FR-2** | `SceneHeader.tsx` | TechGear merchant header in Teal-600 (`#0D9488`). |
| **FR-3** | `ChatInterface.tsx`, `QuickActions.tsx` | Initial AI disclosure greeting & 4 pill buttons. |
| **FR-4** | `functions/api/chat.ts`, `useChat.ts` | Multi-turn history (10 turns), Anthropic integration, British English. |
| **FR-5** | `src/data/products.ts`, `src/data/orders.ts` | Static catalog (5 items) and simulated order DB lookup logic in system prompt. |
| **FR-6** | `functions/api/chat.ts`, `InsightsSidebar.tsx` | Structured JSON metadata return & live telemetry rendering. |
| **FR-7** | `HandoffCard.tsx`, `chat.ts` system prompt | `shouldEscalate` logic & dual-location Handoff Summary Card rendering. |
| **FR-8** | `functions/api/_middleware.ts`, `RateLimitBanner.tsx` | Cloudflare KV sliding window IP rate limiting (`rate:{IP}`) & HTTP 429 banner. |
| **NFR-1** | `api.ts`, `useTelemetry.ts` | Latency tracking with `performance.now()`, sub-2.0s target monitoring. |
| **NFR-2** | `index.css` | Light mode Teal-600/Slate-50 design tokens, min 44x44px touch targets. |
| **NFR-3** | `useViewport.ts`, CSS Media Queries | Desktop dual-column, Tablet drawer toggle, Mobile inline card layout. |
