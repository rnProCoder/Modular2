const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export interface BotResponse {
  success: boolean;
  data: {
    content: string;
    action: string | null;
    category: string;
  };
}

export interface ActionResponse {
  success: boolean;
  data: {
    success: boolean;
    message: string;
    [key: string]: any;
  };
}

export const api = {
  async sendMessage(message: string, userId: string = 'default-user'): Promise<BotResponse> {
    const response = await fetch(`${API_BASE_URL}/api/bot/message`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message, userId }),
    });

    if (!response.ok) {
      throw new Error('Failed to send message');
    }

    return response.json();
  },

  async executeAction(actionType: string, userId: string = 'default-user', data?: any): Promise<ActionResponse> {
    const response = await fetch(`${API_BASE_URL}/api/bot/action`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ actionType, userId, data }),
    });

    if (!response.ok) {
      throw new Error('Failed to execute action');
    }

    return response.json();
  },

  async transcribeAudio(audioBlob: Blob): Promise<{ success: boolean; text: string }> {
    const formData = new FormData();
    formData.append('audio', audioBlob, 'recording.webm');

    const response = await fetch(`${API_BASE_URL}/api/bot/transcribe`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Failed to transcribe audio');
    }

    return response.json();
  },

  async getConversationHistory(userId: string = 'default-user') {
    const response = await fetch(`${API_BASE_URL}/api/conversations/${userId}`);

    if (!response.ok) {
      throw new Error('Failed to fetch conversation history');
    }

    return response.json();
  },

  async saveMessage(userId: string = 'default-user', message: { role: string; content: string; action?: any }) {
    const response = await fetch(`${API_BASE_URL}/api/conversations/${userId}/message`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(message),
    });

    if (!response.ok) {
      throw new Error('Failed to save message');
    }

    return response.json();
  }
};
