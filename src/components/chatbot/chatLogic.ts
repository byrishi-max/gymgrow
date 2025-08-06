import { ChatMessage, ChatResponse, ChatFlow } from './types';

export const getInitialMessage = (): ChatMessage => ({
  text: "Hey there! 👋 Welcome to FitGrow Marketing! I'm here to help gym owners like you grow their business and attract more members. 💪\n\nWhat can I help you with today? 🚀",
  sender: 'bot',
  timestamp: Date.now(),
});

export const handleUserMessage = (
  userMessage: string,
  currentFlow: ChatFlow,
  action?: string
): ChatResponse => {
  
  // Handle specific actions from quick replies
  if (action) {
    switch (action) {
      case 'services':
        return {
          message: {
            text: "Perfect! 🎯 Here are our specialized services for gyms and fitness centers:\n\n🎯 **Google Ads** - Get instant visibility and members\n📱 **Social Media Marketing** - Build your fitness community\n📍 **Local SEO** - Dominate local search results\n💻 **Website Design** - Convert visitors to members\n🔥 **Lead Generation** - Automated member acquisition\n📊 **Analytics & Reporting** - Track your growth\n\nWhich service interests you most? 🤔",
            sender: 'bot',
            timestamp: Date.now(),
          },
          nextFlow: 'services',
        };

      case 'book':
        return {
          message: {
            text: "Awesome! 📞 I'd love to get you connected with our team for a FREE strategy call.\n\nFirst, let me grab a few quick details so we can personalize your consultation and show you exactly how we'll grow your gym! 📈\n\nReady? ⬇️",
            sender: 'bot',
            timestamp: Date.now(),
          },
          nextFlow: 'lead-collection',
          showLeadForm: true,
        };

      case 'help':
        return {
          message: {
            text: "Great question! 🏋️ We specialize in helping gyms and fitness centers:\n\n✅ **Get MORE MEMBERS** through targeted advertising\n✅ **Boost online visibility** so people find you first\n✅ **Build a strong social presence** that engages your community\n✅ **Convert website visitors** into paying members\n✅ **Track everything** so you know what's working\n\nOur clients typically see 20-50% member growth in 3-6 months! 📈\n\nWant to see how we can help YOUR gym specifically? 🎯",
            sender: 'bot',
            timestamp: Date.now(),
          },
          nextFlow: 'services',
        };

      case 'google-ads':
        return getServiceDetail('google-ads');
      case 'social-media':
        return getServiceDetail('social-media');
      case 'local-seo':
        return getServiceDetail('local-seo');
      case 'website':
        return getServiceDetail('website');
      case 'leads':
        return getServiceDetail('leads');
      case 'all-services':
        return getServiceDetail('all');

      case 'pricing':
        return {
          message: {
            text: "💰 **Our Pricing Philosophy:**\n\nWe believe in ROI-focused partnerships! Our pricing depends on:\n• Your gym's current size\n• Which services you need\n• Your growth goals\n• Your local market\n\n**Typical Investment:** $1,500-$5,000/month\n**Expected ROI:** 3-5x return within 6 months\n\n🎯 Want exact pricing for YOUR gym? Let's chat! I'll create a custom proposal based on your specific needs and goals.\n\nReady for your free strategy call? 📞",
            sender: 'bot',
            timestamp: Date.now(),
          },
          nextFlow: 'booking',
        };

      case 'timeline':
        return {
          message: {
            text: "⏱️ **Realistic Timeline for Results:**\n\n**Week 1-2:** Setup & strategy implementation\n**Month 1:** Initial data and optimization\n**Month 2-3:** Consistent lead flow begins\n**Month 4-6:** Significant member growth (20-50%)\n**Month 6+:** Sustained growth and optimization\n\n🔥 **Quick wins:** You'll see website traffic and social engagement improve within days!\n\n📈 **Real growth:** Most gyms see their first new members from our campaigns within 2-4 weeks.\n\nEvery gym is different, but we guarantee you'll see improvement! Want to discuss your specific timeline? 📞",
            sender: 'bot',
            timestamp: Date.now(),
          },
          nextFlow: 'booking',
        };

      case 'schedule':
        return {
          message: {
            text: "🎉 Perfect! Here's how to book your FREE strategy call:\n\n📅 **[Book Your Call Here]** → bit.ly/gym-strategy-call\n\n⏰ **What to expect (30 minutes):**\n• Review your current marketing\n• Identify biggest growth opportunities\n• Create a custom action plan\n• Show you exactly how we'll get results\n\n💡 **Come prepared with:**\n• Current member count\n• Monthly membership goals\n• Your biggest marketing challenges\n\n🎁 **Bonus:** Even if we don't work together, you'll leave with a actionable plan to grow your gym!\n\nSee you soon! 💪",
            sender: 'bot',
            timestamp: Date.now(),
          },
          nextFlow: 'booking',
        };

      case 'restart':
        return {
          message: getInitialMessage(),
          nextFlow: 'greeting',
        };

      default:
        return handleGeneralMessage(userMessage, currentFlow);
    }
  }

  return handleGeneralMessage(userMessage, currentFlow);
};

const getServiceDetail = (service: string): ChatResponse => {
  const serviceDetails = {
    'google-ads': {
      text: "🎯 **Google Ads for Gyms**\n\n✅ **What we do:**\n• Target people actively searching for gyms\n• Create compelling ads that convert\n• Track every lead and member signup\n• Optimize for lowest cost-per-member\n\n💡 **Perfect for:** Gyms wanting immediate visibility and quick member growth\n\n📈 **Results:** Most clients see 20-40 new members in first 90 days\n\n💰 **Investment:** From $1,500/month + ad spend\n\nWant to see how Google Ads could work for YOUR gym? 🚀",
      nextFlow: 'service-detail' as ChatFlow,
    },
    'social-media': {
      text: "📱 **Social Media Marketing for Gyms**\n\n✅ **What we do:**\n• Create engaging fitness content daily\n• Build your community and brand\n• Run targeted membership campaigns\n• Showcase member transformations\n\n💡 **Perfect for:** Gyms wanting to build brand loyalty and community\n\n📈 **Results:** 50-200% increase in social engagement, 15-30% more referrals\n\n💰 **Investment:** From $1,200/month\n\nReady to make your gym the talk of the town? 🔥",
      nextFlow: 'service-detail' as ChatFlow,
    },
    'local-seo': {
      text: "📍 **Local SEO for Gyms**\n\n✅ **What we do:**\n• Get you ranked #1 for 'gym near me'\n• Optimize Google My Business\n• Build local citations and reviews\n• Create location-specific content\n\n💡 **Perfect for:** Gyms wanting to dominate local search results\n\n📈 **Results:** 40-80% increase in local visibility and walk-ins\n\n💰 **Investment:** From $800/month\n\nWant to be the first gym people find? 🥇",
      nextFlow: 'service-detail' as ChatFlow,
    },
    'website': {
      text: "💻 **Gym Website Design**\n\n✅ **What we do:**\n• Design conversion-focused websites\n• Mobile-optimized for all devices\n• Integrate online membership signups\n• Fast loading and SEO-ready\n\n💡 **Perfect for:** Gyms with outdated websites or poor conversion rates\n\n📈 **Results:** 60-150% increase in online signups\n\n💰 **Investment:** From $3,000 (one-time) + monthly maintenance\n\nReady for a website that actually converts? 🎨",
      nextFlow: 'service-detail' as ChatFlow,
    },
    'leads': {
      text: "🔥 **Lead Generation for Gyms**\n\n✅ **What we do:**\n• Multi-channel lead capture systems\n• Automated follow-up sequences\n• Lead scoring and qualification\n• CRM integration and management\n\n💡 **Perfect for:** Gyms wanting consistent, qualified leads on autopilot\n\n📈 **Results:** 50-100 qualified leads per month\n\n💰 **Investment:** From $2,000/month\n\nWant a steady stream of potential members? 📞",
      nextFlow: 'service-detail' as ChatFlow,
    },
    'all': {
      text: "📋 **Complete Marketing Suite for Gyms**\n\n🎯 **Google Ads** - Instant visibility ($1,500+/mo)\n📱 **Social Media** - Community building ($1,200+/mo)\n📍 **Local SEO** - Local dominance ($800+/mo)\n💻 **Website Design** - Conversion machine ($3,000 one-time)\n🔥 **Lead Generation** - Automated leads ($2,000+/mo)\n📊 **Analytics** - Track everything ($500+/mo)\n\n💡 **Best Value:** Most gyms start with 2-3 services and add more as they grow!\n\n🎁 **Package deals available** - Save 15-25% on multi-service packages\n\nWhich services interest you most? 🤔",
      nextFlow: 'services' as ChatFlow,
    },
  };

  const detail = serviceDetails[service as keyof typeof serviceDetails];
  return {
    message: {
      text: detail.text,
      sender: 'bot',
      timestamp: Date.now(),
    },
    nextFlow: detail.nextFlow,
  };
};

const handleGeneralMessage = (message: string, currentFlow: ChatFlow): ChatResponse => {
  const lowerMessage = message.toLowerCase();

  // Check for common keywords
  if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('pricing')) {
    return {
      message: {
        text: "💰 Great question about pricing! Our investment depends on your gym's specific needs and goals.\n\n**Quick Answer:** Most gyms invest $1,500-$5,000/month and see 3-5x ROI within 6 months.\n\n**For exact pricing:** I'd love to create a custom proposal based on your gym's situation. Want to chat for 15 minutes so I can give you accurate numbers? 📞",
        sender: 'bot',
        timestamp: Date.now(),
      },
      nextFlow: 'booking',
    };
  }

  if (lowerMessage.includes('how long') || lowerMessage.includes('timeline') || lowerMessage.includes('results')) {
    return {
      message: {
        text: "⏱️ **Timeline for Results:**\n\nMost gyms see:\n• Initial improvements in 2-4 weeks\n• Significant member growth by month 3\n• 20-50% member increase by month 6\n\nOf course, every gym is different! Your timeline depends on your current situation and which services you choose.\n\nWant to discuss a realistic timeline for YOUR gym specifically? 📈",
        sender: 'bot',
        timestamp: Date.now(),
      },
      nextFlow: 'faq',
    };
  }

  if (lowerMessage.includes('book') || lowerMessage.includes('call') || lowerMessage.includes('consultation')) {
    return {
      message: {
        text: "📞 Perfect! I'd love to get you scheduled for a FREE strategy call.\n\nLet me grab your details first so our team can prepare a custom plan for your gym! Takes just 30 seconds ⬇️",
        sender: 'bot',
        timestamp: Date.now(),
      },
      nextFlow: 'lead-collection',
      showLeadForm: true,
    };
  }

  // Default response
  return {
    message: {
      text: "I understand! 😊 Let me help you with that.\n\nHere's what I can help you with:\n\n🎯 **Learn about our services** - See how we help gyms grow\n📞 **Book a free strategy call** - Get a custom plan\n💰 **Pricing information** - Investment and ROI details\n⏱️ **Timeline questions** - When you'll see results\n\nWhat would be most helpful for you right now? 🤔",
      sender: 'bot',
      timestamp: Date.now(),
    },
    nextFlow: 'faq',
  };
};