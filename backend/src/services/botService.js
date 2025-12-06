// Knowledge Base for the Credit Card Assistant
const KNOWLEDGE_BASE = [
  {
    keywords: ['due date', 'when is my bill due', 'payment date', 'bill date'],
    response: "Your credit card bill is due on **December 15th, 2025**. You have 9 days remaining.",
    category: 'Bill & Statement'
  },
  {
    keywords: ['limit', 'balance', 'how much can i spend', 'available limit', 'credit limit'],
    response: "Your current available limit is **$4,500.00**. Your total credit limit is $10,000.00.",
    category: 'Account'
  },
  {
    keywords: ['statement', 'download bill', 'last month bill', 'get statement'],
    response: "I can help you with that. Here is your statement for November 2025.",
    action: 'DOWNLOAD_STATEMENT',
    category: 'Bill & Statement'
  },
  {
    keywords: ['pay', 'make payment', 'clear due', 'pay bill', 'payment'],
    response: "Sure, I can initiate a payment for your total due amount of **$1,250.00**.",
    action: 'PAY_BILL',
    category: 'Repayments'
  },
  {
    keywords: ['emi', 'convert to emi', 'installment', 'monthly payment'],
    response: "I see a recent transaction of **$800** at **Apple Store** that is eligible for EMI conversion.",
    action: 'CONVERT_EMI',
    category: 'Transaction & EMI'
  },
  {
    keywords: ['delivery', 'track card', 'where is my card', 'card status', 'shipping'],
    response: "Your replacement card has been dispatched via BlueDart (Tracking: BD123456789). It is expected to arrive by **Tomorrow, 2 PM**.",
    category: 'Card Delivery'
  },
  {
    keywords: ['lost', 'stolen', 'block card', 'freeze card', 'stop card'],
    response: "I'm sorry to hear that. For your security, would you like me to temporarily block your card immediately?",
    action: 'BLOCK_CARD',
    category: 'Security'
  },
  {
    keywords: ['transaction', 'recent transactions', 'last purchase', 'spending'],
    response: "Your last 3 transactions are: **Apple Store $800** (Dec 4), **Starbucks $12.50** (Dec 3), **Amazon $156** (Dec 2).",
    category: 'Transaction & EMI'
  },
  {
    keywords: ['reward', 'points', 'cashback', 'benefits'],
    response: "You have **12,450 reward points** accumulated. You can redeem them for cashback or vouchers.",
    category: 'Account'
  },
  {
    keywords: ['overdue', 'late payment', 'penalty', 'charges'],
    response: "You currently have no overdue payments. Your account is in good standing.",
    category: 'Collections'
  }
];

/**
 * Get bot response based on user message
 */
export const getBotResponse = async (message, userId) => {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));

  const lowerMessage = message.toLowerCase();
  
  // Find matching response from knowledge base
  const match = KNOWLEDGE_BASE.find(item => 
    item.keywords.some(keyword => lowerMessage.includes(keyword))
  );

  if (match) {
    return {
      content: match.response,
      action: match.action || null,
      category: match.category
    };
  }

  // Default fallback response
  return {
    content: "I can help with Account details, Card Delivery, Transactions, Bills, Payments, and Security. Could you please clarify your request?",
    action: null,
    category: 'General'
  };
};

/**
 * Execute an action (payment, block card, etc.)
 */
export const executeAction = async (actionType, userId, data) => {
  // Simulate action processing
  await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 500));

  const actionResults = {
    'PAY_BILL': {
      success: true,
      message: 'Payment of $1,250.00 has been successfully processed.',
      transactionId: `TXN${Date.now()}`,
      timestamp: new Date().toISOString()
    },
    'CONVERT_EMI': {
      success: true,
      message: 'Transaction converted to 6-month EMI at 12% interest.',
      emiAmount: 140.50,
      tenure: 6
    },
    'DOWNLOAD_STATEMENT': {
      success: true,
      message: 'Statement generated successfully.',
      downloadUrl: '/downloads/statement-nov-2025.pdf',
      fileSize: '245 KB'
    },
    'BLOCK_CARD': {
      success: true,
      message: 'Your card has been blocked for security. A replacement card will be dispatched within 3-5 business days.',
      cardStatus: 'BLOCKED',
      replacementETA: '5 business days'
    }
  };

  return actionResults[actionType] || {
    success: false,
    message: 'Unknown action type'
  };
};
