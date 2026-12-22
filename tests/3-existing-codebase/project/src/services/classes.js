import { db } from '../db.js';
import { refund } from './payments.js';
import { send } from './mail.js';
import { audit } from './audit.js';

// Staff cancel a whole class: every booking is refunded in full.
export async function cancelClass(classId, actor) {
  const now = new Date().toISOString();
  db.prepare('UPDATE classes SET cancelled_at=? WHERE id=? AND cancelled_at IS NULL').run(now, classId);
  const rows = db.prepare('SELECT b.*, u.email FROM bookings b JOIN users u ON u.id=b.user_id WHERE class_id=? AND cancelled_at IS NULL').all(classId);
  for (const b of rows) {
    await refund(b, b.paid_cents);
    db.prepare('UPDATE bookings SET cancelled_at=? WHERE id=?').run(now, b.id);
    send(b.email, 'class-cancelled', { classId });
  }
  audit(actor.id, 'class.cancel', `class:${classId}`);
}
