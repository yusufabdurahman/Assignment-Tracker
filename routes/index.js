// Public pages
const router = require('express').Router();
const home = require('../controllers/homeController');

router.get('/', home.home);
router.get('/login', home.login);

module.exports = router;
