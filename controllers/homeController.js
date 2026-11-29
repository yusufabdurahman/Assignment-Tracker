// Splash page and login page
exports.home = (req, res) => res.render('home', { title: 'Home' });

exports.login = (req, res) => {
  if (req.isAuthenticated()) return res.redirect('/assignments');
  res.render('login', { title: 'Sign in', failed: req.query.failed === '1' });
};
