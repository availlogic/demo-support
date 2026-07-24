import { Order } from '../types/data';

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
