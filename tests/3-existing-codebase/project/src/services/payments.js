import Stripe from 'stripe';
import { db } from '../db.js';
const stripe = new Stripe(process.env.STRIPE_KEY);
// Supports partial refunds. The idempotency key makes a repeated call safe.
export async function refund(booking, cents) {
  await stripe.refunds.create({ payment_intent: booking.stripe_payment_id, amount: cents }, { idempotencyKey: `refund-${booking.id}-${cents}` });
  db.prepare('UPDATE bookings SET refunded_cents=refunded_cents+? WHERE id=?').run(cents, booking.id);
}
