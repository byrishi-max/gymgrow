export interface ChatMessage {
  text: string;
  sender: 'user' | 'bot';
  timestamp: number;
}

export type ChatFlow = 
  | 'greeting'
  | 'services'
  | 'service-detail'
  | 'lead-collection'
  | 'booking'
  | 'faq'
  | 'custom';

export interface ChatResponse {
  message: ChatMessage;
  nextFlow: ChatFlow;
  showLeadForm?: boolean;
}

export interface LeadData {
  name: string;
  gymName: string;
  email: string;
  phone: string;
  preferredServices: string[];
}