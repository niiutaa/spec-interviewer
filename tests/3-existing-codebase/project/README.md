# Studio bookings
Lets customers book classes at one pottery studio. Customers sign in with an email link. Staff manage classes.

Conventions
- Rows are never deleted: set a `*_at` timestamp instead.
- Every state change goes through `src/services` and writes to `audit_log`.
- Emails go through `services/mail.js`. A failed email never undoes the action: it is queued in `mail_queue` and retried.
- All times are stored in UTC and shown in Europe/Paris.
- Money is in cents (EUR).
