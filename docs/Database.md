# Database & Data Model Specification: TechGear Support Chat Widget

> **Project**: E-commerce AI Customer Service Chatbot with Agent Handoff  
> **Subdomain**: `support.availlogic.com`  
> **Document Version**: 1.0  
> **Status**: Approved / Implementation-Ready  

---

## 1. Overview & Data Architecture Strategy

The **TechGear Support Chat Widget** is intentionally architected to operate **without persistent cross-session relational database overhead**, prioritizing sub-2.0 second edge performance, zero PII footprint (GDPR compliance), and cost efficiency.

The application relies on three distinct data layers:
1. **Static In-Memory Mock Datasets** (`src/data/products.ts`, `src/data/orders.ts`): Typed TypeScript modules containing e-commerce domain entities used by the LLM system prompt and frontend fallback components.
2. **Transient Key-Value Store** (`RATE_LIMIT_KV`): Distributed Cloudflare KV storage used strictly for IP-based rate limiting counts.
3. **Session State Storage**: In-memory React hook state managing active conversation history for the current browser session.

---

## 2. Mock E-Commerce Data Models

### 2.1 Product Catalog Model (`src/data/products.ts`)

#### Entity Schema Interface:
```typescript
export interface Product {
  id: string;
  name: string;
  price: number;
  currency: 'GBP';
  category: 'Audio' | 'Peripherals' | 'Displays' | 'Accessories' | 'Smart Home';
  features: string[];
  inStock: boolean;
  specifications?: Record<string, string>;
}
```

#### Pre-loaded Dataset:
```typescript
export const PRODUCTS: Product[] = [
  {
    id: 'ultrasound-pro',
    name: 'UltraSound Pro Headphones',
    price: 149,
    currency: 'GBP',
    category: 'Audio',
    features: ['Wireless ANC', '40hr battery', 'USB-C charging', 'Bluetooth 5.3', 'Hi-Res Audio'],
    inStock: true,
    specifications: {
      batteryLife: '40 hours (ANC on)',
      connectivity: 'Bluetooth 5.3 + 3.5mm jack',
      charging: 'USB-C Fast Charge (10 min = 4 hours)'
    }
  },
  {
    id: 'mechtype-k1',
    name: 'MechType K1 Keyboard',
    price: 89,
    currency: 'GBP',
    category: 'Peripherals',
    features: ['Mechanical switches', 'RGB backlight', 'Hot-swappable', 'USB-C + Wireless', 'N-key rollover'],
    inStock: true,
    specifications: {
      switches: 'Tactile Brown (Hot-swappable)',
      keycaps: 'Double-shot PBT',
      connectivity: 'USB-C, 2.4GHz Wireless, Bluetooth 5.0'
    }
  },
  {
    id: 'clearview-27',
    name: 'ClearView 27" Monitor',
    price: 349,
    currency: 'GBP',
    category: 'Displays',
    features: ['4K IPS', '144Hz', 'USB-C hub', 'Adjustable stand', 'HDR400'],
    inStock: true,
    specifications: {
      resolution: '3840 x 2160 (4K UHD)',
      refreshRate: '144Hz',
      ports: '1x USB-C (65W PD), 2x HDMI 2.1, 1x DP 1.4'
    }
  },
  {
    id: 'powerdock-pro',
    name: 'PowerDock Pro',
    price: 39,
    currency: 'GBP',
    category: 'Accessories',
    features: ['3-in-1 wireless charger', 'MagSafe compatible', '15W fast charge', 'LED indicator'],
    inStock: true,
    specifications: {
      output: '15W iPhone, 5W Apple Watch, 5W AirPods',
      connector: 'USB-C to USB-C (included)'
    }
  },
  {
    id: 'smarthub-mini',
    name: 'SmartHub Mini',
    price: 69,
    currency: 'GBP',
    category: 'Smart Home',
    features: ['Zigbee/Thread/WiFi', 'Voice control', 'Matter compatible', '200+ device support'],
    inStock: false,
    specifications: {
      protocols: 'Zigbee 3.0, Thread, Matter, WiFi 2.4GHz',
      maxDevices: '250 connected devices'
    }
  }
];
```

---

### 2.2 Order Database Model (`src/data/orders.ts`)

#### Entity Schema Interface:
```typescript
export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  orderNumber: string;
  customerName: string;
  orderDate: string; // ISO 8601 string
  shippedDate?: string; // ISO 8601 string
  deliveredDate?: string; // ISO 8601 string
  status: 'Processing' | 'In Transit' | 'Delivered' | 'Cancelled';
  estimatedDelivery: string;
  carrier: string;
  trackingNumber: string;
  trackingUrl: string;
  items: OrderItem[];
  shippingAddress: string;
}
```

#### Pre-loaded Dataset:
```typescript
export const ORDERS: Record<string, Order> = {
  'TG-12345': {
    orderNumber: 'TG-12345',
    customerName: 'Alex Smith',
    orderDate: '2026-07-15',
    shippedDate: '2026-07-17',
    status: 'In Transit',
    estimatedDelivery: '2026-07-28',
    carrier: 'Royal Mail',
    trackingNumber: 'RM123456789GB',
    trackingUrl: 'https://www.royalmail.com/track-your-item#/tracking-results/RM123456789GB',
    items: [
      { productId: 'ultrasound-pro', productName: 'UltraSound Pro Headphones', quantity: 1, unitPrice: 149 }
    ],
    shippingAddress: '10 Downing Street, London, SW1A 2AA, UK'
  },
  'TG-67890': {
    orderNumber: 'TG-67890',
    customerName: 'Sarah Jenkins',
    orderDate: '2026-07-10',
    shippedDate: '2026-07-11',
    deliveredDate: '2026-07-14',
    status: 'Delivered',
    estimatedDelivery: '2026-07-14',
    carrier: 'Royal Mail',
    trackingNumber: 'RM987654321GB',
    trackingUrl: 'https://www.royalmail.com/track-your-item#/tracking-results/RM987654321GB',
    items: [
      { productId: 'mechtype-k1', productName: 'MechType K1 Keyboard', quantity: 1, unitPrice: 89 }
    ],
    shippingAddress: '24 High Street, Manchester, M1 1AE, UK'
  },
  'TG-11111': {
    orderNumber: 'TG-11111',
    customerName: 'David Taylor',
    orderDate: '2026-07-20',
    status: 'Processing',
    estimatedDelivery: '2026-08-01',
    carrier: 'Royal Mail',
    trackingNumber: 'Pending',
    trackingUrl: '#',
    items: [
      { productId: 'clearview-27', productName: 'ClearView 27" Monitor', quantity: 1, unitPrice: 349 }
    ],
    shippingAddress: '15 Victoria Road, Edinburgh, EH1 2NG, UK'
  }
};
```

#### Order Lookup Fallback Logic:
When an order number is queried that does not match `TG-12345`, `TG-67890`, or `TG-11111`, the system returns a simulated processing state:
> *"I found your order! It is currently being processed and is expected to ship within 1-2 business days."*

---

### 2.3 Store Policy Dataset

```typescript
export const POLICIES = {
  returns: {
    windowDays: 30,
    condition: 'Original packaging required, undamaged condition',
    shippingCost: 'Free return shipping (prepaid Royal Mail label provided)',
    refundTimeline: '5-7 business days after parcel receipt'
  },
  shipping: {
    standard: 'Free standard delivery (3-5 business days)',
    express: '£4.99 express next-day delivery (orders placed before 2pm)',
    carrier: 'Royal Mail Tracked 48'
  },
  warranty: {
    duration: '2-Year Manufacturer Warranty on all TechGear products',
    coverage: 'Defects in materials and workmanship'
  }
};
```

---

## 3. Key-Value Data Store Specification (`RATE_LIMIT_KV`)

Cloudflare KV is bound in `wrangler.toml` under `binding = "RATE_LIMIT_KV"`. It implements a **Sliding Window Log** algorithm for IP-based rate limiting across all live demos.

### 3.1 Key Naming Convention
```text
Key Format: rate:{client_ip}
Example:    rate:203.0.113.195
```

### 3.2 Value Data Structure
The value is a JSON array of millisecond timestamps (`number[]`) representing request timestamps within the past 1-hour window:
```json
[
  1784918400000,
  1784918430000,
  1784918500000
]
```

### 3.3 Access, Cleanup & Expiration Parameters
- **Sliding Window Duration**: 3,600,000 ms (1 hour).
- **Core Cleanup Mechanism**: Every request filters out array elements older than 1 hour (`now - ts < 3600000`).
- **Expiration TTL (`expirationTtl`)**: 3600 seconds. Used strictly for cleaning up inactive keys in Cloudflare KV; it does NOT clean up individual entries inside the timestamp array.
- **Max Request Threshold (`RATE_LIMIT_MAX`)**: Configurable environment variable, default `10` requests per hour per IP.
- **Fail-Open Policy**: If KV operations encounter errors, the middleware logs the exception and permits the request to proceed (fail-open) to prevent rate limiting infrastructure issues from blocking users.
- **Known Trade-offs**:
  1. *Eventual Consistency*: KV updates take up to several seconds to propagate across all Cloudflare edge nodes.
  2. *Non-atomic RMW*: High-concurrency requests within milliseconds may read stale arrays.


---

## 4. Scalability & Future Database Migration Path

While the current demonstration relies on in-memory mock datasets and KV rate limiting, production expansion follows this structured migration path:

1. **Catalog Expansion (> 100 Products)**:
   - Transition from system prompt injection to **Cloudflare Vectorize** index (`demo-knowledge-vectors`).
   - Embed product specs using `@cf/baai/bge-small-en-v1.5` and query top-k relevant items dynamically.
2. **Persistent Handoff Records**:
   - Store generated `HandoffSummaryCard` payloads in a **Cloudflare D1** SQLite database table (`handoff_tickets`) to enable live agent inbox routing.
3. **Live Carrier & E-Commerce Integration**:
   - Replace `orders.ts` lookups with REST integrations to Shopify Admin API or Gorgias ticket systems.
