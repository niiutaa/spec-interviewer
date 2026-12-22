export function requireUser(req, res, next) { return req.user ? next() : res.redirect('/login'); }
export function requireStaff(req, res, next) { return req.user?.role === 'staff' ? next() : res.status(403).render('forbidden'); }
