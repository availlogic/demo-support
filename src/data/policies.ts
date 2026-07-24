import { StorePolicies } from '../types/data';

export const POLICIES: StorePolicies = {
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
