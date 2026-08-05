import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import noteRoutes from './routes/noteRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/notes', noteRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'StudyCloud MERN REST API operational',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`MERN Express Server running on http://localhost:${PORT}`);
});

export default app;
