import { buildPaymentSummary } from './payments/summary';
import {
  formatPrice,
  getPrice,
  inspections,
  inspectionTypes,
  type InspectionType,
} from './pricing/pricing';

function getElement(id: string): HTMLElement {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error(`The page has no element with the id "${id}"`);
  }
  return element;
}

function showSummary(type: InspectionType): void {
  const summary = buildPaymentSummary(type);
  getElement('summary-inspection').textContent = summary.inspection;
  getElement('summary-price').textContent = formatPrice(summary.price);
  getElement('summary-total').textContent = formatPrice(summary.total);
}

function createOption(type: InspectionType): HTMLLabelElement {
  const radio = document.createElement('input');
  radio.type = 'radio';
  radio.name = 'inspection';
  radio.value = type;
  radio.addEventListener('change', () => {
    showSummary(type);
  });

  const name = document.createElement('span');
  name.textContent = inspections[type].label;

  const price = document.createElement('span');
  price.className = 'price';
  price.textContent = formatPrice(getPrice(type));

  const option = document.createElement('label');
  option.append(radio, name, price);
  return option;
}

getElement('inspection-options').append(...inspectionTypes.map(createOption));
