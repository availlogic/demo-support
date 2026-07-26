# TechGear Support Chat Widget

> **Subdomain**: `support.availlogic.com`  
> **Service**: Customer AI Demonstration  
> **Version**: 1.0.0  

## Project Background

The **TechGear Support Chat Widget** is an enterprise-grade e-commerce customer service AI demonstration. Hosted on Cloudflare Pages, it provides online shoppers with 24/7 instant assistance for order tracking, return guidance, and product specifications. When an inquiry exceeds AI capabilities or customer frustration is detected, it executes a context-preserving escalation to a human agent with an auto-generated **Handoff Summary Card** and live **Insights Telemetry**.

---

## Architecture Overview

- **Frontend**: React 18 SPA built with Vite, TypeScript, and vanilla CSS design tokens (Teal-600 `#0D9488`, Slate-50 `#F8FAFC`, Blue-50 `#EFF6FF`).
- **Edge Backend**: Cloudflare Pages Functions (`/api/chat`) running on Node.js 20.x edge runtime.
- **LLM Gateway**: Anthropic Messages API (`claude-3-5-sonnet-20241022`).
- **Rate Limiting**: IP-based sliding window rate limiting via Cloudflare KV (`RATE_LIMIT_KV`, `rate:{IP}`, default max 10 req/hr per IP).
- **Data Layer**: In-memory static mock datasets (`src/data/products.ts`, `src/data/orders.ts`, `src/data/policies.ts`).

---

## Design Principles

1. **Documentation as SSOT**: Implementation strictly mirrors definitions in `docs/`.
2. **Sub-2.0s Latency Target**: Optimized system prompt length and history truncation (max 10 turns).
3. **Zero Context Loss Escalation**: Instant generation of structured handoff summary cards (Summary, Key Issue, Sentiment, Suggested Action).
4. **EU AI Act & GDPR Compliance**: Explicit initial greeting disclosure of AI nature and zero cross-session PII database retention.

---

## Build & Dependencies Setup

Install node dependencies:

```bash
npm install
```

Build production bundle:

```bash
npm run build
```

---

## Testing Instructions

### Unit & Component Tests (Vitest)

Run the test suite:

```bash
npm run test
```

### End-to-End Tests (Playwright)

Run Playwright E2E browser tests:

```bash
npx playwright test
```

---

## Deployment Instructions

### Local Development

Start Vite development server:

```bash
npm run dev
```

### Cloudflare Pages Deployment

1. Bind environment secrets:
   ```bash
   npx wrangler secret put LLM_API_KEY
   ```
2. Configure non-secret environment variables (`LLM_BASE_URL`, `LLM_MODEL_NAME`, `RATE_LIMIT_MAX`) in `wrangler.toml`.
3. Cloudflare Pages Functions Routing (`public/_routes.json`):
   The project configures `public/_routes.json` to ensure only `/api/*` requests trigger Cloudflare Pages Functions (`functions/`), while all static assets (`/assets/*`, `/*.*`) bypass edge functions and are served directly by Cloudflare CDN to avoid MIME type errors.
4. Deploy to Cloudflare Pages:
   ```bash
   npx wrangler pages deploy dist --project-name=demo-support
   ```

---

## Usage Examples

### CLI / API Test (Local or Staging)

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Where is my order TG-12345?",
    "conversationHistory": []
  }'
```

### Verifying LLM vs Offline Fallback Mode (验证模型模式)

When `LLM_API_KEY` is configured in Cloudflare Pages environment variables, the system executes real-time inference calls via the LLM Gateway (~1-3s latency). If `LLM_API_KEY` is not set, the system instantly responds via the deterministic rule-based offline fallback handler (<1s latency).

To verify which mode your deployment is currently using:
1. Send an out-of-scope/creative query (e.g. `"用中文写一首关于键盘的五言绝句"` or `"请解释什么是量子纠缠"`).
2. **Rule-based Fallback**: Matches no predefined keywords and immediately returns the static default fallback string:
   > *"I'd be happy to help! You can check your order status by providing your order number (e.g. **TG-12345**), ask about our **30-day return policy**, or inquire about TechGear products."*
3. **LLM Active**: Intelligently processes and fulfills the out-of-scope request.

---

## License

Internal / Proprietary to AvailLogic (`availlogic.com`).
