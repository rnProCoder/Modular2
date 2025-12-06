# GenAI Credit Card Assistant - Backend

Node.js/Express backend API for the GenAI Credit Card Assistant chatbot.

## Features

- **Bot Intelligence**: Natural language processing for credit card queries
- **Knowledge Base**: Pre-configured responses for common customer queries
- **Action Execution**: Mock API for executing actions (payments, card blocking, etc.)
- **Conversation History**: In-memory storage for chat history (can be upgraded to PostgreSQL)

## Tech Stack

- **Node.js** - Runtime environment
- **Express** - Web framework
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## Installation

1. Install dependencies:
```bash
cd backend
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration (if needed)

## Running the Server

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will run on `http://localhost:5000` by default.

## API Endpoints

### Health Check
```
GET /api/health
Response: { "status": "ok", "message": "..." }
```

### Bot Message
```
POST /api/bot/message
Body: { "message": "string", "userId": "string" }
Response: {
  "success": true,
  "data": {
    "content": "string",
    "action": "string | null",
    "category": "string"
  }
}
```

### Execute Action
```
POST /api/bot/action
Body: { "actionType": "string", "userId": "string", "data": {} }
Response: {
  "success": true,
  "data": { ... }
}
```

### Get Conversation History
```
GET /api/conversations/:userId
Response: {
  "success": true,
  "data": [ ... messages ... ]
}
```

### Save Message
```
POST /api/conversations/:userId/message
Body: { "role": "user|bot", "content": "string", "action": {} }
Response: {
  "success": true,
  "data": { ... message ... }
}
```

## Supported Query Categories

1. **Account & Onboarding** - Credit limits, account details
2. **Card Delivery** - Tracking, delivery status
3. **Transaction & EMI** - Recent transactions, EMI conversion
4. **Bill & Statement** - Due dates, statement download
5. **Repayments** - Payment processing
6. **Collections** - Overdue queries
7. **Security** - Card blocking, fraud prevention

## Action Types

- `PAY_BILL` - Process bill payment
- `CONVERT_EMI` - Convert transaction to EMI
- `DOWNLOAD_STATEMENT` - Generate and download statement
- `BLOCK_CARD` - Block card for security

## Project Structure

```
backend/
├── src/
│   ├── index.js              # Entry point
│   ├── routes/
│   │   ├── bot.js           # Bot endpoints
│   │   └── conversations.js # Conversation management
│   └── services/
│       ├── botService.js    # Bot logic & knowledge base
│       └── conversationService.js # Conversation storage
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Future Enhancements

- [ ] PostgreSQL database integration for persistent storage
- [ ] Voice input/output support (Speech-to-Text, Text-to-Speech)
- [ ] Multi-channel support (WhatsApp, RCS)
- [ ] Real-time WebSocket connection for instant responses
- [ ] Authentication & user session management
- [ ] Integration with real credit card APIs

## License

MIT
