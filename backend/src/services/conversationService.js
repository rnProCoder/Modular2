// In-memory storage for conversations (will be replaced with database)
const conversations = new Map();

/**
 * Get conversation history for a user
 */
export const getConversationHistory = async (userId) => {
  if (!conversations.has(userId)) {
    conversations.set(userId, []);
  }
  return conversations.get(userId);
};

/**
 * Save a message to conversation history
 */
export const saveMessage = async (userId, message) => {
  if (!conversations.has(userId)) {
    conversations.set(userId, []);
  }

  const conversationHistory = conversations.get(userId);
  const newMessage = {
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    ...message,
    timestamp: new Date().toISOString()
  };

  conversationHistory.push(newMessage);
  conversations.set(userId, conversationHistory);

  return newMessage;
};

/**
 * Clear conversation history for a user
 */
export const clearConversation = async (userId) => {
  conversations.delete(userId);
  return { success: true };
};
