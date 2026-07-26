# Project Constraints: Support Chat Widget

## 1. Technology Constraints
- **Frontend Stack**: React, TypeScript, Vite, Vanilla CSS / TailwindCSS.
- **Backend Stack**: Cloudflare Pages Functions (`/api/chat`).
- **LLM Integration**: Anthropic API (`claude-3-5-sonnet-20241022` or equivalent via configurable endpoints).
- **Environment & Secret Management**: Environment parameters configured in `wrangler.toml`; secrets managed via `wrangler secret`.

## 2. Platform & Infrastructure Constraints
- **Deployment Platform**: Cloudflare Pages (`support.availlogic.com`).
- **Cloudflare Bindings**:
  - `RATE_LIMIT_KV`: KV Namespace for IP-based rate limiting.
  - `AI`: Cloudflare Workers AI binding.
  - `VECTORIZE_INDEX`: Vector store index (`demo-knowledge-vectors`).
- **Node.js Runtime**: Version 20.x for build environments.

## 3. UI/UX & Design Constraints
- **Theme**: Light mode only. White (#FFFFFF) background, Slate-50 (#F8FAFC) chat area, Teal-600 (#0D9488) primary accent, Teal-50 (#F0FDFA) bot message tint, Blue-50 (#EFF6FF) user message tint, Red-500 (#EF4444) for high escalation risk, Amber-500 (#F59E0B) for medium risk.
- **Typography**: Inter UI font family (14px body, 15px chat bubble text).
- **Responsive Layout Boundaries**:
  - **Desktop (>= 1024px)**: Dual-column layout (Chat ~60% width, Insights Sidebar ~40% width).
  - **Tablet (768px - 1023px)**: Full-width chat interface with top-right toggle button for slide-over Insights drawer.
  - **Mobile (< 768px)**: Full-width chat, touch targets minimum 44x44px, inline handoff summary cards, compact insights toggle.
- **Navigation & Brand Policy**:
  - Topbar must feature AvailLogic logo, demo title, and external return link to `availlogic.com`.
  - Strictly **No Marketing CTAs**, lead generation forms, or booking popups.

## 4. Performance & Operational Constraints
- **Response Latency Target**: 1.2s - 2.0s average AI turn latency.
- **Rate Limiting**: Enforced at `/api/chat` via IP-based KV sliding window tracking (`rate:{IP}`, `RATE_LIMIT_MAX` default 10 requests/hour) returning HTTP 429 when exceeded.

## 5. Development & Testing Constraints
- **Methodology**: Strict Test-Driven Development (TDD).
- **Unit & Integration Testing**: Component and API test coverage via Vitest / React Testing Library.
- **E2E Automation**: Comprehensive Playwright cross-viewport test suite verifying all 4 primary user scenarios (Order Status, Returns, Product Q&A, Escalation Handoff).
- **Language & Tone**: British English for bot responses; friendly, concise, and empathetic.

## 6. Known Assumptions
- Product catalog (`src/data/products.ts`) and simulated orders (`src/data/orders.ts`) are static, in-memory mock datasets.
- Human escalation is simulated via system prompt rules and ends with a confirmation message and summary card.

## 7. Explicit Non-Goals
- Multi-tenant user login or persistent database storage for chat transcripts across user sessions.
- Multi-agent live routing system or agent dashboard.
