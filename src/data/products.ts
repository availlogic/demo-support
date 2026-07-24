import { Product } from '../types/data';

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
