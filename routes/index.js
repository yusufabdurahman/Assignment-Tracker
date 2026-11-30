// Public pages
const router = require('express').Router();
const home = require('../controllers/homeController');

router.get('/', home.home);
router.get('/login', home.login);
router.get('/privacy', (req, res) => res.render('privacy', { title: 'Privacy Policy' }));

module.exports = router;
