// MongoDB connection using Mongoose
const mongoose = require('mongoose');
const { mongoUri } = require('./index');

module.exports = async function connectDB() {
  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB');
};
