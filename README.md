# GenAI Credit Card Assistant 💳🤖

A full-stack AI-powered chatbot for credit card customer support, built for the **FPL Technologies (OneCard) Product Builder Intern Assignment**.

## 🎯 Project Overview

This is a functional **Bot (Chat & Voice-ready)** that handles both informational queries and actionable requests for credit card customers. The bot covers all major customer service categories:

- 💼 **Account & Onboarding**
- 🚚 **Card Delivery**
- 💰 **Transaction & EMI**
- 📄 **Bill & Statement**
- 💸 **Repayments**
- 🚨 **Collections** (for overdue customers)

## 🏗️ Architecture

This project follows a **clean separation of concerns** with independent frontend and backend codebases:

```
genai-credit-assistant/
├── frontend/          # React + TypeScript + Vite
├── backend/           # Node.js + Express
└── README.md         # This file
```

### Frontend
- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4 (Fintech Future theme)
- **Animations**: Framer Motion
- **UI Components**: Radix UI + Custom components
- **State Management**: TanStack Query
- **Routing**: Wouter

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **API Style**: RESTful
- **Data Storage**: In-memory (upgradable to PostgreSQL)
- **Features**: 
  - Knowledge base for information retrieval
  - Action execution system (pay bills, block cards, etc.)
  - Conversation history management

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation & Setup

#### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd genai-credit-assistant
```

#### 2. Setup Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```
Backend runs on: `http://localhost:5000`

#### 3. Setup Frontend (in a new terminal)
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Frontend runs on: `http://localhost:3000`

#### 4. Open the Application
Navigate to `http://localhost:3000` in your browser.

## 💡 How It Works

### 1. Information Retrieval
The bot uses a **knowledge base** to answer common queries:

**Try asking:**
- "When is my bill due?"
- "What is my credit limit?"
- "Where is my card?"
- "Show me recent transactions"

### 2. Action Execution
The bot can perform actions via interactive **Action Cards**:

**Try asking:**
- "Pay my bill" → Initiates payment flow
- "Convert transaction to EMI" → Shows EMI conversion options
- "Download my statement" → Generates statement
- "Block my card" → Security blocking

### 3. Conversation Flow
1. User sends a message
2. Frontend → Backend API call
3. Backend processes query using NLP pattern matching
4. Response sent back with optional action
5. If action exists, an Action Card is rendered
6. User can execute the action with one click

## 📁 Project Structure

### Frontend (`/frontend`)
```
src/
├── components/
│   └── chat/
│       ├── ChatInterface.tsx    # Main chat UI
│       ├── MessageBubble.tsx    # Message display
│       └── ActionCard.tsx       # Action execution
├── lib/
│   ├── api.ts                  # Backend API client
│   └── mockData.ts             # TypeScript types
├── pages/
│   └── home.tsx                # Main page
└── App.tsx                     # Router
```

### Backend (`/backend`)
```
src/
├── routes/
│   ├── bot.js                 # Bot endpoints
│   └── conversations.js       # Conversation management
├── services/
│   ├── botService.js          # Knowledge base & actions
│   └── conversationService.js # Chat history
└── index.js                   # Server entry point
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Health check |
| `POST` | `/api/bot/message` | Send message, get bot response |
| `POST` | `/api/bot/action` | Execute an action |
| `GET` | `/api/conversations/:userId` | Get chat history |
| `POST` | `/api/conversations/:userId/message` | Save message |

## 🎨 Design Philosophy

**Fintech Future Aesthetic**
- Clean, professional interface
- Electric blue primary color (#4169E1)
- Glassmorphism effects
- Space Grotesk (Display) + Inter (UI) typography
- Smooth micro-interactions

## 🧪 Testing the Bot

### Sample Queries

**Account Queries:**
```
- "What is my credit limit?"
- "How much can I spend?"
```

**Bill Queries:**
```
- "When is my bill due?"
- "Download my statement"
```

**Transaction Queries:**
```
- "Show recent transactions"
- "Convert to EMI"
```

**Security Queries:**
```
- "My card is lost"
- "Block my card"
```

**Delivery Queries:**
```
- "Where is my card?"
- "Track my card delivery"
```

## 🔮 Future Enhancements

- [ ] **Voice Support**: Add Speech-to-Text and Text-to-Speech
- [ ] **Multi-Channel**: WhatsApp, RCS integration
- [ ] **Database**: PostgreSQL for persistent storage
- [ ] **Authentication**: User login & session management
- [ ] **Real APIs**: Integration with actual card processing systems
- [ ] **Analytics**: Conversation insights dashboard
- [ ] **Multi-language**: Support for regional languages

## 📚 Assignment Deliverables

✅ **1. Functional Prototype**: Complete chat & action system  
✅ **2. Separate Frontend/Backend**: Clean architecture  
✅ **3. README Documentation**: Setup & usage instructions  
✅ **4. GitHub Repository**: Well-organized codebase  

**Additional (recommended):**
- [ ] Architecture diagram (Miro/Figma/Draw.io)
- [ ] Demo video (Loom, max 10 mins)
- [ ] AI Co-Pilot Report (development process documentation)

## 🛠️ Tech Stack Summary

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React, TypeScript, Vite, Tailwind CSS, Framer Motion |
| **Backend** | Node.js, Express, REST API |
| **State** | TanStack Query, React Hooks |
| **UI** | Radix UI, Lucide Icons, Custom components |
| **Future** | PostgreSQL, WebSockets, AI/ML integration |

## 📄 License

MIT

## 👤 Author

**[Your Name]**  
Product Builder Intern Assignment  
FPL Technologies (OneCard)

---

**Note**: This is a demonstration prototype. In production, integrate with real banking APIs, add authentication, implement proper error handling, and follow security best practices.
