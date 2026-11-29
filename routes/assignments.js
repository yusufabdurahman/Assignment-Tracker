// Assignment routes. Reading is public; create, update and delete need sign-in.
const router = require('express').Router();
const controller = require('../controllers/assignmentController');
const { ensureAuth, ensureOwner } = require('../middleware/auth');

router.get('/', controller.list);
router.get('/new', ensureAuth, controller.newForm);
router.post('/', ensureAuth, controller.create);
router.get('/:id/edit', ensureAuth, ensureOwner, controller.editForm);
router.post('/:id', ensureAuth, ensureOwner, controller.update);
router.post('/:id/delete', ensureAuth, ensureOwner, controller.remove);

module.exports = router;
