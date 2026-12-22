import { db } from '../db.js';
import { send } from './mail.js';
// Called whenever a place becomes free. Tells the first person waiting; does not book for them.
export function notifyNext(classId) {
  const w = db.prepare('SELECT w.*, u.email FROM waitlist w JOIN users u ON u.id=w.user_id WHERE class_id=? AND notified_at IS NULL ORDER BY w.created_at LIMIT 1').get(classId);
  if (!w) return;
  db.prepare('UPDATE waitlist SET notified_at=? WHERE id=?').run(new Date().toISOString(), w.id);
  send(w.email, 'place-free', { classId });
}
