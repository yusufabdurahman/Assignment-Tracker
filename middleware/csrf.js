// CSRF protection: every form POST must carry the token stored in the session
const crypto = require('crypto');

module.exports = function csrf(req, res, next) {
  const safe = ['GET', 'HEAD', 'OPTIONS'].includes(req.method);
  if (safe) {
    // Create a token only for signed-in users, who are the ones shown forms
    if (req.isAuthenticated() && !req.session.csrfToken) {
      req.session.csrfToken = crypto.randomBytes(32).toString('hex');
    }
    res.locals.csrfToken = req.session.csrfToken || '';
    return next();
  }
  const sent = req.body && req.body._csrf;
  if (!req.session.csrfToken || sent !== req.session.csrfToken) {
    return res.status(403).render('errors/error', { title: 'Request blocked', message: 'Your form has expired. Reload the page and try again.' });
  }
  res.locals.csrfToken = req.session.csrfToken;
  next();
};
