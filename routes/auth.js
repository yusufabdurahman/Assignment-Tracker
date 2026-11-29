// Google and GitHub sign-in, plus logout
const router = require('express').Router();
const passport = require('passport');

const outcome = { successRedirect: '/assignments', failureRedirect: '/login?failed=1' };

router.get('/google', passport.authenticate('google', { scope: ['profile'] }));
router.get('/google/callback', passport.authenticate('google', outcome));

router.get('/github', passport.authenticate('github'));
router.get('/github/callback', passport.authenticate('github', outcome));

// Logout is a POST so another website cannot trigger it with a link
router.post('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.session.destroy(() => {
      res.clearCookie('connect.sid');
      res.redirect('/');
    });
  });
});

module.exports = router;
