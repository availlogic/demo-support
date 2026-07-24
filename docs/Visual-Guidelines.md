# Visual & Design System Guidelines: TechGear Support Chat Widget

> **Project**: TechGear Customer Support AI Demonstration  
> **Subdomain**: `support.availlogic.com`  
> **Service**: Customer AI  
> **Document Version**: 1.0  
> **Status**: Approved / Implementation-Ready  

---

## 1. Design Philosophy

The **TechGear Support Chat Widget** design system prioritises clarity, trust, approachability, and professional efficiency. Inspired by modern e-commerce CX platforms (such as Gorgias, Intercom, and Zendesk), the interface delivers high visual clarity with lightweight, sub-second rendering performance.

### Core Principles
- **Strict Light Mode**: White and soft slate backgrounds maximize readability, cleanliness, and brand trust. Dark mode is explicitly out-of-scope (NG-3).
- **Teal-Centric Branding**: Teal-600 (`#0D9488`) provides a fresh, modern, trustworthy primary accent paired with slate neutrals and blue user tints.
- **Context-First Visual Hierarchy**: Essential conversation elements are prioritized while telemetry metrics remain clearly segmented in a side panel or drawer.
- **Empathetic & Accessible**: High-contrast text, clear focus rings, and touch-optimised targets ensure inclusive usability across all devices.

---

## 2. Colour Tokens & System

```
┌────────────────────────────────────────────────────────────────────────┐
│                        PRIMARY COLOR PALETTE                           │
├─────────────────┬─────────────────┬──────────────────┬─────────────────┤
│  Teal-600       │  Teal-500       │  Teal-50          │  Slate-900      │
│  #0D9488        │  #14B8A6        │  #F0FDFA         │  #0F172A        │
│  (Primary Brand)│  (Hover State)  │  (Bot Bubble)    │  (Primary Text) │
└─────────────────┴─────────────────┴──────────────────┴─────────────────┘
```

### 2.1 Complete Token Table

| Token Name | Hex Code | Tailwind Equivalent | Usage Scope | Contrast Ratio |
| :--- | :--- | :--- | :--- | :--- |
| `color-brand-primary` | `#0D9488` | `teal-600` | Primary branding accent, quick action borders, active buttons | 4.8:1 on White |
| `color-brand-hover` | `#14B8A6` | `teal-500` | Hover state for buttons and interactive pills | 3.8:1 on White |
| `color-bg-bot-bubble` | `#F0FDFA` | `teal-50` | Background tint for AI bot message bubbles | N/A (Background) |
| `color-border-bot` | `#CCFBF1` | `teal-200` | Subtle border for bot message bubbles and welcome box | N/A (Decorative) |
| `color-bg-user-bubble`| `#EFF6FF` | `blue-50` | Background tint for shopper user message bubbles | N/A (Background) |
| `color-text-user` | `#1E3A8A` | `blue-900` | Text color for user message bubbles | 10.2:1 on Blue-50 |
| `color-bg-workspace` | `#FFFFFF` | `white` | Page wrapper background | N/A (Base) |
| `color-bg-chat-area` | `#F8FAFC` | `slate-50` | Container background for chat stream area | N/A (Surface) |
| `color-text-primary` | `#0F172A` | `slate-900` | Primary body text, headings, message content | 16.1:1 on White |
| `color-text-secondary`| `#475569` | `slate-600` | Metadata labels, timestamps, telemetry captions | 7.0:1 on White |
| `color-urgent-bg` | `#FEF2F2` | `red-50` | Escalated status background, rate limit alert background | N/A (Background) |
| `color-urgent-text` | `#DC2626` | `red-600` | Urgent sentiment badge, escalation error text | 5.9:1 on Red-50 |
| `color-warning-bg` | `#FFFBEB` | `amber-50` | Handoff summary card background, frustrated sentiment | N/A (Background) |
| `color-warning-border`| `#F59E0B` | `amber-500` | Handoff summary card left border, medium risk badge | 3.1:1 on White |
| `color-success-bg` | `#F0FDF4` | `green-50` | Positive sentiment badge, query resolved counter | N/A (Background) |
| `color-success-text` | `#16A34A` | `green-600` | Positive sentiment text | 4.8:1 on Green-50 |

---

## 3. Typography & Type Scale

The system standardizes on the **Inter** sans-serif font family with clean fallback to system sans-serif stacks.

```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

### 3.1 Type Scale Hierarchy

| Level / Class | Font Size | Line Height | Font Weight | Letter Spacing | Usage Scope |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `text-display` | 24px (1.5rem) | 32px (1.33) | 700 (Bold) | -0.02em | Scene Header title ("TechGear Customer Support") |
| `text-title` | 18px (1.125rem)| 24px (1.33) | 600 (SemiBold) | -0.01em | Insights Panel header, Handoff Card title |
| `text-subtitle` | 14px (0.875rem)| 20px (1.43) | 400 (Regular) | 0.00em | Scene Header subtitle ("Premium electronics...") |
| `text-chat-body` | 15px (0.9375rem)| 22px (1.46) | 400 / 600 (Bold) | 0.00em | Primary chat message text, bot replies |
| `text-ui-body` | 14px (0.875rem)| 20px (1.43) | 500 (Medium) | 0.00em | Form input text, quick action pill text |
| `text-caption` | 12px (0.75rem) | 16px (1.33) | 500 (Medium) | +0.01em | Telemetry metric labels, intent badges, timestamps |

---

## 4. Spacing System & Layout Grid

### 4.1 Base 4px Spacing Tokens
- `space-1`: 4px (tight padding, badge offsets)
- `space-2`: 8px (component interior gaps, pill horizontal padding)
- `space-3`: 12px (card inner padding, input vertical padding)
- `space-4`: 16px (standard container padding, chat bubble spacing)
- `space-6`: 24px (section margins, header gap)
- `space-8`: 32px (major layout grid padding)

### 4.2 Viewport Boundaries & Responsive Layout Rules
- **Desktop Grid (>= 1024px)**:
  - Max container width: `1280px` centered.
  - Flex dual-column: Chat Stream `flex: 3` (~60%), Insights Panel `flex: 2` (~40%).
- **Tablet Drawer (768px - 1023px)**:
  - Chat Stream: `100%` full width.
  - Slide-over drawer width: `380px` fixed, sliding from right edge with smooth 300ms cubic-bezier transition.
- **Mobile Container (< 768px)**:
  - Padding: `12px` viewport edges.
  - Input & Action Buttons: Full-width touch targets with `min-height: 44px`.

---

## 5. Component Specifications & Styling Rules

### 5.1 Quick Action Pills
```css
/* Quick Action Pill CSS Specification */
.quick-action-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
  min-height: 44px; /* Touch target compliance */
  border-radius: 9999px; /* Pill shape */
  border: 1.5px solid #0D9488;
  background-color: #FFFFFF;
  color: #0D9488;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.quick-action-pill:hover {
  background-color: #0D9488;
  color: #FFFFFF;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(13, 148, 136, 0.2);
}

.quick-action-pill:focus-visible {
  outline: 2px solid #0D9488;
  outline-offset: 2px;
}
```

### 5.2 Chat Bubbles
- **Bot Bubble**:
  - `background-color`: `#F0FDFA` (Teal-50)
  - `border`: `1px solid #CCFBF1` (Teal-200)
  - `border-radius`: `16px 16px 16px 4px` (Left-notched corner)
  - `padding`: `14px 18px`
- **User Bubble**:
  - `background-color`: `#EFF6FF` (Blue-50)
  - `border`: `1px solid #BFDBFE` (Blue-200)
  - `border-radius`: `16px 16px 4px 16px` (Right-notched corner)
  - `padding`: `14px 18px`

### 5.3 Handoff Summary Card (Inline & Sidebar)
```css
.handoff-summary-card {
  background-color: #FFFBEB; /* Amber-50 */
  border-left: 4px solid #F59E0B; /* Amber-500 accent border */
  border-radius: 8px;
  padding: 16px;
  margin: 16px 0;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}
```

---

## 6. Accessibility & Compliance Standards

### 6.1 WCAG 2.1 AA Conformance
- **Contrast Ratios**: All primary body text (`#0F172A`) on white or light slate surfaces achieves a minimum contrast ratio of **16.1:1** (exceeding AA target 4.5:1).
- **Interactive Targets**: All clickable quick action pills, drawer toggles, and send buttons maintain a minimum physical touch target of **44x44 pixels** on tablet and mobile viewports.
- **Focus Rings**: All interactive elements render a high-visibility 2px Teal-600 focus ring (`:focus-visible`) for keyboard navigation.

### 6.2 ARIA & Screen Reader Support
- `aria-live="polite"` applied to the Chat Message Stream container so new incoming bot replies are announced automatically.
- `aria-label` added to input controls:
  - `<input aria-label="Ask a question about your order, returns, or products" />`
  - `<button aria-label="Send message">`
- `aria-expanded` and `aria-controls` added to the Insights drawer toggle button.
