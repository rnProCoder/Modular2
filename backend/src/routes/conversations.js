import express from 'express';
import { getConversationHistory, saveMessage } from '../services/conversationService.js';

const router = express.Router();

// GET /api/conversations/:userId - Get conversation history
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const history = await getConversationHistory(userId);
    
    res.json({
      success: true,
      data: history
    });
  } catch (error) {
    console.error('Error in GET /api/conversations:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch conversation history' 
    });
  }
});

// POST /api/conversations/:userId/message - Save a message to conversation
router.post('/:userId/message', async (req, res) => {
  try {
    const { userId } = req.params;
    const { role, content, action } = req.body;

    if (!role || !content) {
      return res.status(400).json({ error: 'Role and content are required' });
    }

    const message = await saveMessage(userId, { role, content, action });
    
    res.json({
      success: true,
      data: message
    });
  } catch (error) {
    console.error('Error in POST /api/conversations/message:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to save message' 
    });
  }
});

export default router;
