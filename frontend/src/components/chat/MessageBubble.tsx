import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Bot, User } from 'lucide-react';
import avatarImage from '@assets/generated_images/futuristic_fintech_ai_bot_avatar.png';

interface MessageBubbleProps {
  role: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ role, content, timestamp }) => {
  const isBot = role === 'bot';

  // Function to render bold text from markdown-style **text**
  const renderContent = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="font-bold text-primary">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={cn(
        "flex w-full mb-6",
        isBot ? "justify-start" : "justify-end"
      )}
    >
      <div className={cn("flex max-w-[85%] md:max-w-[70%] gap-3", isBot ? "flex-row" : "flex-row-reverse")}>
        {/* Avatar */}
        <div className="flex-shrink-0 mt-1">
          {isBot ? (
            <div className="w-8 h-8 rounded-full overflow-hidden shadow-sm border border-border">
              <img src={avatarImage} alt="AI Bot" className="w-full h-full object-cover" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500">
              <User size={16} />
            </div>
          )}
        </div>

        {/* Bubble */}
        <div className={cn(
          "px-5 py-3.5 text-sm md:text-base leading-relaxed",
          isBot ? "message-bubble-bot" : "message-bubble-user"
        )}>
          <p>{renderContent(content)}</p>
          <span className={cn(
            "text-[10px] block mt-1 opacity-70",
            isBot ? "text-muted-foreground" : "text-primary-foreground/70"
          )}>
            {timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
