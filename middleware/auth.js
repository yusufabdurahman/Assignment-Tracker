// Access control
const mongoose = require('mongoose');
const Assignment = require('../models/Assignment');
const asyncHandler = require('../utils/asyncHandler');

// Only signed-in users may continue
function ensureAuth(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.redirect('/login');
}

// Load the requested record and confirm the signed-in user owns it
const ensureOwner = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const assignment = mongoose.isValidObjectId(id) ? await Assignment.findById(id) : null;
  if (!assignment) {
    return res.status(404).render('errors/error', { title: 'Not found', message: 'That assignment does not exist.' });
  }
  if (!assignment.owner.equals(req.user._id)) {
    return res.status(403).render('errors/error', { title: 'Not allowed', message: 'You can only change assignments that you created.' });
  }
  req.assignment = assignment;
  next();
});

module.exports = { ensureAuth, ensureOwner };
