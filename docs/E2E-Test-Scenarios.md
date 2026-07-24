# End-to-End (E2E) Test Scenarios Specification: TechGear Customer Support Widget

> **Project**: TechGear Customer Support AI Demonstration  
> **Subdomain**: `support.availlogic.com`  
> **Framework**: Playwright Automation  
> **Document Version**: 1.0  
> **Status**: Approved QA Specification  
> **Author**: Senior QA Architect (`availlogic.com`)  

---

## 1. Executive Summary

This document specifies the End-to-End (E2E) browser automation suite for the **TechGear Support Chat Widget**. Derived directly from `docs/User-Flows.md`, these scenarios simulate multi-turn customer journeys, UI state transitions, responsive viewport drawer mechanics, context-preserving agent escalations, and rate limit boundaries across Desktop, Tablet, and Mobile viewports.

---

## 2. E2E Test Scenarios

### 2.1 E2E Journey 1: Orientation & Quick Action Exploration (User Flow 3.1)

#### Scenario ID: `E2E-FLOW-01`
- **User Journey**: Initial landing page orientation and quick action execution.
- **Viewports**: Desktop (1280x800), Tablet (768x1024), Mobile (375x667).
- **Steps**:
  1. Open browser and navigate to `https://support.availlogic.com`.
  2. Assert Topbar renders AvailLogic logo, title "Support Chat Demo", and return link.
  3. Assert Scene Header displays TechGear logo and Teal-600 styling.
  4. Assert AI welcome greeting displays with explicit AI disclosure:
     > *"Hi! I'm TechGear's AI assistant. I can help you with order tracking, returns, product questions, and more. What can I help you with today?"*
  5. Assert 4 quick action pills render below greeting: `Check Order Status`, `Returns & Refunds`, `Product Questions`, `Contact Human Agent`.
  6. Click pill `[Returns & Refunds]`.
  7. Verify pill text appends to chat stream as user turn.
  8. Verify animated typing indicator appears, followed by AI policy reply detailing 30-day return window, original packaging, and free return shipping.
  9. Assert Insights Panel updates metrics: Intent = `Return Request`, Turn Count = `1`, Latency = positive value (e.g. `1.3s`).
- **Target Outcome**: User successfully learns assistant capabilities and resolves return policy query via quick action pill in sub-2.0s.

---

### 2.2 E2E Journey 2: Multi-Turn Order Tracking (User Flow 3.2)

#### Scenario ID: `E2E-FLOW-02`
- **User Journey**: Multi-turn conversation inquiring about an order, prompting for order number, and retrieving tracking info.
- **Viewports**: Desktop (1280x800), Mobile (375x667).
- **Steps**:
  1. Navigate to demo URL.
  2. Type in chat input: `"I'd like to check on my recent order."` and press `Enter`.
  3. Verify bot prompts: *"Please provide your order number (e.g., TG-XXXXX)."*
  4. Type in chat input: `"My order number is TG-12345"` and click Send.
  5. Verify typing indicator displays during `/api/chat` call.
  6. Verify bot response contains:
     - Order status: **In Transit**
     - Product: **UltraSound Pro Headphones**
     - ETA: **28 July**
     - Carrier: **Royal Mail** (`RM123456789GB`)
  7. Verify Insights Sidebar updates:
     - Intent: `Order Status`
     - Sentiment: `Neutral` (Teal badge)
     - Turn Count: `2`
     - Resolved Count: `1`
- **Target Outcome**: User completes 2-turn order tracking workflow with 100% accurate data retrieval from mock order DB.

---

### 2.3 E2E Journey 3: Product Specification & Stock Inquiry (User Flow 3.4)

#### Scenario ID: `E2E-FLOW-03`
- **User Journey**: Inquiring about electronics specifications and handling out-of-stock items.
- **Viewports**: Desktop (1280x800).
- **Steps**:
  1. Navigate to demo URL.
  2. Type: `"What are the specs and price for the MechType K1 Keyboard?"` and submit.
  3. Verify bot reply contains price **£89**, features **Mechanical switches**, **RGB backlight**, and **Hot-swappable** specs.
  4. Type: `"Do you have the SmartHub Mini in stock?"` and submit.
  5. Verify bot reply states **SmartHub Mini** is **Out of Stock** (£69 price) and offers restock advice.
  6. Verify Insights Sidebar updates Intent to `Product Inquiry` and keeps Status as `AI Handling`.
- **Target Outcome**: Accurate product detail delivery and stock status handling without hallucinated availability.

---

### 2.4 E2E Journey 4: Intelligent Escalation & Context Handoff (User Flow 3.5)

#### Scenario ID: `E2E-FLOW-04`
- **User Journey**: Frustrated shopper demanding human agent, triggering intelligent escalation and context-preserving Handoff Summary Cards.
- **Viewports**: Desktop (1280x800), Tablet (768x1024), Mobile (375x667).
- **Steps**:
  1. Navigate to demo URL.
  2. Submit Turn 1: `"Where is order TG-12345?"` → Bot returns tracking details.
  3. Submit Turn 2 (Frustrated): `"This is ridiculous! The package was shipped 5 days ago and hasn't moved. Connect me to a real person NOW!"`.
  4. Observe response rendering:
     - Bot outputs empathetic transition reply: *"I completely understand your frustration... I am transferring you to a human agent right now."*
     - Inline `HandoffCard` renders within chat stream detailing:
       - Summary: Recap of order `TG-12345` delivery delay inquiry.
       - Customer Sentiment: Frustrated / Urgent badge.
       - Key Issue: Stagnant shipping status for `TG-12345`.
       - Suggested Action: Priority carrier trace with Royal Mail or express replacement.
     - Agent connection confirmation banner displays below card.
  5. Inspect Insights Sidebar (Desktop / Tablet drawer):
     - Status updates from `AI Handling` to `Escalated to Agent` (Amber/Red badge).
     - Escalation Risk updates to `High`.
     - Sidebar renders matching `HandoffCard` under "Handoff Summary" section.
- **Target Outcome**: Zero context loss upon escalation; full handoff card visibility inline and in sidebar.

---

### 2.5 E2E Journey 5: Responsive Viewport & Drawer Mechanics (User Flow 4.2)

#### Scenario ID: `E2E-FLOW-05`
- **User Journey**: Responsive layout validation and slide-over drawer interactions on Tablet and Mobile viewports.
- **Viewports**: Tablet (768x1024), Mobile (375x667).
- **Steps**:
  1. Set Playwright viewport to **768x1024** (Tablet).
  2. Verify full-width chat stream. Assert fixed right sidebar is hidden.
  3. Assert top-right floating button `[📊 Insights]` is visible.
  4. Click `[📊 Insights]`. Assert slide-over drawer opens smoothly with dimmed backdrop.
  5. Click dimmed backdrop. Assert drawer closes.
  6. Set Playwright viewport to **375x667** (Mobile).
  7. Submit chat query. Verify inline handoff cards and bubbles fit within 375px width without horizontal scrollbars.
  8. Verify `[View Real-Time Insights]` trigger appears below input box.
- **Target Outcome**: Flawless responsive layout adaptability across all target device breakpoints.

---

### 2.6 E2E Journey 6: Usage Limit Boundary & HTTP 429 Lockdown (User Flow 4.3)

#### Scenario ID: `E2E-FLOW-06`
- **User Journey**: Simulating rate limit enforcement after 30 requests/hour.
- **Viewports**: Desktop (1280x800).
- **Steps**:
  1. Programmatically execute 30 chat requests from test IP.
  2. Submit 31st request via chat input.
  3. Verify API returns HTTP 429 status code.
  4. Verify `RateLimitBanner` displays across top of chat interface:
     > *"This demo has reached its usage limit. Visit availlogic.com to see how we can build this for your business."*
  5. Assert chat input box and quick action buttons are disabled (`disabled={true}`).
- **Target Outcome**: Protect system resources and gracefully present commercial upgrade message when demo rate limit is reached.
