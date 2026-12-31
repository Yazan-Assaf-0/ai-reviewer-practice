import { calculateTotal, getPrice, inspections, type InspectionType } from '../pricing/pricing';

export interface PaymentSummary {
  inspection: string;
  price: number;
  total: number;
}

/** What the customer is about to pay for, and how much. */
export function buildPaymentSummary(type: InspectionType): PaymentSummary {
  return {
    inspection: inspections[type].label,
    price: getPrice(type),
    total: calculateTotal(type),
  };
}
