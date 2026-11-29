// A person who has signed in with Google or GitHub. No passwords are stored.
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  provider: { type: String, required: true, enum: ['google', 'github'] },
  providerId: { type: String, required: true },
  displayName: { type: String, required: true }
}, { timestamps: true });

// One record per account per provider
userSchema.index({ provider: 1, providerId: 1 }, { unique: true });

module.exports = mongoose.model('User', userSchema);
