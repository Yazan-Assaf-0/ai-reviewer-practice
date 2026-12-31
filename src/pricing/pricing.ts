/** Made-up prices, in Jordanian dinars (JD). */
export const inspections = {
  diagnostic: { label: 'Computer diagnostic', price: 25 },
  mechanical: { label: 'Mechanical', price: 40 },
  comprehensive: { label: 'Comprehensive', price: 45 },
} as const;

export type InspectionType = keyof typeof inspections;

export const inspectionTypes = Object.keys(inspections) as InspectionType[];

export function getPrice(type: InspectionType): number {
  return inspections[type].price;
}

/** There are no discounts or fees yet, so the total is the price. */
export function calculateTotal(type: InspectionType): number {
  return getPrice(type);
}

export function formatPrice(amount: number): string {
  return `${amount} JD`;
}

const wrongType: number = 'fifty';
