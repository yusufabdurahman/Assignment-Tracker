// One assignment in the public directory
const mongoose = require('mongoose');

const PRIORITIES = ['Low', 'Medium', 'High'];
const STATUSES = ['Not Started', 'In Progress', 'Completed'];

const assignmentSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true, maxlength: [100, 'Title is limited to 100 characters'] },
  course: { type: String, required: [true, 'Course is required'], trim: true, maxlength: [60, 'Course is limited to 60 characters'] },
  dueDate: { type: Date, required: [true, 'Due date is required'] },
  priority: { type: String, enum: PRIORITIES, default: 'Medium' },
  status: { type: String, enum: STATUSES, default: 'Not Started' },
  notes: { type: String, trim: true, maxlength: [500, 'Notes are limited to 500 characters'] },
  // The user who created the record; only they may change or delete it
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

const Assignment = mongoose.model('Assignment', assignmentSchema);
Assignment.PRIORITIES = PRIORITIES;
Assignment.STATUSES = STATUSES;
module.exports = Assignment;
