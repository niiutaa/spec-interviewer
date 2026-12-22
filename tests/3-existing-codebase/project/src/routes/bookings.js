import { Router } from 'express';
import { db } from '../db.js';
import { requireUser } from '../auth.js';
export const bookings = Router();
// "My bookings" page: upcoming first, cancelled ones shown greyed out.
bookings.get('/my/bookings', requireUser, (req, res) => {
  const rows = db.prepare('SELECT b.*, c.title, c.starts_at FROM bookings b JOIN classes c ON c.id=b.class_id WHERE b.user_id=? ORDER BY c.starts_at').all(req.user.id);
  res.render('my-bookings', { rows });
});
