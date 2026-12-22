import { db } from '../db.js';
export const audit = (actorId, action, target) =>
  db.prepare('INSERT INTO audit_log(actor_id,action,target,at) VALUES(?,?,?,?)').run(actorId, action, target, new Date().toISOString());
