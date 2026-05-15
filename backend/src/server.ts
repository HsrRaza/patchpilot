import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import refactorRoutes from './routes/refactor.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api', refactorRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    status: "ok",
    service: "PatchPilot API"
  });
});

if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));
} else {
  console.log('MONGO_URI not provided. Running in memory mode.');
}

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
