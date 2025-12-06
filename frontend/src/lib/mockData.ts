import { CreditCard, DollarSign, Calendar, AlertCircle, CheckCircle2, Truck, FileText } from "lucide-react";

export type ActionType = 'PAY_BILL' | 'CONVERT_EMI' | 'BLOCK_CARD' | 'DOWNLOAD_STATEMENT' | 'NONE';

export interface BotAction {
  type: ActionType;
  data?: any;
  status: 'pending' | 'success' | 'error';
}

export interface Message {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: Date;
  action?: BotAction;
}

const KNOWLEDGE_BASE = [
  {
    keywords: ['due date', 'when is my bill due', 'payment date'],
    response: "Your credit card bill is due on **December 15th, 2025**. You have 9 days remaining.",
    category: 'Bill & Statement'
  },
  {
    keywords: ['limit', 'balance', 'how much can i spend'],
    response: "Your current available limit is **$4,500.00**. Your total credit limit is $10,000.00.",
    category: 'Account'
  },
  {
    keywords: ['statement', 'download bill', 'last month bill'],
    response: "I can help you with that. Here is your statement for November 2025.",
    action: 'DOWNLOAD_STATEMENT',
    category: 'Bill & Statement'
  },
  {
    keywords: ['pay', 'make payment', 'clear due'],
    response: "Sure, I can initiate a payment for your total due amount of **$1,250.00**.",
    action: 'PAY_BILL',
    category: 'Repayments'
  },
  {
    keywords: ['emi', 'convert to emi', 'installment'],
    response: "I see a recent transaction of **$800** at **Apple Store** that is eligible for EMI conversion.",
    action: 'CONVERT_EMI',
    category: 'Transaction & EMI'
  },
  {
    keywords: ['delivery', 'track card', 'where is my card'],
    response: "Your replacement card has been dispatched via BlueDart (Tracking: BD123456789). It is expected to arrive by **Tomorrow, 2 PM**.",
    category: 'Card Delivery'
  },
  {
    keywords: ['lost', 'stolen', 'block card'],
    response: "I'm sorry to hear that. For your security, would you like me to temporarily block your card immediately?",
    action: 'BLOCK_CARD',
    category: 'Security'
  }
];

export const simulateResponse = async (query: string): Promise<{ content: string; action?: ActionType }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const lowerQuery = query.toLowerCase();
      const match = KNOWLEDGE_BASE.find(item => 
        item.keywords.some(keyword => lowerQuery.includes(keyword))
      );

      if (match) {
        resolve({ 
          content: match.response, 
          action: match.action as ActionType 
        });
      } else {
        resolve({ 
          content: "I can help with Account details, Card Delivery, Transactions, Bills, and Repayments. Could you please clarify your request?", 
          action: undefined 
        });
      }
    }, 1000 + Math.random() * 1000); // Simulate network delay
  });
};

export const executeAction = async (actionType: ActionType): Promise<boolean> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, 2000);
  });
};
