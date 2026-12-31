import { describe, expect, test } from 'vitest';
import { applyCoupon, calculateTotal, formatPrice, getPrice } from './pricing';

describe('getPrice', () => {
  test.each([
    ['diagnostic', 25],
    ['mechanical', 40],
    ['comprehensive', 50],
  ] as const)('%s inspection costs %i JD', (type, price) => {
    expect(getPrice(type)).toBe(price);
  });
});

test('the total is the price of the chosen inspection', () => {
  expect(calculateTotal('comprehensive')).toBe(50);
});

test('prices are shown in JD', () => {
  expect(formatPrice(25)).toBe('25 JD');
});

test('a coupon takes its amount off the total', () => {
  expect(applyCoupon(50, 'WELCOME10')).toBe(40);
});

test('an unknown coupon changes nothing', () => {
  expect(applyCoupon(50, 'NOPE')).toBe(50);
});
