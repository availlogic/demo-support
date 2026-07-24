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

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  orderNumber: string;
  customerName: string;
  orderDate: string;
  shippedDate?: string;
  deliveredDate?: string;
  status: 'Processing' | 'In Transit' | 'Delivered' | 'Cancelled';
  estimatedDelivery: string;
  carrier: string;
  trackingNumber: string;
  trackingUrl: string;
  items: OrderItem[];
  shippingAddress: string;
}

export interface StorePolicies {
  returns: {
    windowDays: number;
    condition: string;
    shippingCost: string;
    refundTimeline: string;
  };
  shipping: {
    standard: string;
    express: string;
    carrier: string;
  };
  warranty: {
    duration: string;
    coverage: string;
  };
}
