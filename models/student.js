const mongoose = require('mongoose');

const markSchema = new mongoose.Schema({
  subject: String,
  score: Number,
  maxMarks: Number
}, { _id: false });

const studentSchema = new mongoose.Schema({
  studentId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: String,
  course: String,
  marks: [markSchema],
  fees: {
    total: { type: Number, default: 0 },
    paid: { type: Number, default: 0 }
  }
});

module.exports = mongoose.model('Student', studentSchema);
