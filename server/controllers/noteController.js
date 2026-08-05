import Note from '../models/Note.js';

export const getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ status: 'approved' }).sort({ createdAt: -1 });
    res.json({ success: true, count: notes.length, data: notes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createNote = async (req, res) => {
  try {
    const newNote = await Note.create(req.body);
    res.status(201).json({ success: true, data: newNote });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
