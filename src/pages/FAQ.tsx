import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChevronDown, Search, MessageCircle, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([0]);
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    'All Questions',
    'Getting Started',
    'Services & Pricing',
    'Results & Timeline',
    'Contracts & Billing',
    'Technical Support'
  ];

  const [selectedCategory, setSelectedCategory] = useState('All Questions');

  const faqs = [
    {
      category: 'Getting Started',
      question: 'How quickly can we get started with GymGrow?',
      answer: 'We can typically begin your marketing campaigns within 2-3 weeks of signing up. This includes our comprehensive onboarding process where we audit your current marketing, set up tracking systems, research your local market, and develop your custom strategy. Some tactics like Google My Business optimization can start immediately, while others like SEO take a bit longer to set up properly.'
    },
    {
      category: 'Getting Started',
      question: 'What information do you need from us to get started?',
      answer: 'We\'ll need access to your current marketing accounts (Google My Business, social media, website), information about your target audience, current marketing efforts, business goals, and any existing brand guidelines. Don\'t worry - we\'ll walk you through everything step-by-step during onboarding.'
    },
    {
      category: 'Services & Pricing',
      question: 'What\'s included in each pricing package?',
      answer: 'Our Starter package ($1,497/mo) includes Google My Business optimization, basic local SEO, website audit, and monthly reporting. The Growth package ($2,997/mo) adds Google Ads management, social media management, advanced SEO, and priority support. The Enterprise package ($4,997/mo) includes everything plus a dedicated account manager, custom website development, and weekly strategy calls.'
    },
    {
      category: 'Services & Pricing',
      question: 'Do you offer month-to-month contracts?',
      answer: 'Yes, we offer both monthly and annual contracts. Monthly contracts give you flexibility, while annual contracts receive a 10% discount and include additional strategy sessions. We believe in earning your business every month through results, not locking you into long-term commitments.'
    },
    {
      category: 'Services & Pricing',
      question: 'Are there any setup fees or hidden costs?',
      answer: 'No setup fees or hidden costs. Our pricing is completely transparent. The only additional costs would be your advertising budget (for Google Ads, Facebook Ads, etc.) which goes directly to the platforms, not to us. We\'ll always discuss and approve any additional services before implementation.'
    },
    {
      category: 'Results & Timeline',
      question: 'How long does it take to see results?',
      answer: 'Timeline varies by service: Google My Business optimization shows results in 2-4 weeks, paid advertising in 2-8 weeks, and SEO in 3-6 months. Most clients see meaningful improvements in leads and revenue within the first 60-90 days. We provide monthly reports so you can track progress every step of the way.'
    },
    {
      category: 'Results & Timeline',
      question: 'What kind of results can we expect?',
      answer: 'Our average client sees a 300% increase in revenue within the first year. Specific results vary based on your market, competition, and starting point, but typical improvements include: 50-200% increase in website traffic, 100-400% increase in leads, 15-50% improvement in conversion rates, and first-page Google rankings for target keywords.'
    },
    {
      category: 'Results & Timeline',
      question: 'How do you measure and report on success?',
      answer: 'We track everything that matters: website traffic, lead generation, phone calls, form submissions, keyword rankings, social media engagement, and most importantly - new member acquisitions and revenue growth. You\'ll receive detailed monthly reports and have access to a client dashboard 24/7.'
    },
    {
      category: 'Contracts & Billing',
      question: 'Can we cancel our contract at any time?',
      answer: 'Yes, you can cancel with 30 days written notice. However, we recommend giving marketing campaigns at least 90 days to show their full potential. Most of our clients see their best results after the 3-month mark as campaigns optimize and gain momentum.'
    },
    {
      category: 'Contracts & Billing',
      question: 'How does billing work?',
      answer: 'Billing is monthly in advance via credit card or ACH transfer. Your first payment is due upon signing, then automatically charged on the same date each month. Annual contracts are billed upfront with the 10% discount applied. All invoices include detailed breakdowns of services provided.'
    },
    {
      category: 'Contracts & Billing',
      question: 'Can we upgrade or downgrade our package?',
      answer: 'Absolutely! You can upgrade your package at any time and the new services begin immediately. Downgrades take effect at your next billing cycle. We\'ll help you choose the right package based on your budget and goals, and adjust as your business grows.'
    },
    {
      category: 'Technical Support',
      question: 'What level of support do you provide?',
      answer: 'All clients receive email support with responses within 24 hours. Growth and Enterprise clients get priority support with faster response times. Enterprise clients also receive weekly strategy calls and a dedicated account manager. Emergency support is available for critical issues.'
    },
    {
      category: 'Technical Support',
      question: 'Do you work with gyms that already have existing marketing?',
      answer: 'Yes! Many of our clients come to us with existing marketing efforts. We\'ll audit what\'s working, improve what isn\'t, and fill in the gaps. We can work alongside your current team or take over completely - whatever works best for your situation.'
    },
    {
      category: 'Technical Support',
      question: 'What if we\'re not happy with the results?',
      answer: 'While we can\'t guarantee specific numbers (no honest agency can), we do guarantee our effort and expertise. If you\'re not satisfied after 90 days, we\'ll work with you to adjust the strategy at no additional cost. Our 95% client retention rate speaks to our commitment to your success.'
    },
    {
      category: 'Services & Pricing',
      question: 'Do you work with all types of fitness businesses?',
      answer: 'We specialize in traditional gyms, boutique fitness studios, CrossFit boxes, martial arts schools, yoga studios, and personal training businesses. Our strategies are specifically designed for the fitness industry, which is why they\'re so effective compared to general marketing agencies.'
    },
    {
      category: 'Getting Started',
      question: 'Do you work with gyms outside the United States?',
      answer: 'Currently, we focus exclusively on the US and Canadian markets where we have deep expertise in local search algorithms, advertising platforms, and consumer behavior. This specialization allows us to deliver better results than agencies that try to serve every market globally.'
    }
  ];

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === 'All Questions' || faq.category === selectedCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-muted/50 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to know about working with GymGrow. 
              Can't find your answer? Contact our team directly.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                type="text"
                placeholder="Search questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-14 text-lg rounded-xl"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12">
              <h3 className="text-2xl font-bold mb-4">No questions found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search or category filter, or contact us directly.
              </p>
              <Link to="/contact">
                <Button variant="hero">Contact Support</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFaqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow"
                >
                  <button
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-muted/50 transition-colors rounded-xl"
                    onClick={() => toggleItem(index)}
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg pr-4">{faq.question}</h3>
                      <span className="inline-block mt-2 text-xs text-primary font-medium bg-primary/10 px-2 py-1 rounded-full">
                        {faq.category}
                      </span>
                    </div>
                    <ChevronDown 
                      className={`h-5 w-5 text-muted-foreground transition-transform ${
                        openItems.includes(index) ? 'rotate-180' : ''
                      }`} 
                    />
                  </button>
                  
                  {openItems.includes(index) && (
                    <div className="px-6 pb-6">
                      <div className="pt-4 border-t border-border">
                        <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Still Have Questions?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Our team is here to help. Choose how you'd like to get in touch.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-card p-6 rounded-xl border border-border">
              <MessageCircle className="h-8 w-8 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Live Chat</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Chat with our team Monday-Friday, 9am-6pm EST
              </p>
              <Button variant="outline" size="sm" className="w-full">
                Start Chat
              </Button>
            </div>
            
            <div className="bg-card p-6 rounded-xl border border-border">
              <Phone className="h-8 w-8 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Phone Support</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Call us at (555) 123-4567 during business hours
              </p>
              <Button variant="outline" size="sm" className="w-full">
                Call Now
              </Button>
            </div>
            
            <div className="bg-card p-6 rounded-xl border border-border">
              <Mail className="h-8 w-8 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Email Support</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Send us an email and we'll respond within 2 hours
              </p>
              <Link to="/contact">
                <Button variant="outline" size="sm" className="w-full">
                  Send Email
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/consultation">
              <Button variant="hero" size="xl">
                Schedule Free Consultation
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="xl">
                Contact Our Team
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FAQ;
