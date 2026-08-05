const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  code: { type: String, required: true, unique: true },
  description: { type: String },
  icon: { type: String, default: 'BookOpen' }
});

module.exports = mongoose.model('Category', categorySchema);
