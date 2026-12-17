// The order functions are tested without a database.
jest.mock('./lib/firebase', () => ({ db: {} }));

import { buildOrder } from './lib/orders';
import { formatPrice, formatTime, splitName, toTrack } from './lib/tracks';

test('splits "Artist - Title" names and keeps title-only names whole', () => {
  expect(splitName('Fadel Chaker - Dehkat El Donia')).toEqual({ artist: 'Fadel Chaker', title: 'Dehkat El Donia' });
  expect(splitName('Ragheb Alama – Fi Kteer Helween')).toEqual({ artist: 'Ragheb Alama', title: 'Fi Kteer Helween' });
  expect(splitName('3 Daqat')).toEqual({ artist: '', title: '3 Daqat' });
});

test('reads a Firestore record that has missing fields', () => {
  expect(toTrack('remix1', { name: '3 Daqat' }, 4)).toMatchObject({ id: 'remix1', index: 4, price: 4, link: '/previews/remix1.mp3' });
  expect(toTrack('a', { name: 'A - B', price: '4' }, 0).price).toBe(4);
});

test('formats prices and times', () => {
  expect(formatPrice(4, 'en')).toBe('$4');
  expect(formatPrice(4.5, 'ar')).toBe('4.50 $');
  expect(formatTime(185.4)).toBe('3:05');
  expect(formatTime(NaN)).toBe('0:00');
});

test('builds a demo order without personal details', () => {
  const cart = [{ id: 'a', name: 'A - B', price: 4, quantity: 2, link: 'x' }, { id: 'b', name: 'C', price: 1, quantity: 1 }];
  expect(buildOrder('bank-transfer', cart, 5, 'ar')).toEqual({
    method: 'bank-transfer', language: 'ar',
    items: [{ id: 'a', name: 'A - B', price: 4, quantity: 2 }, { id: 'b', name: 'C', price: 1, quantity: 1 }],
    subtotal: 9, fee: 5, total: 14, status: 'demo',
  });
});
