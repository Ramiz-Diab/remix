// The order functions are tested without a database.
jest.mock("./lib/firebase", () => ({ db: {} }));

import { buildOrder } from './lib/orders';
import { formatPrice, formatTime, splitName, toTrack } from './lib/tracks';

test('splits "Artist - Title" names and keeps title-only names whole', () => {
  expect(splitName('Fadel Chaker - Dehkat El Donia')).toEqual({ artist: 'Fadel Chaker', title: 'Dehkat El Donia' });
  expect(splitName('Ragheb Alama – Fi Kteer Helween')).toEqual({ artist: 'Ragheb Alama', title: 'Fi Kteer Helween' });
  expect(splitName('3 Daqat')).toEqual({ artist: '', title: '3 Daqat' });
});

test('reads a Firestore record that has missing fields', () => {
  expect(toTrack('remix1', { name: '3 Daqat' }, 4)).toMatchObject({ id: 'remix1', index: 4, price: 0, link: '' });
  expect(toTrack('a', { name: 'A - B', price: '4' }, 0).price).toBe(4);
});

test('formats prices and times', () => {
  expect(formatPrice(4, 'en')).toBe('$4');
  expect(formatPrice(4.5, 'ar')).toBe('4.50 $');
  expect(formatTime(185.4)).toBe('3:05');
  expect(formatTime(NaN)).toBe('0:00');
});

test('builds an order from the form and the cart', () => {
  const form = { name: ' Test Buyer ', email: 'buyer@example.com ', phone: '0500000000', method: 'bank-transfer' };
  const cart = [{ id: 'a', name: 'A - B', price: 4, quantity: 2, link: 'x' }, { id: 'b', name: 'C', price: 0, quantity: 1 }];
  expect(buildOrder(form, cart, 5, 'ar')).toEqual({
    name: 'Test Buyer', email: 'buyer@example.com', phone: '0500000000', method: 'bank-transfer', language: 'ar',
    items: [{ id: 'a', name: 'A - B', price: 4, quantity: 2 }, { id: 'b', name: 'C', price: 0, quantity: 1 }],
    subtotal: 8, fee: 5, total: 13, status: 'new',
  });
});
