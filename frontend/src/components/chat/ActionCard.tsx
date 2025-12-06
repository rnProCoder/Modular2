import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, CreditCard, Download, AlertTriangle, ArrowRight, Loader2 } from 'lucide-react';
import { ActionType } from '@/lib/mockData';
import { api } from '@/lib/api';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface ActionCardProps {
  actionType: ActionType;
  onComplete: () => void;
}

export const ActionCard: React.FC<ActionCardProps> = ({ actionType, onComplete }) => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleAction = async () => {
    setStatus('loading');
    try {
      await api.executeAction(actionType);
      setStatus('success');
      // Notify parent after animation
      setTimeout(onComplete, 1000);
    } catch (error) {
      console.error('Error executing action:', error);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 ml-11 max-w-[300px] flex items-center gap-3"
      >
        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">
          <Check size={16} strokeWidth={3} />
        </div>
        <div>
          <p className="font-semibold text-green-800">Action Completed</p>
          <p className="text-xs text-green-600">Your request has been processed.</p>
        </div>
      </motion.div>
    );
  }

  const renderContent = () => {
    switch (actionType) {
      case 'PAY_BILL':
        return {
          icon: <CreditCard className="w-5 h-5 text-primary" />,
          title: "Pay Total Due",
          subtitle: "$1,250.00 Due by Dec 15",
          buttonText: "Pay Now"
        };
      case 'CONVERT_EMI':
        return {
          icon: <ArrowRight className="w-5 h-5 text-purple-600" />,
          title: "Convert to EMI",
          subtitle: "Apple Store - $800.00",
          buttonText: "View Plans"
        };
      case 'DOWNLOAD_STATEMENT':
        return {
          icon: <Download className="w-5 h-5 text-blue-600" />,
          title: "Download Statement",
          subtitle: "November 2025 PDF",
          buttonText: "Download"
        };
      case 'BLOCK_CARD':
        return {
          icon: <AlertTriangle className="w-5 h-5 text-red-600" />,
          title: "Block Card",
          subtitle: "Permanent Block & Reissue",
          buttonText: "Block Immediately",
          variant: "destructive" as const
        };
      default:
        return null;
    }
  };

  const content = renderContent();
  if (!content) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-border rounded-xl p-4 mb-6 ml-11 max-w-[320px] shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex items-start gap-3 mb-4">
        <div className="p-2 bg-secondary/50 rounded-lg">
          {content.icon}
        </div>
        <div>
          <h3 className="font-medium text-sm text-foreground">{content.title}</h3>
          <p className="text-xs text-muted-foreground">{content.subtitle}</p>
        </div>
      </div>
      
      <Button 
        onClick={handleAction} 
        disabled={status === 'loading'}
        className={cn("w-full h-9 text-xs", content.variant === 'destructive' ? "bg-red-500 hover:bg-red-600" : "")}
        variant={content.variant === 'destructive' ? "destructive" : "default"}
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="w-3 h-3 mr-2 animate-spin" />
            Processing...
          </>
        ) : content.buttonText}
      </Button>
    </motion.div>
  );
};
