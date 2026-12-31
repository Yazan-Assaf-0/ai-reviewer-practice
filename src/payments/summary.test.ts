import { expect, test } from 'vitest';
import { buildPaymentSummary } from './summary';

test('the summary has the inspection name, the price and the total', () => {
  expect(buildPaymentSummary('diagnostic')).toEqual({
    inspection: 'Computer diagnostic',
    price: 25,
    total: 25,
  });
});

test('a coupon lowers the total but not the price', () => {
  expect(buildPaymentSummary('comprehensive', 'WELCOME10')).toMatchObject({ price: 50, total: 40 });
});
