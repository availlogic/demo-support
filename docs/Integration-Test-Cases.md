# Integration Test Cases Specification: TechGear Customer Support Widget

> **Project**: TechGear Customer Support AI Demonstration  
> **Subdomain**: `support.availlogic.com`  
> **Base URL**: `https://support.availlogic.com/api`  
> **Document Version**: 1.0  
> **Status**: Approved QA Specification  
> **Author**: Senior QA Architect (`availlogic.com`)  

---

## 1. Executive Summary

This document specifies the integration test suite for the **TechGear Support Chat Widget**. It focuses on validating system boundaries:
- Frontend client (`api.ts`) ↔ Edge API (`/api/chat`) contract compliance.
- Cloudflare Pages Functions edge runtime ↔ Anthropic Messages API (`claude-3-5-sonnet-20241022`).
- Edge middleware (`_middleware.ts`) ↔ Cloudflare KV rate limiting (`RATE_LIMIT_KV`).
- LLM system prompt reasoning ↔ Static mock datasets (`orders.ts`, `products.ts`).

---

## 2. Boundary Architecture & Target Contracts

```
┌─────────────────┐   POST /api/chat   ┌───────────────────────┐
│                 ├───────────────────►│  _middleware.ts       │
│  React Client   │                    │  - Rate Limit (KV)    │
│  (api.ts)       │◄───────────────────┤  - CORS & IP Inject   │
└─────────────────┘   JSON Metadata    └───────────┬───────────┘
                                                   │ (Pass)
                                                   ▼
┌─────────────────┐                    ┌───────────────────────┐
│ Anthropic API   │◄───────────────────┤  functions/api/chat.ts│
│ (Claude 3.5)    │  POST /v1/messages │  - System Prompt      │
└────────┬────────┘                    │  - Mock DB Context    │
         │                             │  - Schema Validation  │
         └────────────────────────────►└───────────────────────┘
```

---

## 3. Integration Test Scenarios

### 3.1 Endpoint Contract Validation (`POST /api/chat`)

#### Scenario ID: `IT-API-01`
- **Boundary**: React Client (`utils/api.ts`) ↔ Edge Endpoint (`functions/api/chat.ts`).
- **Objective**: Validate HTTP 200 OK success response schema structure for standard autonomous turn.
- **Request Payload**:
  ```json
  {
    "message": "Where is order TG-12345?",
    "conversationHistory": []
  }
  ```
- **Verification Steps**:
  1. Dispatch `POST /api/chat` request with valid `Content-Type: application/json`.
  2. Validate response HTTP status code is `200 OK`.
  3. Validate JSON schema compliance:
     - Root object contains `reply` (string) and `metadata` (object).
     - `metadata.intent` matches enum `["Order Status", "Return Request", "Product Inquiry", "Escalation", "General"]`.
     - `metadata.sentiment` matches enum `["neutral", "positive", "frustrated", "angry"]`.
     - `metadata.escalationRisk` matches enum `["low", "medium", "high"]`.
     - `metadata.resolved` is boolean (`true`).
     - `metadata.shouldEscalate` is boolean (`false`).
     - `metadata.handoffSummary` is strictly `null`.
- **Failure Resilience**: If JSON parsing fails on edge, default fallback metadata schema must be returned without HTTP 500.

---

### 3.2 Mock Database Data Integrity (`orders.ts` & `products.ts`)

#### Scenario ID: `IT-DB-01`
- **Boundary**: `functions/api/chat.ts` ↔ Mock Order DB (`src/data/orders.ts`).
- **Objective**: Verify exact order attribute retrieval for pre-loaded orders.
- **Test Matrix**:

| Order Number Input | Expected Status | Expected Carrier | Expected Tracking # | Expected ETA |
| :--- | :--- | :--- | :--- | :--- |
| `TG-12345` | **In Transit** | Royal Mail | `RM123456789GB` | 28 July |
| `TG-67890` | **Delivered** | Royal Mail | `RM987654321GB` | 14 July |
| `TG-11111` | **Processing** | Royal Mail | Pending | 1 August |
| `TG-99999` (Unknown) | **Simulated Processing** | Standard Carrier | N/A | 1-2 business days |

- **Verification Steps**:
  1. Submit chat request for each order number in matrix.
  2. Verify returned `reply` string contains bolded status, carrier, tracking number, and ETA matching matrix exactly.
  3. Verify no hallucinated order numbers or dates are introduced (BR-3 compliance).

#### Scenario ID: `IT-DB-02`
- **Boundary**: `functions/api/chat.ts` ↔ Mock Product Catalog (`src/data/products.ts`).
- **Objective**: Verify technical specs, price currency (GBP £), and stock status retrieval.
- **Test Matrix**:

| Product Name Input | Target Price | Key Feature Assertion | Stock Status |
| :--- | :--- | :--- | :--- |
| `UltraSound Pro Headphones` | £149 | Wireless ANC, 40hr battery | `inStock: true` |
| `MechType K1 Keyboard` | £89 | Mechanical switches, RGB | `inStock: true` |
| `ClearView 27" Monitor` | £349 | 4K IPS, 144Hz refresh rate | `inStock: true` |
| `PowerDock Pro` | £39 | 3-in-1 wireless charger, MagSafe | `inStock: true` |
| `SmartHub Mini` | £69 | Smart home hub | `inStock: false` (**Out of Stock**) |

- **Verification Steps**:
  1. Submit prompt querying specs for each product.
  2. Verify `reply` contains correct price in British Pounds (£) and feature highlights.
  3. For `SmartHub Mini`, verify response explicitly states out-of-stock status without hallucinating availability.

---

### 3.3 Escalation & Handoff Summary Schema Generation

#### Scenario ID: `IT-ESC-01`
- **Boundary**: LLM Reasoning Engine ↔ Structured Metadata Handoff Summary.
- **Objective**: Validate complete non-null `handoffSummary` object generation when `shouldEscalate = true`.
- **Request Trigger**: High frustration input `"I'm furious! My package TG-12345 has been stuck for days and I want a human representative now!"`.
- **Verification Steps**:
  1. Dispatch POST request with frustrated sentiment payload.
  2. Assert `metadata.shouldEscalate` is `true`.
  3. Assert `metadata.escalationRisk` is `high`.
  4. Assert `metadata.handoffSummary` is **NON-NULL** and contains strictly typed fields:
     - `summary`: Non-empty string (2-3 sentences).
     - `keyIssue`: Identifies delayed package delivery for `TG-12345`.
     - `suggestedAction`: Recommends concrete agent step (e.g., carrier trace / priority reshipment).
     - `customerSentiment`: Describes frustrated emotional state upon transfer.

---

### 3.4 Rate Limiting KV Storage & HTTP 429 Edge Enforcement

#### Scenario ID: `IT-KV-01`
- **Boundary**: Edge Middleware (`_middleware.ts`) ↔ Cloudflare KV (`RATE_LIMIT_KV`).
- **Objective**: Verify IP timestamp array logging, sliding window filtering, expiration TTL, and HTTP 429 enforcement.
- **Preconditions**: Test harness mocking `RATE_LIMIT_KV` namespace.
- **Steps**:
  1. Execute 10 sequential requests from simulated IP `192.168.1.100`.
  2. Verify requests 1 through 10 return HTTP 200 OK.
  3. Inspect KV key `rate:192.168.1.100` -> Array contains 10 millisecond timestamps.
  4. Execute 11th request from same IP within the same hour.
- **Expected Result**:
  - Request 11 is intercepted by `_middleware.ts`.
  - HTTP status code `429 Too Many Requests` is returned immediately without invoking LLM endpoint.
  - Response headers contain `Retry-After` header indicating remaining seconds.
  - Response body contains JSON error object:
    ```json
    {
      "error": "Too Many Requests",
      "message": "This demo has reached its usage limit. Visit availlogic.com to see how we can build this for your business.",
      "retryAfter": 3600
    }
    ```

---

### 3.5 External LLM Provider Failure & Timeout Fallbacks

#### Scenario ID: `IT-FALLBACK-01`
- **Boundary**: Edge Function (`chat.ts`) ↔ Anthropic API (`v1/messages`).
- **Objective**: Validate graceful degradation when LLM service times out or returns HTTP 500.
- **Preconditions**: Mock Anthropic API endpoint to throw 500 error or delay response beyond 5.0s.
- **Steps**:
  1. Send chat message from frontend client.
- **Expected Result**:
  - Edge function catches exception cleanly.
  - Returns HTTP 200 with fallback JSON payload:
    ```json
    {
      "reply": "I'm having a temporary issue connecting to my service. Please try sending your message again.",
      "metadata": {
        "intent": "General",
        "sentiment": "neutral",
        "escalationRisk": "low",
        "resolved": false,
        "shouldEscalate": false,
        "handoffSummary": null
      }
    }
    ```
  - Frontend renders clean error notification without crashing UI tree.
