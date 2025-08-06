import React, { useState, useRef, useEffect } from 'react';
import { X, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import Message from './Message';
import QuickReplies from './QuickReplies';
import LeadForm from './LeadForm';
import { ChatMessage, ChatFlow } from './types';
import { getInitialMessage, handleUserMessage } from './chatLogic';

interface ChatInterfaceProps {
  onClose: () => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([getInitialMessage()]);
  const [inputValue, setInputValue] = useState('');
  const [chatFlow, setChatFlow] = useState<ChatFlow>('greeting');
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const addMessage = (message: ChatMessage) => {
    setMessages(prev => [...prev, message]);
  };

  const handleQuickReply = (text: string, action?: string) => {
    addMessage({ text, sender: 'user', timestamp: Date.now() });
    
    setIsTyping(true);
    setTimeout(() => {
      const response = handleUserMessage(text, chatFlow, action);
      setIsTyping(false);
      addMessage(response.message);
      setChatFlow(response.nextFlow);
      
      if (response.showLeadForm) {
        setShowLeadForm(true);
      }
    }, 1000);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    
    addMessage({ text: inputValue, sender: 'user', timestamp: Date.now() });
    
    setIsTyping(true);
    setTimeout(() => {
      const response = handleUserMessage(inputValue, chatFlow);
      setIsTyping(false);
      addMessage(response.message);
      setChatFlow(response.nextFlow);
      setInputValue('');
      
      if (response.showLeadForm) {
        setShowLeadForm(true);
      }
    }, 1000);
  };

  const handleLeadSubmit = (leadData: any) => {
    setShowLeadForm(false);
    addMessage({
      text: `Thank you ${leadData.name}! 🎉 I've got your details and someone from our team will reach out within 24 hours. In the meantime, would you like to book a free strategy call? 📞`,
      sender: 'bot',
      timestamp: Date.now(),
    });
    setChatFlow('booking');
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b bg-primary text-primary-foreground">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <span className="text-primary font-bold text-sm">💪</span>
          </div>
          <div>
            <h3 className="font-semibold text-sm">FitGrow Assistant</h3>
            <p className="text-xs opacity-90">Online • Ready to help!</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} className="text-primary-foreground hover:bg-white/20">
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {messages.map((message, index) => (
            <Message key={index} message={message} />
          ))}
          
          {isTyping && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white text-xs">💪</span>
              </div>
              <div className="bg-muted p-2 rounded-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}

          {/* Quick Replies */}
          {!showLeadForm && !isTyping && (
            <QuickReplies flow={chatFlow} onReply={handleQuickReply} />
          )}

          {/* Lead Form */}
          {showLeadForm && (
            <LeadForm onSubmit={handleLeadSubmit} onClose={() => setShowLeadForm(false)} />
          )}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="p-4 border-t">
        <div className="flex space-x-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your message..."
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            className="flex-1"
          />
          <Button onClick={handleSendMessage} size="icon">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;