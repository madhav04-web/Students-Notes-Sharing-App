import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
  initials: { type: String },
  bgColor: { type: String, default: '#6366f1' },
  college: { type: String, default: 'Department of Computer Science' },
  semester: { type: String, default: 'Semester 4' },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('User', userSchema);
