import express from 'express';
import multer from 'multer';
import { getBotResponse, executeAction, transcribeAudio } from '../services/botService.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// POST /api/bot/transcribe - Transcribe audio
router.post('/transcribe', upload.single('audio'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No audio file provided' });
    }

    const transcription = await transcribeAudio(req.file.buffer, req.file.mimetype);
    res.json({ success: true, text: transcription });
  } catch (error) {
    console.error('Error in /api/bot/transcribe:', error);
    res.status(500).json({ success: false, error: 'Transcription failed' });
  }
});

// POST /api/bot/message - Send message and get bot response
router.post('/message', async (req, res) => {
  try {
    const { message, userId = 'default-user' } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const response = await getBotResponse(message, userId);

    res.json({
      success: true,
      data: response
    });
  } catch (error) {
    console.error('Error in /api/bot/message:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process message'
    });
  }
});

// POST /api/bot/action - Execute an action (pay bill, block card, etc.)
router.post('/action', async (req, res) => {
  try {
    const { actionType, userId = 'default-user', data } = req.body;

    if (!actionType) {
      return res.status(400).json({ error: 'Action type is required' });
    }

    const result = await executeAction(actionType, userId, data);

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Error in /api/bot/action:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to execute action'
    });
  }
});

export default router;
