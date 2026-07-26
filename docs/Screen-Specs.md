# Screen Specifications: TechGear Customer Support Widget

> **Project**: TechGear Customer Support AI Demonstration  
> **Subdomain**: `support.availlogic.com`  
> **Service**: Customer AI  
> **Document Version**: 1.0  
> **Status**: Approved / Implementation-Ready  

---

## 1. Overview & System Screen Index

This document provides complete, implementation-ready component and state specifications for all five core screen views in the TechGear Support Chat Widget:

1. **Screen 1**: Main Support Chat Workspace Container (Top bar, Scene header, layout split)
2. **Screen 2**: Interactive Chat Stream & Quick Action Area
3. **Screen 3**: Operational Telemetry & Insights Panel (Desktop fixed & Tablet drawer)
4. **Screen 4**: Context-Preserving Handoff Summary Card (Inline & Sidebar)
5. **Screen 5**: Rate Limit (HTTP 429) & Error Boundary Overlay

---

## 2. Screen 1: Main Support Chat Workspace Container

### 2.1 Screen Overview
- **Screen Name**: Support Chat Workspace (`WorkspaceContainer`)
- **Purpose**: Main wrapper container providing global navigation, branding headers, and viewport-adaptive layout structure.
- **User Goals**: Navigate demo, view TechGear brand context, interact with assistant across desktop, tablet, or mobile devices.

### 2.2 Layout & Hierarchy
- **Header Topbar**: Full-width fixed top section containing AvailLogic logo (left), central demo title ("Support Chat Demo"), and return link to `availlogic.com` (right).
- **Scene Header**: Branded hero box below topbar with TechGear logo, title ("TechGear Customer Support"), and subtitle tagline ("Premium electronics, delivered fast.").
- **Dual Container**: Main content area holding Chat Interface (left/primary) and Insights Telemetry (right/secondary).

### 2.3 Responsive Behavior
- **Desktop (>= 1024px)**: Dual-column grid split: Chat Stream (~60% width, min 580px) and Insights Sidebar (~40% width, min 380px).
- **Tablet (768px - 1023px)**: Full-width Chat Stream. Top-right floating toggle button `[📊 Insights]` triggers slide-over drawer overlay.
- **Mobile (< 768px)**: Full-width Chat Stream. Compact `[View Real-Time Insights]` button positioned below chat input field.

### 2.4 Component Specs & Interaction Rules
| Component ID | Component Name | Behavior & Visibility Rules | Interaction Specs |
| :--- | :--- | :--- | :--- |
| `topbar-brand` | AvailLogic Logo & Return Link | Pinned to top. Always visible. | Click navigates to `https://availlogic.com`. |
| `scene-header` | TechGear Hero Header | Visible on page load. Uses Teal-600 accent. | Static display; non-clickable. |
| `drawer-toggle` | Tablet/Mobile Drawer Button | Hidden on Desktop. Visible on Tablet & Mobile. | Click opens Insights slide-over drawer. |

---

## 3. Screen 2: Interactive Chat Stream & Quick Action Area

### 3.1 Screen Overview
- **Screen Name**: Chat Stream View (`ChatStreamView`)
- **Purpose**: Primary conversational interface supporting multi-turn text interaction, quick action triggers, typing indicators, and message history.
- **User Goals**: Send queries, receive sub-2.0s AI responses, click suggested quick action pills.

### 3.2 Component Breakdown
1. **Welcome Message Bubble**:
   - Bot avatar icon (Teal-600 robot/headset icon).
   - EU AI Act Article 50 disclosure text.
   - Background: Teal-50 (`#F0FDFA`), Border: Teal-200 (`#CCFBF1`).
2. **Quick Action Pills Grid**:
   - 4 pill buttons rendered in a 2x2 grid (mobile/tablet) or inline wrap (desktop):
     - `Check Order Status`
     - `Returns & Refunds`
     - `Product Questions`
     - `Contact Human Agent`
   - Style: Outlined in Teal-600 (`#0D9488`), White background. Hover: Fills Teal-600 with white text.
3. **Chat Message Stream**:
   - **User Messages**: Aligned right. Blue-50 background (`#EFF6FF`), Blue-900 text (`#1E3A8A`), rounded corners with bottom-right notch.
   - **Bot Messages**: Aligned left with avatar. Slate-50 background (`#F8FAFC`), Slate-800 text (`#1E293B`), formatted bold text for key terms.
4. **Typing Indicator**:
   - Displayed while waiting for `/api/chat` response.
   - Three animated pulsing dots inside a left-aligned Teal-50 bubble.
5. **Chat Input Bar**:
   - Text input box (`aria-label="Ask a question..."`, placeholder: *"Ask about orders, returns, specs..."*).
   - Send button with arrow icon (`→`). Minimum touch target 44x44px.

### 3.3 Input Validation & Rules
- **Validation 1**: Empty or whitespace-only strings disable the Send button (`disabled={!input.trim()}`).
- **Validation 2**: Max character length constraint: 500 characters per message.
- **Validation 3**: Multi-turn history limit: Session retains up to last 10 turns.

### 3.4 Screen States Matrix
| State Name | Trigger / Condition | UI Representation |
| :--- | :--- | :--- |
| **Initial / Empty** | Page load | Bot Welcome message + 4 Quick Action pills displayed. Input ready. |
| **User Inputting** | User typing in input box | Send button turns active Teal-600 color. |
| **Submitting / Loading** | Form submitted / Quick Action clicked | Input disabled. Animated typing indicator dots visible in stream. |
| **Populated** | API returns response | New bot message bubble appends to bottom of stream. Auto-scrolls to bottom. |
| **Escalated State** | Escalation trigger met | Inline Handoff Summary Card appends, followed by Agent Transfer notice. |
| **Rate Limited (429)** | Exceeded `RATE_LIMIT_MAX` req/hr | Chat input disabled with rate limit banner across header. |

---

## 4. Screen 3: Operational Telemetry & Insights Panel

### 4.1 Screen Overview
- **Screen Name**: Live Insights Panel (`InsightsPanel`)
- **Purpose**: Real-time business value telemetry sidebar showing intent classification, sentiment analysis, turn metrics, latency, and escalation risk scores.
- **User Goals**: Observe live operational metrics update turn-by-turn.

### 4.2 Layout & Component Specifications
1. **Header Tile**: Title "Conversation Insights", subtext "Real-time AI telemetry".
2. **Telemetry Metrics Grid**:
   - **Intent Badge**: Displays current intent (`Order Status`, `Return Request`, `Product Inquiry`, `Escalation`, `General`). Accent: Slate-100 pill.
   - **Sentiment Indicator**: Color-coded badge:
     - `Neutral`: Teal/Slate tint (`#F0FDFA` / `#0D9488`)
     - `Positive`: Green tint (`#F0FDF4` / `#16A34A`)
     - `Frustrated`: Amber tint (`#FFFBEB` / `#D97706`)
     - `Angry`: Red tint (`#FEF2F2` / `#DC2626`)
   - **Turn Counter**: Numerical counter displaying current active turn count (e.g., `3`).
   - **Handling Status**: Badge showing `AI Handling` (Teal) or `Escalated to Agent` (Amber/Red).
3. **Performance Metrics Card**:
   - **Response Latency**: Client-measured latency (e.g., `1.4s`).
   - **Questions Resolved**: Counter incremented upon successful query resolution.
   - **Escalation Risk**: Indicator bar (`Low` / `Medium` / `High`).

### 4.3 Screen States
- **Empty State**: Displays placeholder text *"Start a conversation to see real-time insights"* prior to first turn.
- **Active State**: Flash highlight animation on metric cards whenever values update post-turn.

---

## 5. Screen 4: Context-Preserving Handoff Summary Card

### 5.1 Screen Overview
- **Screen Name**: Handoff Summary Card (`HandoffSummaryCard`)
- **Purpose**: Structured executive summary generated automatically upon human agent escalation to prevent customer repetition.
- **User Goals**: Review summarized issue, customer sentiment, and recommended agent resolution actions.

### 5.2 Card Structure & Fields
- **Container Styling**: Amber-50 background (`#FFFBEB`), Amber-500 left accent border (`#F59E0B`), Slate-900 text.
- **Header**: Icon (Headset) + Title *"Handoff Summary Card"* + Badge *"Escalated"*.
- **Field 1: Conversation Summary**: 2-3 sentence AI summary of what transpired during the chat.
- **Field 2: Customer Sentiment**: Current emotional state tag (e.g., `Frustrated - Delivery Delay`).
- **Field 3: Key Issue**: Identified core issue (e.g., `Order #TG-12345 in transit past estimated delivery date`).
- **Field 4: Suggested Action**: Actionable step for human agent (e.g., `Check Royal Mail tracking status and offer complimentary express re-shipment`).

### 5.3 Visibility Rules & Locations
- **Inline Location**: Renders directly inside the chat stream (`Screen 2`) immediately following the AI's transfer statement.
- **Sidebar Location**: Renders inside the Insights Panel (`Screen 3`) under a dedicated "Handoff Summary" card header on Desktop and Tablet views.

---

## 6. Screen 5: Rate Limit (HTTP 429) & Error Overlay

### 6.1 Screen Overview
- **Screen Name**: System Error & Limit Banner (`ErrorOverlay`)
- **Purpose**: Communicate system usage boundaries or network disruptions without breaking page layout.

### 6.2 Component Specs & States
1. **Rate Limit Banner (HTTP 429)**:
   - **Trigger**: 30 requests/hour limit reached per IP.
   - **Appearance**: Red-50 background (`#FEF2F2`), Red-600 border, lock icon.
   - **Text**: *"This demo has reached its usage limit. Visit availlogic.com to see how we can build this for your business."*
   - **Behavior**: Disables chat text input and quick action pills.
2. **Network Error Alert**:
   - **Trigger**: Fetch request timeout or 500 API failure.
   - **Appearance**: Toast alert banner above chat input with retry button `[Try Again]`.
