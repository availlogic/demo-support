# Functional Test Cases Specification: TechGear Customer Support Widget

> **Project**: TechGear Customer Support AI Demonstration  
> **Subdomain**: `support.availlogic.com`  
> **Service**: Customer AI  
> **Document Version**: 1.0  
> **Status**: Approved QA Specification  
> **Author**: Senior QA Architect (`availlogic.com`)  

---

## 1. Overview

This document specifies the complete functional test suite for the **TechGear Support Chat Widget**. It provides deterministic, traceable test cases for UI component states, user interaction flows, quick action triggers, telemetry sidebar metrics, handoff summary cards, and viewport responsiveness across Desktop, Tablet, and Mobile viewports.

---

## 2. Test Case Suite

### 2.1 Workspace Header & Brand Navigation (Screen 1)

#### Feature: Topbar & AvailLogic Exit Link
- **Test Case ID**: `FT-NAV-01`
- **Feature Name**: Topbar Brand Header Rendering
- **Preconditions**: Browser navigates to `https://support.availlogic.com`.
- **Steps**:
  1. Observe the top header bar area.
  2. Inspect AvailLogic logo, demo title string ("Support Chat Demo"), and return link (`availlogic.com`).
- **Expected Result**: Topbar renders fixed at top. Title reads "Support Chat Demo". Return link points to `https://availlogic.com`. No marketing CTAs or sales popups are present.
- **Priority**: High

#### Feature: Scene Header Branding
- **Test Case ID**: `FT-NAV-02`
- **Feature Name**: TechGear Merchant Hero Branding
- **Preconditions**: Page loaded.
- **Steps**:
  1. Inspect the hero header container directly below the topbar.
- **Expected Result**: Displays TechGear logo, title "TechGear Customer Support", tagline "Premium electronics, delivered fast.", and Teal-600 (`#0D9488`) accent styling.
- **Priority**: Medium

---

### 2.2 Chat Stream & Quick Action Guidance (Screen 2)

#### Feature: Initial Welcome Greeting & AI Disclosure
- **Test Case ID**: `FT-CHAT-01`
- **Feature Name**: EU AI Act Art. 50 Initial Disclosure Greeting
- **Preconditions**: Fresh application session load.
- **Steps**:
  1. Observe the chat stream area on initial render.
- **Expected Result**: AI bot welcome message renders automatically:
  > *"Hi! I'm TechGear's AI assistant. I can help you with order tracking, returns, product questions, and more. What can I help you with today?"*
  Bot avatar is displayed next to Teal-50 tinted bubble (`#F0FDFA`).
- **Priority**: **Critical**

#### Feature: Quick Action Pills Rendering & Submission
- **Test Case ID**: `FT-CHAT-02`
- **Feature Name**: Quick Action Pill Click Submission
- **Preconditions**: Welcome greeting displayed.
- **Steps**:
  1. Verify 4 quick action pills render below welcome message: `[Check Order Status]`, `[Returns & Refunds]`, `[Product Questions]`, `[Contact Human Agent]`.
  2. Click `[Check Order Status]`.
- **Expected Result**: Pill text "Check Order Status" is submitted into chat stream as a user message (Blue-50 bubble). API request is initiated, and animated typing indicator appears.
- **Priority**: High

#### Feature: Chat Input Validation - Empty & Whitespace
- **Test Case ID**: `FT-CHAT-03`
- **Feature Name**: Empty & Whitespace Input Guard
- **Preconditions**: Chat interface rendered.
- **Steps**:
  1. Clear text input box.
  2. Observe Send button state.
  3. Enter 5 space characters (`"     "`).
  4. Attempt to click Send button or press `Enter`.
- **Expected Result**: Send button remains disabled (`disabled={true}`). Form submission is prevented. No empty messages append to stream.
- **Priority**: High

#### Feature: Chat Input Validation - Character Limit (ISSUE-01)
- **Test Case ID**: `FT-CHAT-04`
- **Feature Name**: Maximum Character Input Constraint
- **Preconditions**: Chat interface rendered.
- **Steps**:
  1. Paste a 550-character string into the chat input field.
  2. Observe input field length and character counter/constraint.
- **Expected Result**: Input text is truncated at **500 characters** (`maxLength={500}`). User cannot type beyond 500 characters on frontend.
- **Priority**: Medium

#### Feature: Multi-Turn Conversation Memory Cap (ISSUE-02)
- **Test Case ID**: `FT-CHAT-05`
- **Feature Name**: 10-Turn (20 Message) History Truncation
- **Preconditions**: Active chat session.
- **Steps**:
  1. Submit 12 consecutive chat turns (24 messages total).
  2. Inspect request payload sent to `/api/chat` on the 12th turn.
- **Expected Result**: `conversationHistory` array transmitted to API retains strictly the last 10 turns (20 role/content message items). Earlier turns are truncated from request state.
- **Priority**: High

#### Feature: Typing Indicator Loading State
- **Test Case ID**: `FT-CHAT-06`
- **Feature Name**: 3-Dot Animated Loading State
- **Preconditions**: User prompt submitted.
- **Steps**:
  1. Submit query "What is your return window?".
  2. Observe chat stream prior to API response return.
- **Expected Result**: Animated 3-dot pulsing typing indicator bubble displays at bottom of stream. Send button is disabled (`isSubmitting = true`).
- **Priority**: Medium

---

### 2.3 Operational Telemetry & Insights Panel (Screen 3)

#### Feature: Initial Telemetry Empty State
- **Test Case ID**: `FT-TEL-01`
- **Feature Name**: Insights Panel Initial State
- **Preconditions**: Fresh session load on Desktop (>= 1024px).
- **Steps**:
  1. Observe `InsightsSidebar` panel in right column (~40% width).
- **Expected Result**: Panel displays empty state notice (*"Start a conversation to see real-time insights."*). Metrics default to `--` or `0`.
- **Priority**: Medium

#### Feature: Live Metrics Update on Turn Completion
- **Test Case ID**: `FT-TEL-02`
- **Feature Name**: Turn Telemetry Metric Sync
- **Preconditions**: User submits "Where is my order TG-12345?".
- **Steps**:
  1. Wait for bot response.
  2. Inspect `InsightsSidebar` metrics.
- **Expected Result**:
  - Intent: `Order Status`
  - Sentiment: `Neutral` (Teal badge)
  - Turn Count: `1`
  - Response Time: Displays positive latency value in seconds (e.g., `1.4s`)
  - Status: `AI Handling`
  - Questions Resolved: `1`
  - Escalation Risk: `Low`
- **Priority**: **Critical**

#### Feature: Sentiment Badge Color-Coding
- **Test Case ID**: `FT-TEL-03`
- **Feature Name**: Sentiment Badge Visual Indicator Mapping
- **Preconditions**: Active chat turns with varying sentiment.
- **Steps**:
  1. Test Neutral sentiment response → Verify Teal/Slate badge.
  2. Test Positive sentiment response → Verify Green badge (`#22C55E`).
  3. Test Frustrated sentiment response → Verify Amber badge (`#F59E0B`).
  4. Test Angry sentiment response → Verify Red badge (`#EF4444`).
- **Expected Result**: Sentiment badge background and text colors update dynamically to match classified sentiment value.
- **Priority**: High

---

### 2.4 Context-Preserving Handoff Summary Card (Screen 4)

#### Feature: Escalation Triggering & Inline Summary Card
- **Test Case ID**: `FT-ESC-01`
- **Feature Name**: Explicit Escalation Request & Inline HandoffCard
- **Preconditions**: Active chat stream.
- **Steps**:
  1. Type and submit: *"I want to speak to a human agent right now!"*.
  2. Observe response metadata and chat stream.
- **Expected Result**:
  - AI returns empathetic transition text.
  - Inline `HandoffCard` renders within chat stream containing:
    - **Conversation Summary**: 2-3 sentence recap.
    - **Customer Sentiment**: Frustrated / Urgent badge.
    - **Key Issue**: Agent transfer request.
    - **Suggested Action**: Connect to human agent.
  - Agent connection banner appears: *"You've been connected to the next available agent..."*.
- **Priority**: **Critical**

#### Feature: Persistent Sidebar Handoff Summary Card
- **Test Case ID**: `FT-ESC-02`
- **Feature Name**: Sidebar Handoff Summary Card Synchronization
- **Preconditions**: Escalation triggered (`shouldEscalate: true`).
- **Steps**:
  1. Observe `InsightsSidebar` on Desktop / Tablet drawer.
- **Expected Result**:
  - Status changes from `AI Handling` to `Escalated to Agent` (Amber/Red badge).
  - Escalation Risk displays `High`.
  - Handoff Summary Card renders inside sidebar under "Handoff Summary" section, mirroring inline details.
- **Priority**: **Critical**

---

### 2.5 Rate Limit Overlay & Error Boundary (Screen 5)

#### Feature: HTTP 429 Rate Limit Enforcement
- **Test Case ID**: `FT-ERR-01`
- **Feature Name**: Rate Limit Exceeded Banner & Input Lockdown
- **Preconditions**: IP timestamp log reaches `RATE_LIMIT_MAX` (default 10) requests within 1 hour in `RATE_LIMIT_KV` (`rate:{IP}`).
- **Steps**:
  1. Submit 11th request from same IP.
  2. Observe chat widget response.
- **Expected Result**:
  - API returns HTTP 429 status.
  - `RateLimitBanner` displays across top of chat interface:
    > *"This demo has reached its usage limit. Visit availlogic.com to see how we can build this for your business."*
  - Chat input field and quick action buttons become disabled (`disabled={true}`).
- **Priority**: **Critical**

#### Feature: Network Failure Graceful Recovery
- **Test Case ID**: `FT-ERR-02`
- **Feature Name**: Client API Network Error Fallback
- **Preconditions**: Simulate network disconnect or 500 Internal Server Error.
- **Steps**:
  1. Submit query "Tell me about headphones".
- **Expected Result**: Typing indicator hides. Inline error notification displays: *"I'm having a temporary issue. Please try sending your message again."*. Input remains enabled for retry.
- **Priority**: High

---

### 2.6 Cross-Viewport Responsive Behaviors

#### Feature: Desktop Layout Split (>= 1024px)
- **Test Case ID**: `FT-RESP-01`
- **Feature Name**: Desktop Dual-Column Split
- **Preconditions**: Viewport width set to 1280px.
- **Steps**:
  1. Inspect workspace layout.
- **Expected Result**: Dual-column grid split visible. Chat stream occupies ~60% (min 580px), Insights Sidebar occupies ~40% (min 380px) on right side. Drawer toggle button is hidden.
- **Priority**: High

#### Feature: Tablet Slide-Over Drawer (768px - 1023px)
- **Test Case ID**: `FT-RESP-02`
- **Feature Name**: Tablet Floating Drawer Toggle
- **Preconditions**: Viewport width set to 768px.
- **Steps**:
  1. Inspect main screen layout → Verify full-width chat stream and top-right `[📊 Insights]` floating button.
  2. Click `[📊 Insights]` button.
  3. Observe drawer animation and backdrop overlay.
  4. Click backdrop or close `[X]` button.
- **Expected Result**: Insights sidebar slides out from right edge with dimmed backdrop. Tapping backdrop or `[X]` smoothly closes drawer.
- **Priority**: High

#### Feature: Mobile Inline Layout (< 768px)
- **Test Case ID**: `FT-RESP-03`
- **Feature Name**: Mobile Compact Layout & Touch Targets
- **Preconditions**: Viewport width set to 375px (iPhone SE).
- **Steps**:
  1. Inspect chat stream and interactive elements.
  2. Verify touch target dimensions of Send button and Quick Action pills.
- **Expected Result**: Layout renders full-width single column. Compact `[View Real-Time Insights]` trigger appears below chat input. All touch targets meet minimum 44x44px requirements. Inline handoff cards render cleanly without horizontal scroll.
- **Priority**: High
