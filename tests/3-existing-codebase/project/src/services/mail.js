import { db } from '../db.js';
// Queues the email; the worker sends it and retries up to 5 times.
export function send(recipient, template, data) {
  db.prepare('INSERT INTO mail_queue(recipient,template,data) VALUES(?,?,?)').run(recipient, template, JSON.stringify(data));
}
