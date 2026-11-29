// CRUD logic for assignments
const Assignment = require('../models/Assignment');
const asyncHandler = require('../utils/asyncHandler');

const FIELDS = ['title', 'course', 'dueDate', 'priority', 'status', 'notes'];

// Copy only the expected fields, so a crafted request cannot set "owner"
function readForm(body) {
  return Object.fromEntries(FIELDS.map((f) => [f, typeof body[f] === 'string' ? body[f] : '']));
}

// Show the form, used for both create and edit
function renderForm(res, { assignment, action, heading, errors = [], status = 200 }) {
  res.status(status).render('assignments/form', {
    title: heading, heading, action, assignment, errors,
    priorities: Assignment.PRIORITIES, statuses: Assignment.STATUSES
  });
}

// Turn Mongoose errors into readable messages
function messages(err) {
  return Object.values(err.errors).map((e) => (e.name === 'CastError' ? `Enter a valid ${e.path}` : e.message));
}

// READ: public list of all assignments, soonest due first
exports.list = asyncHandler(async (req, res) => {
  const assignments = await Assignment.find().sort({ dueDate: 1 }).populate('owner', 'displayName');
  // Today's date in Ontario as YYYY-MM-DD, used to flag overdue work
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Toronto' });
  res.render('assignments/index', { title: 'Directory', assignments, today });
});

// CREATE: empty form
exports.newForm = (req, res) => {
  renderForm(res, { assignment: {}, action: '/assignments', heading: 'Add Assignment' });
};

// CREATE: save the new record
exports.create = asyncHandler(async (req, res) => {
  const data = readForm(req.body);
  try {
    await Assignment.create({ ...data, owner: req.user._id });
    res.redirect('/assignments');
  } catch (err) {
    if (err.name !== 'ValidationError') throw err;
    renderForm(res, { assignment: data, action: '/assignments', heading: 'Add Assignment', errors: messages(err), status: 400 });
  }
});

// UPDATE: form filled with the current values
exports.editForm = (req, res) => {
  renderForm(res, { assignment: req.assignment, action: `/assignments/${req.assignment.id}`, heading: 'Edit Assignment' });
};

// UPDATE: save the changes
exports.update = asyncHandler(async (req, res) => {
  const data = readForm(req.body);
  try {
    req.assignment.set(data);
    await req.assignment.save();
    res.redirect('/assignments');
  } catch (err) {
    if (err.name !== 'ValidationError') throw err;
    renderForm(res, { assignment: data, action: `/assignments/${req.assignment.id}`, heading: 'Edit Assignment', errors: messages(err), status: 400 });
  }
});

// DELETE: runs after the user confirms in the pop-up
exports.remove = asyncHandler(async (req, res) => {
  await req.assignment.deleteOne();
  res.redirect('/assignments');
});
