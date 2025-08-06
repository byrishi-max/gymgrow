import React from 'react';
import { Button } from '@/components/ui/button';
import { ChatFlow } from './types';

interface QuickRepliesProps {
  flow: ChatFlow;
  onReply: (text: string, action?: string) => void;
}

const QuickReplies: React.FC<QuickRepliesProps> = ({ flow, onReply }) => {
  const getQuickReplies = () => {
    switch (flow) {
      case 'greeting':
        return [
          { text: 'Show me your services 📋', action: 'services' },
          { text: 'Book a free call 📞', action: 'book' },
          { text: 'How can you help my gym? 🏋️', action: 'help' },
        ];
      
      case 'services':
        return [
          { text: 'Google Ads 🎯', action: 'google-ads' },
          { text: 'Social Media 📱', action: 'social-media' },
          { text: 'Local SEO 📍', action: 'local-seo' },
          { text: 'Website Design 💻', action: 'website' },
          { text: 'Lead Generation 🔥', action: 'leads' },
          { text: 'All Services 📋', action: 'all-services' },
        ];
      
      case 'service-detail':
        return [
          { text: 'Tell me more 💡', action: 'more-info' },
          { text: 'Show pricing 💰', action: 'pricing' },
          { text: 'Book consultation 📞', action: 'book' },
          { text: 'Other services ↩️', action: 'services' },
        ];
      
      case 'booking':
        return [
          { text: 'Yes, book a call! 📞', action: 'schedule' },
          { text: 'Send me info first 📧', action: 'info' },
          { text: 'What\'s the process? 🤔', action: 'process' },
        ];
      
      case 'faq':
        return [
          { text: 'Pricing info 💰', action: 'pricing' },
          { text: 'How long to see results? ⏱️', action: 'timeline' },
          { text: 'Book a call 📞', action: 'book' },
          { text: 'Start over 🔄', action: 'restart' },
        ];
      
      default:
        return [
          { text: 'Show services 📋', action: 'services' },
          { text: 'Book a call 📞', action: 'book' },
          { text: 'Start over 🔄', action: 'restart' },
        ];
    }
  };

  const quickReplies = getQuickReplies();

  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {quickReplies.map((reply, index) => (
        <Button
          key={index}
          variant="outline"
          size="sm"
          onClick={() => onReply(reply.text, reply.action)}
          className="text-xs h-8 rounded-full border-primary/20 hover:bg-primary/10"
        >
          {reply.text}
        </Button>
      ))}
    </div>
  );
};

export default QuickReplies;