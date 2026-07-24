# User Flows Specification: TechGear Customer Support Widget

> **Project**: TechGear Customer Support AI Demonstration  
> **Subdomain**: `support.availlogic.com`  
> **Service**: Customer AI  
> **Document Version**: 1.0  
> **Status**: Approved / Implementation-Ready  

---

## 1. Overview

### 1.1 Product Goals
The **TechGear Support Chat Widget** delivers 24/7 instant, context-aware AI support for online shoppers inquiring about order tracking, return policies, and product specifications. It demonstrates sub-2.0 second response latency, zero context loss during human agent escalations via real-time Handoff Summary Cards, and live operational telemetry for enterprise CX leaders.

### 1.2 Primary User Types
1. **Online Shopper (e.g., Alex / Marcus)**: End user needing fast, accurate answers regarding orders, returns, or electronics specs.
2. **E-Commerce & CX Leader (e.g., Sarah)**: Enterprise stakeholder evaluating AI customer service automation metrics, intent accuracy, and escalation quality.
3. **Human Support Agent**: CX representative receiving transferred customer sessions alongside auto-generated handoff summaries.

### 1.3 Entry Points
- **Primary Web URL**: `https://support.availlogic.com`
- **Direct Link / Demo Embed**: Standalone landing page hosted on Cloudflare Pages.

---

## 2. Global Navigation & Layout Architecture

```mermaid
flowchart TD
    A[Visitor Lands on support.availlogic.com] --> B{Viewport Size?}
    B -->|Desktop >= 1024px| C[Dual-Column Workspace Layout]
    B -->|Tablet 768px - 1023px| D[Full-Width Chat + Top-Right Floating Drawer Toggle]
    B -->|Mobile < 768px| E[Full-Width Chat + Compact Bottom Insights Trigger + Inline Summary]

    C --> F[Chat Interface Left 60% | Fixed Insights Sidebar Right 40%]
    D --> G[Full-Width Chat Stream | Slide-Over Insights Drawer Overlay]
    E --> H[Full-Width Mobile Chat Stream | Inline Handoff Cards]

    F --> I[Top Bar: AvailLogic Brand & Return Link]
    G --> I
    E --> I
```

---

## 3. User Journeys & Workflows

### 3.1 Flow 1: Welcome Greeting & Initial Orientation

#### User Objective
As an online shopper, I want to understand what the AI assistant can help me with immediately upon entering the chat.

#### Key Specs
- **Starting Point**: Landing page load (`support.availlogic.com`).
- **Trigger**: System page load event.
- **Navigation Sequence**:
  1. Topbar renders AvailLogic logo and return link to `availlogic.com`.
  2. Scene Header presents TechGear branding ("TechGear Customer Support", "Premium electronics, delivered fast.").
  3. Bot streams initial welcome message explicitly disclosing AI nature (EU AI Act Article 50 compliance):
     > *"Hi! I'm TechGear's AI assistant. I can help you with order tracking, returns, product questions, and more. What can I help you with today?"*
  4. Four quick action pills render below the welcome message:
     - `[Check Order Status]`
     - `[Returns & Refunds]`
     - `[Product Questions]`
     - `[Contact Human Agent]`
  5. Telemetry sidebar displays empty state indicator (*"Start a conversation to see real-time insights."*).

#### Decision Points & Branching Logic
- **Action Selection**: User can either click a quick action pill OR type a custom query into the chat input.
  - *If Quick Action Clicked*: Button text is auto-populated and submitted as the user's turn.
  - *If Text Typed*: Custom query is submitted upon `Enter` keypress or Send button click.

#### Error Handling & Recovery
- **Empty Input**: Send button remains disabled when input field is blank or whitespace-only.

#### Sequence Diagram
```mermaid
sequenceDiagram
    autonumber
    actor Shopper as Online Shopper
    participant UI as Chat Widget UI
    participant Telemetry as Telemetry Panel

    Shopper->>UI: Navigates to support.availlogic.com
    UI->>UI: Render Scene Header & Topbar
    UI->>Shopper: Display AI Greeting & 4 Quick Action Pills
    Telemetry->>Shopper: Display Empty State ("Start conversation...")
    Note over Shopper,UI: EU AI Act Art. 50 Disclosure Active
```

---

### 3.2 Flow 2: Order Status Tracking

#### User Objective
As a customer, I want to check the current shipping status, ETA, and tracking details of my purchase using my order number (e.g., `TG-12345`).

#### Workflow Details
- **Starting Point**: Chat Stream after orientation.
- **Trigger**: User inputs query asking about an order or clicks `[Check Order Status]`.
- **Navigation Sequence**:
  1. User prompts: *"What is the status of my order?"*
  2. Bot responds empathetically asking for the order number.
  3. User inputs order number (e.g., `TG-12345`).
  4. System executes lookup against mock Order DB:
     - `TG-12345`: *UltraSound Pro Headphones*, Ordered 15 July, Shipped 17 July, Status: **In Transit**, ETA: **28 July**, Carrier: Royal Mail (`RM123456789GB`).
     - `TG-67890`: *MechType K1 Keyboard*, Status: **Delivered 14 July**.
     - `TG-11111`: *ClearView 27" Monitor*, Status: **Processing**, ETA: **1 August**.
  5. Bot returns detailed order summary formatted with bold attributes and active tracking details.
  6. Live Telemetry Panel updates:
     - Intent: `Order Status`
     - Sentiment: `Neutral` (Teal badge)
     - Turn Count: `+1`
     - Latency: `~1.4s`
     - Status: `AI Handling`
     - Questions Resolved: `+1`

#### Error Handling & Branching
- **Unrecognized Order Number**: If user provides an unknown format (e.g., `TG-99999`), bot gracefully acknowledges:
  > *"I couldn't locate order TG-99999 in our system. Standard orders take 1-2 business days to process. Would you like me to check another order number or connect you with support?"*
- **Missing Order Number**: If user mentions "my package" without a code, bot prompts specifically for the `TG-XXXXX` format.

#### Sequence Diagram
```mermaid
sequenceDiagram
    autonumber
    actor Shopper as Online Shopper
    participant UI as Chat UI
    participant API as /api/chat Endpoint
    participant DB as Mock Order DB
    participant Telemetry as Telemetry Panel

    Shopper->>UI: Clicks "Check Order Status"
    UI->>API: POST /api/chat ("Check order status")
    API-->>UI: Bot reply ("Please provide order # TG-XXXXX")
    Shopper->>UI: Enters "TG-12345"
    UI->>API: POST /api/chat ("TG-12345", history)
    API->>DB: Lookup order "TG-12345"
    DB-->>API: Status: In Transit, ETA: 28 July, Carrier: Royal Mail
    API-->>UI: Response JSON (reply + metadata)
    UI->>Shopper: Display bold order details & Royal Mail tracking
    UI->>Telemetry: Update Intent: Order Status, Sentiment: Neutral, Latency: 1.4s
```

---

### 3.3 Flow 3: Returns & Refunds Guidance

#### User Objective
As a customer, I want to understand TechGear's return window, eligibility conditions, and refund process.

#### Workflow Details
- **Starting Point**: Chat Stream.
- **Trigger**: User clicks `[Returns & Refunds]` or asks *"How do I return an item?"*.
- **Navigation Sequence**:
  1. User prompts: *"What is your return policy?"*
  2. AI engine parses return policy rules from Knowledge Base:
     - **Return Window**: 30 days from delivery date.
     - **Condition**: Items must be in original packaging with all included accessories.
     - **Shipping**: Free return shipping labels provided via support portal.
     - **Refund Timeline**: 5-7 business days back to original payment method after warehouse inspection.
     - **Warranty**: 2-year manufacturer warranty on all electronics.
  3. Bot formats policy steps into bullet points with bold highlights.
  4. Telemetry Panel updates:
     - Intent: `Return Request`
     - Sentiment: `Neutral` / `Positive`
     - Turn Count: `+1`
     - Latency: `~1.3s`

#### Recovery & Edge Cases
- **Damaged Item Claim**: If shopper mentions receiving a broken item, bot acknowledges with empathy and triggers early escalation evaluation.

---

### 3.4 Flow 4: Product Specification & Catalog Inquiry

#### User Objective
As a shopper, I want accurate technical specifications and pricing for TechGear products before making a purchasing decision.

#### Catalog Scope (`src/data/products.ts`)
1. **UltraSound Pro Headphones**: £149 | Wireless ANC, 40-hour battery, Bluetooth 5.3.
2. **MechType K1 Keyboard**: £89 | Mechanical, RGB backlighting, Hot-swappable switches, USB-C/Wireless.
3. **ClearView 27" Monitor**: £349 | 4K IPS display, 144Hz refresh rate, built-in USB-C hub.
4. **PowerDock Pro**: £39 | 3-in-1 wireless charging station, MagSafe compatible.
5. **SmartHub Mini**: £69 | Smart home hub (Zigbee/Thread/WiFi) | **Status: Out of Stock**.

#### Workflow Details
- **Starting Point**: Chat Stream.
- **Trigger**: User asks *"Tell me about the UltraSound Pro Headphones"* or clicks `[Product Questions]`.
- **Navigation Sequence**:
  1. AI retrieves exact specifications from catalog data.
  2. Bot returns price, key features, and compatibility in British English.
  3. If user inquires about **SmartHub Mini**, bot explicitly notes out-of-stock status and offers restock notification guidance.
  4. Telemetry Panel updates:
     - Intent: `Product Inquiry`
     - Status: `AI Handling`

---

### 3.5 Flow 5: Intelligent Escalation & Handoff Summary Card

#### User Objective
As a frustrated customer or user with a complex issue, I want to talk to a human agent without losing conversation context.

#### Escalation Triggers (`shouldEscalate = true`)
1. **Explicit User Request**: Keywords such as *"agent"*, *"human"*, *"person"*, *"talk to representative"*.
2. **High Frustration Trajectory**: Frustrated sentiment detected 3+ times in session state.
3. **Out-of-Scope Complex Issues**: Billing disputes, legal threats, lost packages beyond carrier delivery windows.

#### Workflow Details
- **Starting Point**: Chat Stream during active conversation.
- **Trigger**: User types *"I'm frustrated. My package is delayed and I want to speak to a real person!"*
- **Navigation Sequence**:
  1. AI engine evaluates intent and sentiment:
     - Sentiment: `Frustrated` / `Angry` (Amber/Red badge).
     - Escalation Risk: `High`.
     - `shouldEscalate`: `true`.
  2. AI generates empathetic transition response:
     > *"I completely understand your frustration regarding the shipping delay. I am transferring you to a human agent right now."*
  3. System automatically generates a structured **Handoff Summary Card**:
     - **Conversation Summary**: 2-3 sentence executive recap of multi-turn conversation.
     - **Customer Sentiment**: `Frustrated (Shipping Delay)`
     - **Key Issue**: Delayed package delivery (`TG-12345`).
     - **Suggested Action**: Verify carrier status and offer complimentary express re-shipment.
  4. **Handoff Summary Card Rendering**:
     - *Desktop/Tablet*: Renders both inline within the chat stream AND inside the Insights Sidebar under "Handoff Summary".
     - *Mobile*: Renders inline within the chat stream for maximum readability.
  5. System outputs agent connection confirmation:
     > *"You've been connected to the next available agent. In a live system, a human agent would take over here with full context of our conversation."*
  6. Telemetry Panel Status updates from `AI Handling` (Teal) to `Escalated to Agent` (Amber/Red).

#### Sequence Diagram: Escalation & Context-Preserving Handoff
```mermaid
sequenceDiagram
    autonumber
    actor Shopper as Frustrated Shopper
    participant UI as Chat UI
    participant API as /api/chat Endpoint
    participant Card as Handoff Summary Card
    participant Telemetry as Telemetry Panel

    Shopper->>UI: "I'm furious! Connect me to a human agent NOW!"
    UI->>API: POST /api/chat ("Connect to human", history)
    API->>API: Sentiment Classifier: Angry | shouldEscalate: TRUE
    API->>API: LLM generates Handoff Summary JSON
    API-->>UI: Response JSON (reply + metadata + handoffSummary)
    
    UI->>Shopper: Display Empathetic Transition Reply
    UI->>Card: Render Inline Handoff Summary Card in Chat Stream
    UI->>Telemetry: Render Sidebar Handoff Summary Card
    UI->>Telemetry: Update Status: "Escalated to Agent", Sentiment: "Angry" (Red)
    UI->>Shopper: Display Agent Connection Confirmation Banner
```

---

## 4. Navigation & State Transitions

### 4.1 Header & External Navigation
- **AvailLogic Logo & Return Link**: Clicking the top-right header link returns the user to the main `availlogic.com` website in a clean navigation step.
- **No Marketing Distractions**: Topbar contains zero marketing popups, cookie consent banners, or lead capture forms (FR-1.2).

### 4.2 Responsive Drawer Navigation (Tablet & Mobile)
- **Tablet Drawer Toggle**:
  - Top-right icon button `[📊 Insights]` triggers a slide-over panel from the right edge.
  - Backdrop dimming overlays the chat stream. Tapping the backdrop or `[X]` button closes the drawer smoothly.
- **Mobile Drawer Trigger**:
  - Compact button `[View Real-Time Insights]` pinned below chat input field opens full-screen or bottom slide drawer on mobile viewports.

### 4.3 Error State & Rate Limit (HTTP 429) Flow
- **Rate Limit Exceeded (30 requests/hour per IP)**:
  - API returns HTTP 429 status code.
  - Chat input field and quick action buttons become disabled.
  - Warning banner displays across top of chat interface:
    > *"This demo has reached its usage limit. Visit availlogic.com to see how we can build this for your business."*
- **Network Error / Service Unavailable**:
  - Inline error alert displays above input field with retry option: *"I'm having a temporary issue. Please try sending your message again."*
