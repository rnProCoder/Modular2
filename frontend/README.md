# GenAI Credit Card Assistant - Frontend

React-based frontend for the GenAI Credit Card Assistant chatbot.

## Features

- **Modern Chat Interface**: Beautiful, responsive design with glassmorphism effects
- **Real-time Messaging**: Smooth animations and typing indicators
- **Action Cards**: Interactive UI for executing actions (payments, downloads, etc.)
- **Conversation History**: Persistent chat history (sidebar on desktop)
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop

## Tech Stack

- **React** - UI library
- **Vite** - Build tool & dev server
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Wouter** - Routing
- **TanStack Query** - Data fetching
- **Radix UI** - Accessible components
- **Lucide React** - Icons

## Design System

- **Typography**: Space Grotesk (headings) + Inter (body)
- **Color Palette**: Fintech Future (Electric Blue, Clean White, Dark Navy)
- **Effects**: Glassmorphism, backdrop blur, smooth gradients

## Installation

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Configure environment (optional):
```bash
cp .env.example .env
```

## Running the App

### Development Mode:
```bash
npm run dev
```

The app will run on `http://localhost:3000` by default.

### Production Build:
```bash
npm run build
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── chat/
│   │   │   ├── ChatInterface.tsx  # Main chat component
│   │   │   ├── MessageBubble.tsx  # Individual message
│   │   │   └── ActionCard.tsx     # Action execution UI
│   │   └── ui/                   # Shadcn components
│   ├── lib/
│   │   ├── api.ts                # Backend API client
│   │   ├── mockData.ts           # TypeScript types
│   │   └── utils.ts              # Utility functions
│   ├── pages/
│   │   ├── home.tsx              # Main page
│   │   └── not-found.tsx         # 404 page
│   ├── App.tsx                   # App router
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Global styles
├── attached_assets/              # Generated images
├── public/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## Environment Variables

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000
```

## Key Components

### ChatInterface
The main chat component handling:
- Message sending/receiving
- API communication
- Typing indicators
- Auto-scroll

### MessageBubble
Individual message display with:
- Role-based styling (user vs bot)
- Timestamp
- Markdown-style bold text support

### ActionCard
Interactive cards for actions like:
- Bill payments
- EMI conversion
- Statement downloads
- Card blocking

## Design Features

1. **Glassmorphism**: Frosted glass effects on cards and panels
2. **Smooth Animations**: Framer Motion for all transitions
3. **Responsive Layout**: Mobile-first design with adaptive sidebar
4. **Dark Accents**: Professional navy sidebar with gradient touches
5. **Custom Typography**: Carefully selected font pairings

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
