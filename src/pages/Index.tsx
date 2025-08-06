import React from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import ServicesOverview from '@/components/ServicesOverview';
import StatsSection from '@/components/StatsSection';
import PortfolioPreview from '@/components/PortfolioPreview';
import TestimonialsPreview from '@/components/TestimonialsPreview';
import CallToActionSection from '@/components/CallToActionSection';
import Footer from '@/components/Footer';
import ChatbotWidget from '@/components/chatbot/ChatbotWidget';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <ServicesOverview />
      <StatsSection />
      <PortfolioPreview />
      <TestimonialsPreview />
      <CallToActionSection />
      <Footer />
      <ChatbotWidget />
    </div>
  );
};

export default Index;
