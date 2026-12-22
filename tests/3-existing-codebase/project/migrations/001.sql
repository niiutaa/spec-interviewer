CREATE TABLE users(id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL, role TEXT NOT NULL CHECK(role IN('customer','staff')), created_at TEXT);
CREATE TABLE classes(id INTEGER PRIMARY KEY, title TEXT, starts_at TEXT NOT NULL, capacity INTEGER NOT NULL, price_cents INTEGER NOT NULL, cancelled_at TEXT);
CREATE TABLE bookings(id INTEGER PRIMARY KEY, class_id INTEGER REFERENCES classes(id), user_id INTEGER REFERENCES users(id), stripe_payment_id TEXT, paid_cents INTEGER NOT NULL, refunded_cents INTEGER NOT NULL DEFAULT 0, created_at TEXT, cancelled_at TEXT);
CREATE TABLE waitlist(id INTEGER PRIMARY KEY, class_id INTEGER, user_id INTEGER, created_at TEXT, notified_at TEXT);
CREATE TABLE audit_log(id INTEGER PRIMARY KEY, actor_id INTEGER, action TEXT, target TEXT, at TEXT);
CREATE TABLE mail_queue(id INTEGER PRIMARY KEY, recipient TEXT, template TEXT, data TEXT, sent_at TEXT, attempts INTEGER DEFAULT 0);
