import { GoogleGenerativeAI } from "@google/generative-ai";

// Knowledge Base for the Credit Card Assistant
const KNOWLEDGE_BASE_TEXT = `
  Knowledge Base:
  - Bill Due Date: December 15th, 2025. Remaining days: 9.
  - Available Limit: $4,500.00. Total Limit: $10,000.00.
  - Recent Transactions: Apple Store $800 (Dec 4), Starbucks $12.50 (Dec 3), Amazon $156 (Dec 2).
  - Rewards: 12,450 points.
  - Card Delivery Status: Dispatched via BlueDart (Tracking ID: 789456123).
  - Estimated Delivery: Tomorrow, 2:00 PM - 6:00 PM.
  - Welcome Kit: Includes OneCard Metal, Stickers, and Lounge Access Pass.
  - No overdue payments.
`;

// Initialize Gemini
let genAI;
let model;

function initGemini() {
  if (!process.env.GEMINI_API_KEY) {
    console.warn("GEMINI_API_KEY is not set. Bot will fail to respond interactively.");
    return;
  }
  genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction: `You are a helpful AI assistant for OneCard, a premium credit card service.
    Your goal is to assist users specifically in these 6 core areas:

    1. 💳 **Account & Onboarding**:
       - Help with KYC status, address changes, and onboarding documents.
       - Provide details on credit limits and card upgrades.
    
    2. 🚚 **Card Delivery**:
       - Track card dispatch status and delivery estimates.
       - Explain packaging or welcome kit contents.
    
    3. 💰 **Transaction & EMI**:
       - Clarify transaction details (merchant, date, amount).
       - Identify transactions eligible for EMI conversion.
       - Assist with dispute reporting for unrecognized charges.
    
    4. 📄 **Bill & Statement**:
       - Provide bill due dates, total outstanding, and minimum due.
       - Assist with downloading past statements.
       - explain breakdown of charges if asked.
    
    5. 💸 **Repayments**:
       - Guide on payment modes (UPI, NEFT, IMPS).
       - Confirm payment receipt and settlement timelines (usually Instant or T+1).
    
    6. 🚨 **Collections** (for overdue users):
       - Handle overdue queries with empathy but firmness regarding repayment.
       - Explain consequences of late payments (late fees, credit score impact).
       - Offer immediate payment links or assistance.

    ${KNOWLEDGE_BASE_TEXT}
    
    Tone: Professional, helpful, concise, and friendly. For "Collections" queries, be firm yet respectful.
    
    If the user asks to perform an action (pay bill, block card, etc.), YOU MUST call the appropriate function tool.
    If the user asks for information, answer based on the Knowledge Base and your specific category expertise.
    `
  });
}

// Tools definition
const tools = [
  {
    name: "payBill",
    description: "Pay the credit card bill for the user",
    parameters: {
      type: "OBJECT",
      properties: {
        amount: { type: "STRING", description: "The amount to pay" },
      },
      required: ["amount"],
    },
  },
  {
    name: "convertEmi",
    description: "Convert a transaction to EMI",
    parameters: {
      type: "OBJECT",
      properties: {
        transactionId: { type: "STRING", description: "The ID or description of the transaction" },
      },
      required: ["transactionId"],
    },
  },
  {
    name: "blockCard",
    description: "Block the user's credit card immediately",
    parameters: {
      type: "OBJECT",
      properties: {
        reason: { type: "STRING", description: "Reason for blocking the card" },
      },
    },
  },
  {
    name: "downloadStatement",
    description: "Download the monthly statement",
    parameters: {
      type: "OBJECT",
      properties: {
        month: { type: "STRING", description: "The month for the statement" },
      },
      required: ["month"],
    },
  },
];

function mapFunctionNameToAction(name) {
  switch (name) {
    case "payBill": return "PAY_BILL";
    case "convertEmi": return "CONVERT_EMI";
    case "blockCard": return "BLOCK_CARD";
    case "downloadStatement": return "DOWNLOAD_STATEMENT";
    default: return "NONE";
  }
}

/**
 * Get bot response based on user message using Gemini
 */
export const getBotResponse = async (message, userId) => {
  if (!model) initGemini();

  if (!model) {
    return {
      content: "I'm currently unable to connect to my AI brain (API Key missing). Please check settings.",
      action: null,
      category: 'Error'
    };
  }

  try {
    const chat = model.startChat({
      // Tools format for Node SDK
      tools: [{ functionDeclarations: tools }],
    });

    const result = await chat.sendMessage(message);
    const response = result.response;
    const text = response.text();

    // Check for function calls
    const functionCalls = response.functionCalls();

    if (functionCalls && functionCalls.length > 0) {
      const call = functionCalls[0];
      return {
        content: text || "Processing your request...",
        action: mapFunctionNameToAction(call.name), // The frontend expects a string action type, data handling is separate
        category: 'Action'
      };
    }

    return {
      content: text,
      action: null,
      category: 'General'
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      content: "I'm having trouble converting your request. Please try again.",
      action: null,
      category: 'Error'
    };
  }
};

/**
 * Transcribe audio using Gemini
 */
export const transcribeAudio = async (audioBuffer, mimeType) => {
  if (!model) initGemini();

  if (!model) {
    throw new Error("Gemini API Key missing");
  }

  try {
    const result = await model.generateContent([
      {
        inlineData: {
          mimeType: mimeType,
          data: audioBuffer.toString("base64")
        }
      },
      { text: "Transcribe the audio to text. Return ONLY the transcription text, no other commentary." }
    ]);

    return result.response.text();
  } catch (error) {
    console.error("Gemini Transcription Error:", error);
    throw new Error("Failed to transcribe audio");
  }
};

/**
 * Execute an action (payment, block card, etc.)
 */
export const executeAction = async (actionType, userId, data) => {
  // Simulate action processing (keeping existing mock logic for actions themselves)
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
