import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Paperclip, MoreVertical, Search, Phone, Video, Loader2 } from 'lucide-react';
import { Message, BotAction } from '@/lib/mockData';
import { api } from '@/lib/api';
import { MessageBubble } from './MessageBubble';
import { ActionCard } from './ActionCard';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

export const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'bot',
      content: "Hello! I'm your OneCard AI Assistant. I can help you with your account, transactions, bills, and more. How can I assist you today?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const handleMicClick = async () => {
    if (isListening) {
      // Stop recording
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
        setIsListening(false);
      }
    } else {
      // Start recording
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;
        audioChunksRef.current = [];

        mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            audioChunksRef.current.push(event.data);
          }
        };

        mediaRecorder.onstop = async () => {
          const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });

          // Send to backend for transcription
          try {
            const response = await api.transcribeAudio(audioBlob);
            if (response.success && response.text) {
              setInputValue(prev => (prev ? `${prev} ${response.text}` : response.text));
            }
          } catch (error) {
            console.error('Transcription error:', error);
            alert("Failed to transcribe audio. Please try again.");
          }

          // Stop all tracks to release microphone
          stream.getTracks().forEach(track => track.stop());
        };

        mediaRecorder.start();
        setIsListening(true);
      } catch (err) {
        console.error('Microphone access error:', err);
        alert("Could not access microphone. Please allow permissions.");
      }
    }
  };
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto scroll to bottom
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = async () => {
    console.log('Sending message:', inputValue);
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    try {
      // Call real backend API
      const response = await api.sendMessage(userMessage.content);

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        content: response.data.content,
        timestamp: new Date(),
        action: response.data.action ? { type: response.data.action as any, status: 'pending' } : undefined
      };

      setIsTyping(false);
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      setIsTyping(false);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full bg-white/50 backdrop-blur-sm relative overflow-hidden">

      {/* Header */}
      <div className="h-16 border-b border-border/50 flex items-center justify-between px-6 bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-2.5 h-2.5 bg-green-500 rounded-full absolute bottom-0 right-0 border-2 border-white"></div>
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg font-display">
              AI
            </div>
          </div>
          <div>
            <h2 className="font-display font-semibold text-foreground text-sm md:text-base">OneCard Assistant</h2>
            <p className="text-xs text-muted-foreground">Online | Typical reply time: Instant</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Button variant="ghost" size="icon" className="hidden sm:flex hover:bg-secondary/50">
            <Search className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="hover:bg-secondary/50">
            <MoreVertical className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-2 scroll-smooth" ref={scrollRef}>
        <div className="text-center py-4">
          <span className="text-[10px] font-medium text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full">
            Today
          </span>
        </div>

        {messages.map((msg) => (
          <React.Fragment key={msg.id}>
            <MessageBubble
              role={msg.role}
              content={msg.content}
              timestamp={msg.timestamp}
            />
            {msg.action && (
              <ActionCard
                actionType={msg.action.type}
                onComplete={() => { }}
              />
            )}
          </React.Fragment>
        ))}

        {isTyping && (
          <div className="flex justify-start mb-6">
            <div className="ml-11 bg-secondary/30 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
              <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce"></span>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-border/50 bg-white/80 backdrop-blur-md">
        <div className="max-w-4xl mx-auto relative flex items-center gap-2 bg-secondary/30 p-2 rounded-2xl border border-transparent focus-within:border-primary/20 focus-within:bg-white transition-all shadow-sm">
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground shrink-0 rounded-xl h-10 w-10">
            <Paperclip className="w-5 h-5" />
          </Button>

          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message nicely..."
            className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 px-2 h-10 text-base shadow-none"
          />

          <div className="flex items-center gap-1 shrink-0">
            {inputValue.trim() ? (
              <Button
                onClick={handleSendMessage}
                size="icon"
                className="h-10 w-10 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-md transition-all hover:scale-105 active:scale-95"
              >
                <Send className="w-5 h-5 ml-0.5" />
              </Button>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                className={`text-muted-foreground shrink-0 rounded-xl h-10 w-10 ${isListening ? 'bg-red-100 text-red-500 animate-pulse' : 'hover:text-primary'}`}
                onClick={handleMicClick}
              >
                <Mic className={`w-5 h-5 ${isListening ? 'fill-current' : ''}`} />
              </Button>
            )}
          </div>
        </div>
        <div className="text-center mt-2">
          <p className="text-[10px] text-muted-foreground/60">
            AI can make mistakes. Please verify critical financial information.
          </p>
        </div>
      </div>
    </div>
  );
};
