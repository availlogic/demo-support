# UI Layouts & Wireframes Specification: TechGear Support Chat Widget

> **Project**: TechGear Customer Support AI Demonstration  
> **Subdomain**: `support.availlogic.com`  
> **Service**: Customer AI  
> **Document Version**: 1.0  
> **Status**: Approved / Implementation-Ready  

---

## 1. Overview & Layout Strategy

This document defines the structural wireframes, page component hierarchy, and responsive layout grids for the **TechGear Support Chat Widget**. It establishes screen region placements across Desktop, Tablet, and Mobile viewports using ASCII structural diagrams, Mermaid layout charts, and region layout tables.

---

## 2. Desktop Viewport Layout Grid (>= 1024px)

### 2.1 Desktop Dual-Column ASCII Wireframe

```
+---------------------------------------------------------------------------------------------------+
|  [Logo] AvailLogic                          Support Chat Demo                 Back to Main Site ->| <- Topbar Header
+---------------------------------------------------------------------------------------------------+
|                                                                                                   |
|  +---------------------------------------------------------------------------------------------+  |
|  | [⚡ TechGear Logo]  TechGear Customer Support                                                |  | <- Scene Header
|  | "Premium electronics, delivered fast."                                                      |  |
|  +---------------------------------------------------------------------------------------------+  |
|                                                                                                   |
|  +-----------------------------------------------+  +------------------------------------------+  |
|  | CHAT INTERFACE CONTAINER (~60% Width)         |  | INSIGHTS SIDEBAR CONTAINER (~40% Width)  |  |
|  |                                               |  |                                          |  |
|  | +-------------------------------------------+ |  | +--------------------------------------+ |  |
|  | | BOT WELCOME MESSAGE                       | |  | | CONVERSATION INSIGHTS                | |  |
|  | | "Hi! I'm TechGear's AI assistant..."      | |  | | Intent: Order Status                 | |  |
|  | +-------------------------------------------+ |  | | Sentiment: Neutral [Teal]            | |  |
|  |                                               |  | | Turns: 3                             | |  |
|  | +-------------------------------------------+ |  | | Status: AI Handling                  | |  |
|  | | QUICK ACTION PILLS                        | |  | +--------------------------------------+ |  |
|  | | [Check Order] [Returns] [Specs] [Agent]   | |  |                                          |  |
|  | +-------------------------------------------+ |  | +--------------------------------------+ |  |
|  |                                               |  | | HANDOFF SUMMARY CARD (On Escalation) | |  |
|  | +-------------------------------------------+ |  | | Summary: Customer is frustrated...   | |  |
|  | | CHAT STREAM HISTORY                       | |  | | Key Issue: Order delayed past ETA    | |  |
|  | | User: What is the status of TG-12345?     | |  | | Suggested Action: Offer re-shipment   | |  |
|  | | Bot: Order TG-12345 is In Transit...      | |  | +--------------------------------------+ |  |
|  | +-------------------------------------------+ |  |                                          |  |
|  |                                               |  | +--------------------------------------+ |  |
|  | +-------------------------------------------+ |  | | CONVERSATION METRICS                 | |  |
|  | | INPUT BAR                                 | |  | | Response Time: 1.4s                  | |  |
|  | | [ Ask a question...               ] [ -> ]| |  | | Questions Resolved: 2                | |  |
|  | +-------------------------------------------+ |  | | Escalation Risk: Low                 | |  |
|  |                                               |  | +--------------------------------------+ |  |
|  +-----------------------------------------------+  +------------------------------------------+  |
|                                                                                                   |
+---------------------------------------------------------------------------------------------------+
```

---

## 3. Tablet Viewport Layout Grid (768px - 1023px)

### 3.1 Tablet Full-Width Chat & Slide-Over Drawer Wireframe

```
+---------------------------------------------------------------------------------------------------+
|  [Logo] AvailLogic                   Support Chat Demo                   [📊 Insights Drawer]     | <- Topbar w/ Drawer Button
+---------------------------------------------------------------------------------------------------+
|                                                                                                   |
|  +---------------------------------------------------------------------------------------------+  |
|  | [⚡ TechGear Logo]  TechGear Customer Support                                                |  | <- Scene Header
|  | "Premium electronics, delivered fast."                                                      |  |
|  +---------------------------------------------------------------------------------------------+  |
|                                                                                                   |
|  +---------------------------------------------------------------------------------------------+  |
|  | CHAT INTERFACE CONTAINER (100% Full Width)                                                   |  |
|  |                                                                                             |  |
|  | +-----------------------------------------------------------------------------------------+ |  |
|  | | BOT WELCOME MESSAGE & QUICK ACTION PILLS                                                | |  |
|  | | [Check Order Status]  [Returns & Refunds]  [Product Questions]  [Contact Human Agent]   | |  |
|  | +-----------------------------------------------------------------------------------------+ |  |
|  |                                                                                             |  |
|  | +-----------------------------------------------------------------------------------------+ |  |
|  | | CHAT STREAM & INLINE HANDOFF SUMMARY CARDS                                              | |  |
|  | +-----------------------------------------------------------------------------------------+ |  |
|  |                                                                                             |  |
|  | +-----------------------------------------------------------------------------------------+ |  |
|  | | INPUT BAR: [ Ask a question...                                                ] [ Send ] | |  |
|  | +-----------------------------------------------------------------------------------------+ |  |
|  |                                                                                             |  |
|  +---------------------------------------------------------------------------------------------+  |
|                                                                                                   |
+---------------------------------------------------------------------------------------------------+
```

### 3.2 Tablet Slide-Over Drawer Overlay Diagram

```mermaid
sequenceDiagram
    autonumber
    actor TabletUser as Tablet User
    participant TopBar as Topbar Button [📊 Insights]
    participant Drawer as Slide-Over Drawer (380px)
    participant Backdrop as Dimmed Backdrop

    TabletUser->>TopBar: Taps [📊 Insights]
    TopBar->>Backdrop: Fade in 300ms backdrop (rgba 0,0,0,0.4)
    TopBar->>Drawer: Slide in 300ms cubic-bezier from right
    Drawer->>TabletUser: Displays Live Intent, Sentiment, & Telemetry
    TabletUser->>Backdrop: Taps outside backdrop OR [X] close button
    Backdrop->>Drawer: Slide out drawer & fade backdrop
```

---

## 4. Mobile Viewport Layout Grid (< 768px)

### 4.1 Mobile Single-Column Touch Layout Wireframe

```
+-------------------------------------------------------+
| [Logo] AvailLogic             [📊 Insights]           | <- Compact Topbar Header
+-------------------------------------------------------+
| [⚡ TechGear] TechGear Support                         | <- Hero Header
+-------------------------------------------------------+
|                                                       |
| +---------------------------------------------------+ |
| | Bot: Hi! I'm TechGear's AI assistant.              | | <- AI Greeting
| +---------------------------------------------------+ |
|                                                       |
| [Check Order]  [Returns & Refunds]                    | <- Touch Quick Action Pills
| [Products]     [Contact Agent]                        |    (Min 44x44px target)
|                                                       |
| +---------------------------------------------------+ |
| | User: Where is my order TG-12345?                 | |
| +---------------------------------------------------+ |
| | Bot: Order TG-12345 is In Transit...              | |
| +---------------------------------------------------+ |
|                                                       |
| +---------------------------------------------------+ |
| | ⚠️ HANDOFF SUMMARY CARD (Renders Inline)           | | <- Inline Handoff Summary
| | Summary: Issue escalated due to shipping delay... | |
| +---------------------------------------------------+ |
|                                                       |
| +---------------------------------------------------+ |
| | [ Ask a question...                   ] [ Send -> ] | <- Sticky Bottom Input
| +---------------------------------------------------+ |
|                                                       |
| [  📊 View Real-Time Insights  ]                      | <- Bottom Insights Trigger
+-------------------------------------------------------+
```

---

## 5. Region Layout & Structural Mapping Table

| Region Name | Element Selector / ID | Desktop (>= 1024px) | Tablet (768px - 1023px) | Mobile (< 768px) |
| :--- | :--- | :--- | :--- | :--- |
| **Topbar Header** | `#topbar-container` | Fixed top, 64px height. Returns link text visible. | Fixed top, 60px height. Drawer toggle button right. | Fixed top, 56px height. Icon drawer toggle right. |
| **Scene Header** | `#scene-header` | Full-width subheader, 80px height. Logo + Tagline. | Subheader, 72px height. Logo + Tagline. | Compact subheader, 60px height. Logo + Title. |
| **Chat Stream** | `#chat-stream-area` | Left column 60% width. Continuous scrollable stream. | 100% width. Continuous scrollable stream. | 100% width. Inline handoff cards, bottom sticky input. |
| **Insights Panel** | `#insights-sidebar` | Right column 40% width. Fixed sidebar panel. | Overlay drawer (380px) sliding from right edge. | Bottom sheet / Full-screen modal overlay. |
| **Quick Action Area**| `#quick-actions-grid`| 4 pills inline wrap below greeting. | 2x2 grid below greeting, min 44px target. | 2x2 stacked full-width touch buttons. |
| **Handoff Summary** | `#handoff-card` | Rendered both inline in stream AND in sidebar. | Rendered inline in stream AND in drawer overlay. | Rendered inline in stream for touch readability. |
