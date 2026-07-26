# Demo 3: Support Chat Widget

> **Project**: E-commerce AI Customer Service Chatbot with Agent Handoff
> **Subdomain**: `support.availlogic.com`
> **Service**: Customer AI
> **Target Industry**: E-commerce / Online Retail / Service Businesses

---

## 1. Overview

This demo presents a fully functional AI customer service chatbot for a fictional e-commerce brand "TechGear". Visitors interact with a conversational AI that can answer product questions, check order status, process return requests, and recommend products - all within a polished chat interface. When the conversation escalates beyond AI capabilities, the system demonstrates intelligent handoff to a human agent, complete with an auto-generated conversation summary.

The core value proposition: an AI agent that **understands business context**, handles multi-turn conversations naturally, and knows when to escalate gracefully.

---

## 2. Target Audience & Pain Point

**Audience**: E-commerce managers, customer experience leads, support team directors, and online retail business owners.

**Pain Point**: Customers expect instant responses 24/7, but support teams are limited to business hours. 60-70% of support tickets are repetitive questions (order status, return policy, product specs). Human agents are expensive to scale. When chatbots fail, the handoff to human agents often loses context, forcing customers to repeat themselves.

---

## 3. UI/UX Design

### 3.1 Overall Layout

Light mode only. Color palette inspired by modern e-commerce support tools - clean white with a fresh teal/emerald green as primary accent (friendly, approachable, trustworthy).

```
┌──────────────────────────────────────────────────────────────────────┐
│  [AvailLogic Logo -> availlogic.com]   Support Chat Demo       [?] │  <- Topbar
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌─ Scene Header ──────────────────────────────────────────────────┐ │
│  │  [TechGear Logo]  TechGear Customer Support                     │ │
│  │  "Premium electronics, delivered fast."                          │ │
│  └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│  ┌─ Chat Interface ─────────────┐  ┌─ Insights Sidebar ──────────┐ │
│  │                              │  │                              │ │
│  │  ┌─ Bot Welcome ──────────┐  │  │  Conversation Insights      │ │
│  │  │ Hi! I'm TechGear's    │  │  │  ┌────────────────────────┐ │ │
│  │  │ AI assistant. How can  │  │  │  │ Intent: Order Status   │ │ │
│  │  │ I help you today?     │  │  │  │ Sentiment: Neutral     │ │ │
│  │  └────────────────────────┘  │  │  │ Turns: 3               │ │ │
│  │                              │  │  │ Status: AI Handling     │ │ │
│  │  ┌─ Quick Actions ────────┐  │  │  └────────────────────────┘ │ │
│  │  │ [Check Order] [Returns]│  │  │                              │ │
│  │  │ [Products] [Contact]   │  │  │  ┌─ Handoff Summary ──────┐ │ │
│  │  └────────────────────────┘  │  │  │ (appears when handoff  │ │ │
│  │                              │  │  │  is triggered)          │ │ │
│  │  ┌─ Conversation ─────────┐  │  │  │                        │ │ │
│  │  │                        │  │  │  │ Summary: Customer is   │ │ │
│  │  │  User: What's the     │  │  │  │ frustrated about a     │ │ │
│  │  │  status of my order?  │  │  │  │ late delivery...       │ │ │
│  │  │                        │  │  │  │                        │ │ │
│  │  │  Bot: I'd be happy to │  │  │  │ Suggested Action:      │ │ │
│  │  │  help! Could you share │  │  │  │ Offer express re-ship  │ │ │
│  │  │  your order number?   │  │  │  └────────────────────────┘ │ │
│  │  │                        │  │  │                              │ │
│  │  └────────────────────────┘  │  │  Conversation Stats         │ │
│  │                              │  │  ┌────────────────────────┐ │ │
│  │  ┌─ Input ────────────────┐  │  │  │ Response Time: 1.2s    │ │ │
│  │  │ Type a message... [→]  │  │  │  │ Questions Resolved: 2  │ │ │
│  │  └────────────────────────┘  │  │  │ Escalation Risk: Low   │ │ │
│  └──────────────────────────────┘  │  └────────────────────────┘ │ │
│                                     └──────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────┘
```

### 3.2 Responsive Behavior & Cross-Browser Compatibility

The interface must seamlessly support desktop, tablet, and mobile browsers with varying screen sizes, input methods (touch vs mouse), and browser characteristics:

- **Desktop (>= 1024px)**: Dual-column layout. Chat on the left (~60%), Insights Sidebar fixed on the right (~40%). Hover states and keyboard focus navigation fully supported.
- **Tablet (768px - 1023px)**: Chat interface expands to full width. Insights Sidebar collapses into a floating toggle button in the top-right corner. Tapping slides the sidebar in smoothly from the right overlaying or pushing content gracefully.
- **Mobile (< 768px)**: Optimized full-width chat interface with touch-friendly targets (minimum 44x44px for buttons/inputs). Insights Sidebar is accessible via a compact "View Insights" button below the chat input. Handoff summary cards render inline within the chat stream for high readability on small screens.

### 3.3 Design Details

- **Color Palette**: White (#FFFFFF) background, Slate-50 (#F8FAFC) chat area background, Teal-600 (#0D9488) primary accent, Teal-50 (#F0FDFA) bot message background, Blue-50 (#EFF6FF) user message background, Red-500 (#EF4444) for urgent/escalation states, Amber-500 (#F59E0B) for medium sentiment.
- **Typography**: Inter for UI. 14px body, 15px chat messages.
- **Chat bubbles**: Rounded corners, subtle shadows. Bot messages aligned left with bot avatar icon (a small robot/headset icon in Teal). User messages aligned right in blue tint.
- **Quick action buttons**: Pill-shaped, outlined in Teal, hover fills with Teal.
- **Typing indicator**: Three animated dots in a bot-style bubble.
- **TechGear branding**: Use a simple text-based logo "TechGear" in bold with a small lightning bolt icon. Teal and dark slate colors.

---

## 4. Interaction Flow

### 4.1 Initial State

- Chat shows a welcome message from the bot:
  > "Hi! I'm TechGear's AI assistant. I can help you with order tracking, returns, product questions, and more. What can I help you with today?"
- Below the welcome, 4 quick action buttons: "Check Order Status", "Returns & Refunds", "Product Questions", "Contact Human Agent".
- Insights Sidebar shows empty state: "Start a conversation to see real-time insights."

### 4.2 Conversation Scenarios

The AI is configured (via system prompt) to handle these scenarios:

**Scenario A: Order Status Check**
1. User clicks "Check Order Status" or types about their order.
2. Bot asks for order number.
3. User provides a number (any format).
4. Bot "looks up" the order and provides status from a simulated order database (defined in system prompt). Includes estimated delivery date, current location, tracking link.

**Scenario B: Return/Refund Request**
1. User asks about returns.
2. Bot explains the return policy (30-day window, original packaging, etc.).
3. If user wants to initiate a return, bot asks for order number and reason.
4. Bot confirms the return request and provides next steps (shipping label, refund timeline).

**Scenario C: Product Questions**
1. User asks about a product.
2. Bot has knowledge of 5-6 TechGear products (see Section 7) and answers specification questions, comparison questions, and availability.

**Scenario D: Escalation to Human Agent**
1. Triggered when:
   - User explicitly asks for a human ("I want to talk to a real person").
   - User shows strong frustration (repeated complaints, angry language).
   - Question is outside the bot's defined scope (billing disputes, legal matters).
2. Bot responds: "I understand this needs personal attention. Let me connect you with a human agent who can help."
3. A **Handoff Summary Card** appears both in the chat and in the Insights Sidebar:
   - **Conversation Summary**: 2-3 sentence AI-generated summary of the conversation so far.
   - **Customer Sentiment**: Current emotional state.
   - **Key Issue**: The core problem identified.
   - **Suggested Action**: What the human agent should do.
   - **Conversation History**: Full log available.
4. Chat shows: "You've been connected to the next available agent. In a live system, a human agent would take over here with full context of our conversation."

### 4.3 Insights Sidebar Updates

The sidebar updates in real-time as the conversation progresses:

- **Intent**: Updates with each user message (Order Status, Return Request, Product Inquiry, Escalation, General).
- **Sentiment**: Tracks across the conversation (Positive, Neutral, Frustrated, Angry) with a color-coded indicator.
- **Turn Count**: Number of conversation turns.
- **Status**: "AI Handling" or "Escalated to Agent".
- **Response Time**: Average AI response time.
- **Questions Resolved**: Count of queries the bot successfully answered.
- **Escalation Risk**: Low / Medium / High (based on sentiment trend).

These values are extracted from the LLM response metadata (the LLM returns structured data alongside its conversational response).

### 4.4 Multi-turn Context

- The AI maintains full conversation history within the session.
- Conversation history (last 10 messages) is sent with each API call.
- The AI can reference earlier parts of the conversation: "Earlier you mentioned order #TG-12345..."

### 4.5 Error States

- **Rate limit**: Message appears in chat: "This demo has reached its usage limit. Visit availlogic.com to see how we can build this for your business."
- **API error**: "I'm having a temporary issue. Please try sending your message again."
- **Empty message**: Send button disabled.

---

## 5. Technical Architecture

### 5.1 Project Structure

```
support-demo/
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── components/
│   │   ├── Topbar.tsx
│   │   ├── SceneHeader.tsx         # TechGear branding header
│   │   ├── ChatInterface.tsx       # Main chat container
│   │   ├── ChatMessage.tsx         # Individual message bubble
│   │   ├── QuickActions.tsx        # Quick action buttons
│   │   ├── TypingIndicator.tsx     # Animated dots
│   │   ├── HandoffCard.tsx         # Agent handoff summary card
│   │   ├── InsightsSidebar.tsx     # Right panel with analytics
│   │   ├── SentimentBadge.tsx      # Color-coded sentiment indicator
│   │   └── RateLimitBanner.tsx
│   ├── data/
│   │   ├── products.ts             # TechGear product catalog
│   │   └── orders.ts               # Simulated order database
│   ├── types/
│   │   └── index.ts
│   └── utils/
│       └── api.ts
├── functions/
│   └── api/
│       ├── chat.ts                 # LLM chat endpoint
│       └── _middleware.ts          # Rate limiting via RATE_LIMIT_KV
├── public/
│   └── favicon.ico
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── wrangler.toml
```

### 5.2 Cloudflare Pages Function: `/api/chat`

**Endpoint**: `POST /api/chat`

**Request Body**:
```json
{
  "message": "What's the status of my order TG-12345?",
  "conversationHistory": [
    { "role": "assistant", "content": "Hi! How can I help?" },
    { "role": "user", "content": "I need to check on an order" },
    { "role": "assistant", "content": "Sure! What's your order number?" }
  ]
}
```

**Response Body**:
```json
{
  "reply": "I found your order TG-12345! It's currently **in transit** and expected to arrive by **July 28th**. The package is with Royal Mail and the tracking number is RM123456789GB. Is there anything else I can help with?",
  "metadata": {
    "intent": "Order Status",
    "sentiment": "neutral",
    "escalationRisk": "low",
    "resolved": true,
    "shouldEscalate": false,
    "handoffSummary": null
  }
}
```

**When escalation triggers**, the metadata changes:
```json
{
  "reply": "I completely understand your frustration, and I'm sorry for the experience. Let me connect you with a specialist who can resolve this for you right away.",
  "metadata": {
    "intent": "Complaint - Delivery",
    "sentiment": "frustrated",
    "escalationRisk": "high",
    "resolved": false,
    "shouldEscalate": true,
    "handoffSummary": {
      "summary": "Customer ordered a wireless keyboard (TG-12345) on July 15th. Package shows 'in transit' but has not been updated for 5 days. Customer is frustrated and has asked twice about the delay.",
      "keyIssue": "Delayed delivery with no tracking updates",
      "suggestedAction": "Contact Royal Mail for parcel trace. Offer express re-shipment or full refund. Provide 15% discount code for inconvenience.",
      "customerSentiment": "Frustrated - escalating"
    }
  }
}
```

**LLM System Prompt**:
```
You are TechGear's AI customer support assistant. TechGear is an online electronics retailer selling headphones, keyboards, monitors, phone accessories, and smart home devices.

## Your Knowledge

### Products (answer questions about these):
- UltraSound Pro Headphones: GBP 149, wireless ANC, 40hr battery, USB-C, Bluetooth 5.3
- MechType K1 Keyboard: GBP 89, mechanical, RGB, hot-swappable, USB-C/wireless
- ClearView 27" Monitor: GBP 349, 4K IPS, 144Hz, USB-C hub, adjustable stand
- PowerDock Pro: GBP 39, 3-in-1 wireless charger, MagSafe compatible
- SmartHub Mini: GBP 69, smart home hub, Zigbee/Thread/WiFi, voice control

### Policies:
- Returns: 30 days from delivery, original packaging required, free return shipping
- Refunds: Processed within 5-7 business days after receiving the returned item
- Delivery: Free standard (3-5 days), express GBP 4.99 (next day), tracked via Royal Mail
- Warranty: 2 years on all products

### Simulated Orders (use these when customers ask about orders):
- TG-12345: UltraSound Pro Headphones, ordered July 15, shipped July 17, in transit, ETA July 28
- TG-67890: MechType K1 Keyboard, ordered July 10, delivered July 14
- TG-11111: ClearView Monitor, ordered July 20, processing, ETA Aug 1
- For any other order number: Say "I found your order! It's currently being processed and should ship within 1-2 business days."

## Behavior Rules:
1. Be friendly, concise, and professional. Use British English.
2. Respond in plain text with **bold** for key info (prices, dates, statuses).
3. Ask clarifying questions when needed (e.g., "What's your order number?").
4. If the customer is frustrated or angry, acknowledge their feelings empathetically before solving.
5. Trigger escalation (set shouldEscalate: true) when:
   - Customer explicitly asks for a human agent
   - Customer uses very angry/threatening language
   - The issue involves billing disputes, legal threats, or complex complaints you cannot resolve
   - Customer has expressed frustration 3+ times in the conversation
6. When escalating, generate a comprehensive handoffSummary.
7. Keep the conversation natural - don't list all products unless asked.

## Response Format:
Return JSON with "reply" (your message) and "metadata" (intent, sentiment, escalationRisk, resolved, shouldEscalate, handoffSummary).
```

---

## 6. Cloudflare Configuration (`wrangler.toml`) & Environment Variables

All non-secret environment variables and Cloudflare bindings (KV namespace, Workers AI, and Vectorize index) must be configured in `wrangler.toml`. Secret variables (like `LLM_API_KEY`) are managed via `wrangler secret put`.

### 6.1 Environment Variables Matrix

| Variable | Scope / Type | Required? | Description | Default / Example |
|----------|--------------|-----------|-------------|-------------------|
| `LLM_API_KEY` | Secret | **Required** | Secret API key for the LLM provider | `sk-ant-...` |
| `LLM_BASE_URL` | Non-secret (`[vars]`) | Optional | Endpoint URL for LLM service | `https://api.anthropic.com/v1/messages` |
| `LLM_MODEL_NAME` | Non-secret (`[vars]`) | Optional | Model identifier | `claude-3-5-sonnet-20241022` |
| `RATE_LIMIT_MAX` | Non-secret (`[vars]`) | Optional | Maximum allowed classification requests per hour per IP | `30` |
| `EMBEDDING_MODEL_NAME` | Non-secret (`[vars]`) | Optional | Embedding model identifier for vector store | `@cf/baai/bge-small-en-v1.5` |

### 6.2 Sample `wrangler.toml`

```toml
name = "demo-support"
pages_build_output_dir = "dist"

[vars]
LLM_BASE_URL = "https://api.minimaxi.com/anthropic/v1/messages"
LLM_MODEL_NAME = "MiniMax-M3"
RATE_LIMIT_MAX = "10"

[[kv_namespaces]]
binding = "RATE_LIMIT_KV"
id = "8d5398f33a804ef49ca493b7035b2de4"
```

# Cloudflare Workers AI Binding
[ai]
binding = "AI"

# Cloudflare Vectorize Index Binding (for VectorDB feature if needed)
[[vectorize]]
binding = "VECTORIZE_INDEX"
index_name = "demo-knowledge-vectors"
```

---

## 7. Pre-loaded Product Catalog Data

This data is included both in the system prompt (for the LLM) and in `src/data/products.ts` (for any frontend display needs):

```typescript
export const products = [
  {
    id: 'ultrasound-pro',
    name: 'UltraSound Pro Headphones',
    price: 149,
    currency: 'GBP',
    category: 'Audio',
    features: ['Wireless ANC', '40hr battery', 'USB-C charging', 'Bluetooth 5.3', 'Hi-Res Audio'],
    inStock: true
  },
  {
    id: 'mechtype-k1',
    name: 'MechType K1 Keyboard',
    price: 89,
    currency: 'GBP',
    category: 'Peripherals',
    features: ['Mechanical switches', 'RGB backlight', 'Hot-swappable', 'USB-C + Wireless', 'N-key rollover'],
    inStock: true
  },
  {
    id: 'clearview-27',
    name: 'ClearView 27" Monitor',
    price: 349,
    currency: 'GBP',
    category: 'Displays',
    features: ['4K IPS', '144Hz', 'USB-C hub', 'Adjustable stand', 'HDR400'],
    inStock: true
  },
  {
    id: 'powerdock-pro',
    name: 'PowerDock Pro',
    price: 39,
    currency: 'GBP',
    category: 'Accessories',
    features: ['3-in-1 wireless charger', 'MagSafe compatible', '15W fast charge', 'LED indicator'],
    inStock: true
  },
  {
    id: 'smarthub-mini',
    name: 'SmartHub Mini',
    price: 69,
    currency: 'GBP',
    category: 'Smart Home',
    features: ['Zigbee/Thread/WiFi', 'Voice control', 'Matter compatible', '200+ device support'],
    inStock: false
  }
];
```

---

## 8. Topbar Component

```
┌──────────────────────────────────────────────────────────────┐
│  [AvailLogic Logo]  Support Chat Demo       [availlogic.com →] │
└──────────────────────────────────────────────────────────────┘
```

- Standard header for AvailLogic scenario demos.
- AvailLogic logo on the left, demo title centered, link to main website `availlogic.com` on the right.

---

## 9. Footer & Navigation (No Call-To-Action)

This demo is designed solely to present a scenario-specific AI support solution to clients.

- **No Marketing CTAs**: The application must NOT include marketing Call-To-Action sections, lead generation forms, or booking buttons (e.g., no "Book a Consultation" or "Buy Now").
- **Main Site Link**: The header/topbar provides an explicit, clean entrance link returning to `availlogic.com`.

---

## 10. Development Methodology & Testing Requirements

### 10.1 Test-Driven Development (TDD)
All code changes must follow mandatory Test-Driven Development (TDD) principles:
1. Write failing tests first defining expected behavior.
2. Implement minimum necessary logic to make tests pass.
3. Refactor while maintaining green test suite.

### 10.2 Unit & Integration Tests
- `products.ts`: Validate product schema and default embedding model configuration.
- `ChatMessage`: Renders user vs bot message styling and markdown formatting cleanly.
- `HandoffCard`: Renders summary, key issue, suggested action, and sentiment badge.
- `SentimentBadge`: Displays accurate status colors (neutral, positive, frustrated, angry).
- `/api/chat`: Valid message returns reply + metadata; rate limit via `RATE_LIMIT_KV` (`rate:{IP}`) enforces `RATE_LIMIT_MAX` sliding window log returning HTTP 429.

### 10.3 E2E Automation Testing with Playwright
All end-to-end user interactions and workflow scenarios must be covered by automated Playwright browser tests:
- **Scenario Verification**: Automated browser scripts simulate user input across Order Check, Returns, Product Q&A, and Handoff Escalation workflows.
- **Cross-Viewport Testing**: Run Playwright test suite against Desktop (1280x800), Tablet (768x1024), and Mobile (375x667) viewports to verify:
  - Layout adaptation and sidebar toggle behavior.
  - Touch and click target responsiveness.
  - Inline handoff card rendering on small screens.
  - Return link navigation to `availlogic.com`.

---

## 11. Deployment

1. Create Cloudflare Pages project.
2. Set custom domain: `support.availlogic.com`.
3. Add DNS CNAME record.
4. Set environment variables.
5. Bind KV namespace for rate limiting.
6. Deploy via `git push`.

**Build Command**: `npm run build`
**Build Output Directory**: `dist`
**Node.js Version**: 20.x
