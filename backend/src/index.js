import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import botRoutes from './routes/bot.js';
import conversationRoutes from './routes/conversations.js';

dotenv.config();
// Also attempt to load from parent directory for local dev convenience
dotenv.config({ path: '../.env' });


const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/bot', botRoutes);
app.use('/api/conversations', conversationRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'GenAI Credit Assistant API is running' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Backend server running on http://0.0.0.0:${PORT}`);
});
