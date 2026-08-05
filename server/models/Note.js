import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String, required: true },
  subjectId: { type: String, required: true },
  topic: { type: String, required: true },
  description: { type: String },
  fileUrl: { type: String, required: true },
  fileType: { type: String, enum: ['pdf', 'text', 'markdown'], default: 'pdf' },
  fileSize: { type: String, default: '1.2 MB' },
  pageCount: { type: Number, default: 5 },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['approved', 'pending', 'rejected'], default: 'approved' },
  rejectionReason: { type: String },
  likesCount: { type: Number, default: 0 },
  savesCount: { type: Number, default: 0 },
  rating: { type: Number, default: 4.8 },
  ratingCount: { type: Number, default: 12 },
  semester: { type: String, default: 'Semester 4' },
  tags: [{ type: String }],
  contentPreview: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Note', noteSchema);
