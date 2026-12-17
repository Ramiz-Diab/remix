import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from './firebase';

// No 0/O or 1/I, so a customer can read the number out loud.
const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

// The order number is also the document id, so it can be looked up directly in Firebase.
export function newOrderNumber() {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(bytes, (byte) => ALPHABET[byte % ALPHABET.length]).join('');
}

export function buildOrder({ name, email, phone, method }, cartItems, fee, language) {
  const items = cartItems.map(({ id, name: track, price, quantity }) => ({ id, name: track, price, quantity }));
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return {
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    method,
    language,
    items,
    subtotal,
    fee,
    total: subtotal + fee,
    status: 'new',
  };
}

// Resolves only once the database has confirmed the order.
export async function saveOrder(order) {
  const number = newOrderNumber();
  await setDoc(doc(db, 'orders', number), { ...order, createdAt: serverTimestamp() });
  return number;
}
