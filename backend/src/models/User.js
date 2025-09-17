const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  _id: { type: String },
  displayName: { type: String },
  firstName: { type: String },
  lastName: { type: String },
  image: { type: String },
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);