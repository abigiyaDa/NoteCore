import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import noteRoutes from './routes/noteRoutes.js';
import tagRoutes from './routes/tagRoutes.js';
import authMiddleware from './middleware/authMiddleware.js';
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());

app.use(express.json());

app.use('/auth', authRoutes);
app.use('/notes', authMiddleware, noteRoutes);
app.use('/tags', authMiddleware, tagRoutes);

// health check endpoint
app.get('/', (req, res) => {
  res.send('Mini Notion API is running');
});
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});