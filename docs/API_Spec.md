# API Specification: TechGear Support Chat Widget

> **Project**: E-commerce AI Customer Service Chatbot with Agent Handoff  
> **Subdomain**: `support.availlogic.com`  
> **Base URL**: `https://support.availlogic.com/api`  
> **Document Version**: 1.0  
> **Status**: Approved / Implementation-Ready  

---

## 1. Executive Summary

This document specifies the RESTful API contract for the **TechGear Support Chat Widget**. The API layer is powered by Cloudflare Pages Functions (`/api/chat`) and handles multi-turn conversational AI reasoning, mock database lookups, intent classification, sentiment analysis, and intelligent agent escalation using the Anthropic Messages API (`claude-3-5-sonnet-20241022`).

---

## 2. API Endpoints Overview

| Endpoint | Method | Rate Limit | Auth | Description |
| :--- | :--- | :--- | :--- | :--- |
| `/api/chat` | `POST` | 30 requests / hour / IP | None (Public Demo) | Main conversational AI turn processing endpoint. Accepts user message & session history; returns AI response & telemetry metadata. |

---

## 3. Detailed Endpoint Specification

### `POST /api/chat`

Processes a user conversation turn, evaluates multi-turn context, classifies customer intent and sentiment, and returns both the conversational reply and operational telemetry.

#### 3.1 Request Headers
```http
Content-Type: application/json
Accept: application/json
X-Forwarded-For: <client-ip> (Injected by Cloudflare Edge)
```

#### 3.2 Request Body JSON Schema

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "required": ["message"],
  "properties": {
    "message": {
      "type": "string",
      "minLength": 1,
      "maxLength": 1000,
      "description": "The raw input string submitted by the user."
    },
    "conversationHistory": {
      "type": "array",
      "maxItems": 20,
      "description": "Chronological history of preceding conversation turns. Truncated on the edge to maximum 10 items.",
      "items": {
        "type": "object",
        "required": ["role", "content"],
        "properties": {
          "role": {
            "type": "string",
            "enum": ["user", "assistant"]
          },
          "content": {
            "type": "string",
            "minLength": 1
          }
        }
      }
    }
  }
}
```

##### Example Request Body:
```json
{
  "message": "Where is my order TG-12345?",
  "conversationHistory": [
    {
      "role": "assistant",
      "content": "Hi! I'm TechGear's AI assistant. I can help you with order tracking, returns, product questions, and more. What can I help you with today?"
    }
  ]
}
```

---

#### 3.3 Response Body JSON Schema

##### Success Response (HTTP 200 OK):

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "required": ["reply", "metadata"],
  "properties": {
    "reply": {
      "type": "string",
      "description": "The conversational reply to present to the user. Formatted in plain text with bold key terms."
    },
    "metadata": {
      "type": "object",
      "required": ["intent", "sentiment", "escalationRisk", "resolved", "shouldEscalate", "handoffSummary"],
      "properties": {
        "intent": {
          "type": "string",
          "enum": ["Order Status", "Return Request", "Product Inquiry", "Escalation", "General"],
          "description": "Classified intent of the user turn."
        },
        "sentiment": {
          "type": "string",
          "enum": ["neutral", "positive", "frustrated", "angry"],
          "description": "Detected emotional sentiment of the customer."
        },
        "escalationRisk": {
          "type": "string",
          "enum": ["low", "medium", "high"],
          "description": "Evaluated risk indicator based on sentiment and issue severity."
        },
        "resolved": {
          "type": "boolean",
          "description": "True if the query was successfully answered autonomously without requiring human intervention."
        },
        "shouldEscalate": {
          "type": "boolean",
          "description": "True if an escalation to a human agent was triggered on this turn."
        },
        "handoffSummary": {
          "type": ["object", "null"],
          "description": "Structured handoff summary card data. Non-null if shouldEscalate is true.",
          "required": ["summary", "keyIssue", "suggestedAction", "customerSentiment"],
          "properties": {
            "summary": {
              "type": "string",
              "description": "2-3 sentence overview of the conversation context."
            },
            "keyIssue": {
              "type": "string",
              "description": "Core problem or request requiring human assistance."
            },
            "suggestedAction": {
              "type": "string",
              "description": "Recommended immediate action for the human support representative."
            },
            "customerSentiment": {
              "type": "string",
              "description": "Summary description of customer emotional state upon transfer."
            }
          }
        }
      }
    }
  }
}
```

##### Standard Autonomous Response Example:
```json
{
  "reply": "I found your order **TG-12345**! It's currently **in transit** and expected to arrive by **July 28th**. The package is with Royal Mail and your tracking number is **RM123456789GB**. Is there anything else I can help you with?",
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

##### Escalation Response Example:
```json
{
  "reply": "I completely understand your frustration regarding the delivery delay, and I'm sorry for the inconvenience. I'm connecting you with a human support specialist right away who will take over our chat.",
  "metadata": {
    "intent": "Escalation",
    "sentiment": "frustrated",
    "escalationRisk": "high",
    "resolved": false,
    "shouldEscalate": true,
    "handoffSummary": {
      "summary": "Customer ordered UltraSound Pro Headphones (Order #TG-12345) on July 15. Package has been in transit with no updates for 5 days. Customer is frustrated about delivery delay.",
      "keyIssue": "Delayed delivery with stagnant tracking updates.",
      "suggestedAction": "Initiate carrier trace with Royal Mail or issue priority replacement shipment.",
      "customerSentiment": "Frustrated - requiring priority agent resolution."
    }
  }
}
```

---

## 4. Error Responses & HTTP Status Codes

### 4.1 HTTP 400 Bad Request
Occurs when the request payload is malformed or missing the required `message` field.
```json
{
  "error": "Bad Request",
  "message": "The request body must contain a non-empty 'message' string."
}
```

### 4.2 HTTP 429 Too Many Requests (Rate Limit Exceeded)
Occurs when the IP address exceeds `RATE_LIMIT_MAX` (default 10) requests within a rolling 1-hour window tracked in `RATE_LIMIT_KV` (`rate:{IP}`). Includes a `Retry-After` HTTP header indicating seconds until retry.
```json
{
  "error": "Too Many Requests",
  "message": "This demo has reached its usage limit. Visit availlogic.com to see how we can build this for your business.",
  "retryAfter": 1840
}
```

### 4.3 HTTP 500 Internal Server Error / 502 Gateway Error
Occurs when the upstream Anthropic API fails or returns an unhandleable response.
```json
{
  "error": "LLM Gateway Error",
  "message": "I'm having a temporary issue. Please try sending your message again."
}
```

---

## 5. System Prompt Contract & Metadata Extraction

The Cloudflare Pages Function `functions/api/chat.ts` enforces the following system prompt contract to guarantee that the LLM returns JSON formatted responses adhering strictly to the API contract:

```text
You are TechGear's AI customer support assistant. TechGear is an online electronics retailer selling headphones, keyboards, monitors, chargers, and smart home devices.

## Business Knowledge Base:
- Products: UltraSound Pro Headphones (£149), MechType K1 Keyboard (£89), ClearView 27" Monitor (£349), PowerDock Pro (£39), SmartHub Mini (£69, Out of Stock).
- Orders: 
  - TG-12345: UltraSound Pro Headphones, shipped July 17, In Transit, ETA July 28, Royal Mail RM123456789GB.
  - TG-67890: MechType K1 Keyboard, Delivered July 14.
  - TG-11111: ClearView Monitor, Processing, ETA Aug 1.
  - Any other order: State order is processing and will ship in 1-2 business days.
- Policies: 30-day return window, original packaging required, free returns, 5-7 day refund processing, 2-year warranty on all items.

## Rules:
1. Always use British English. Use polite, concise, and empathetic language.
2. Format conversational replies in plain text with **bold** for key info (prices, order IDs, dates, tracking numbers).
3. If the user requests a human, exhibits strong frustration, or has a complex dispute, set shouldEscalate: true and construct a handoffSummary.

## CRITICAL: Output Format:
You MUST respond ONLY with a valid JSON object matching this exact structure (no markdown wrapper, no pre-text, no post-text):
{
  "reply": "Conversational reply string",
  "metadata": {
    "intent": "Order Status" | "Return Request" | "Product Inquiry" | "Escalation" | "General",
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

---

## 6. Client API Utility Contract (`src/utils/api.ts`)

The client application wraps all fetch calls in `src/utils/api.ts` to ensure consistent error handling and automatic end-to-end latency measurement:

```typescript
export interface ChatApiResponse {
  reply: string;
  metadata: ChatMetadata;
  latencyMs: number;
}

export async function sendChatMessage(
  message: string,
  history: ChatMessage[]
): Promise<ChatApiResponse> {
  const startTime = performance.now();
  
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, conversationHistory: history }),
  });

  const endTime = performance.now();
  const latencyMs = Math.round(endTime - startTime);

  if (response.status === 429) {
    throw new RateLimitError('Demo limit reached');
  }

  if (!response.ok) {
    throw new ApiError('Failed to process message');
  }

  const data = await response.json();
  return { ...data, latencyMs };
}
```
