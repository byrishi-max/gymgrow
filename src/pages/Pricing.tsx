import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Check, X, Star, TrendingUp, Zap, Crown, Target, ArrowRight, Shield, Users, DollarSign, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: 'STARTER',
      description: 'Perfect for new gyms getting started with digital marketing',
      icon: Zap,
      monthlyPrice: 1497,
      annualPrice: 1347, // 10% discount
      popular: false,
      badge: 'Most Popular',
      features: [
        'Google My Business optimization',
        'Basic local SEO (5 keywords)',
        'Website audit & optimization',
        'Monthly performance reports',
        'Email support',
        '1 hour monthly consultation',
      ],
      notIncluded: [
        'Social media management',
        'Paid advertising',
        'Advanced SEO',
        'Priority support',
        'Dedicated account manager'
      ],
      results: {
        members: '+50-100',
        revenue: '+$5K-15K',
        timeline: '1-3 months'
      }
    },
    {
      name: 'GROWTH',
      description: 'Our most popular package for established gyms ready to scale',
      icon: TrendingUp,
      monthlyPrice: 2997,
      annualPrice: 2697, // 10% discount
      popular: true,
      badge: 'Best Value',
      features: [
        'Everything in Starter',
        'Advanced local SEO (15 keywords)',
        'Google Ads management ($1K+ ad spend)',
        'Facebook & Instagram ads',
        'Social media management',
        'Weekly performance reports',
        'Priority email & phone support',
        '2 hours monthly consultation',
        'Landing page optimization'
      ],
      notIncluded: [
        'Dedicated account manager',
        'Custom website development',
        'Video production'
      ],
      results: {
        members: '+100-250',
        revenue: '+$15K-40K',
        timeline: '2-4 months'
      }
    },
    {
      name: 'ENTERPRISE',
      description: 'Complete marketing solution for multi-location gyms and franchises',
      icon: Crown,
      monthlyPrice: 4997,
      annualPrice: 4497, // 10% discount
      popular: false,
      badge: 'Premium',
      features: [
        'Everything in Growth',
        'Dedicated account manager',
        'Advanced SEO (25+ keywords)',
        'Multiple location management',
        'Custom website development',
        'Email marketing automation',
        'Review management system',
        'Competitor analysis',
        'Weekly strategy calls',
        'Priority support (24/7)',
        'Custom reporting dashboard',
        'Video testimonial production'
      ],
      notIncluded: [],
      results: {
        members: '+250-500',
        revenue: '+$40K-100K',
        timeline: '3-5 months'
      }
    }
  ];

  const addOns = [
    {
      name: 'Professional Website',
      description: 'Custom-designed, mobile-responsive website',
      price: 4997,
      oneTime: true,
      features: [
        'Custom responsive design',
        'Member portal integration',
        'Class scheduling system',
        'Payment processing setup',
        'SEO optimization',
        '6 months maintenance included'
      ]
    },
    {
      name: 'Video Production Package',
      description: 'Professional video content for marketing',
      price: 2497,
      oneTime: true,
      features: [
        '3 testimonial videos',
        '1 facility tour video',
        '2 trainer introduction videos',
        'Professional editing',
        'Multiple format delivery',
        'Usage rights included'
      ]
    },
    {
      name: 'Brand Identity Redesign',
      description: 'Complete brand makeover and guidelines',
      price: 1997,
      oneTime: true,
      features: [
        'Logo design & variations',
        'Brand color palette',
        'Typography guidelines',
        'Brand guidelines document',
        'Social media templates',
        'Print materials design'
      ]
    }
  ];

  const faqs = [
    {
      question: 'What\'s included in the setup process?',
      answer: 'Every package includes a comprehensive onboarding process where we audit your current marketing, set up tracking systems, and create your custom strategy. This typically takes 2-3 weeks.'
    },
    {
      question: 'How long are the contracts?',
      answer: 'We offer both monthly and annual contracts. Annual contracts receive a 10% discount and include additional strategy sessions.'
    },
    {
      question: 'What if I want to upgrade or downgrade?',
      answer: 'You can change your plan at any time. Upgrades take effect immediately, while downgrades take effect at your next billing cycle.'
    },
    {
      question: 'Do you guarantee results?',
      answer: 'While we can\'t guarantee specific numbers, we do guarantee our effort and expertise. If you\'re not satisfied after 90 days, we\'ll work with you to make it right.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-dark">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-body font-semibold text-sm mb-6">
              <Target className="w-4 h-4 mr-2" />
              Pricing Plans
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-8 leading-none">
              <span className="text-gradient block">SIMPLE,</span>
              <span className="text-foreground block">TRANSPARENT</span>
              <span className="text-gradient block">PRICING</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 font-body leading-relaxed">
              Choose the plan that fits your gym's size and goals. All plans include our 
              proven strategies and dedicated support to help you grow.
            </p>
            
            {/* Billing Toggle */}
            <div className="flex items-center justify-center space-x-6">
              <span className={`font-body font-semibold text-lg ${!isAnnual ? 'text-foreground' : 'text-muted-foreground'}`}>
                Monthly
              </span>
              <div className="relative">
                <button
                  onClick={() => setIsAnnual(!isAnnual)}
                  className={`pricing-toggle ${isAnnual ? 'active' : ''} w-20 h-12`}
                >
                  <div className={`absolute top-1 left-1 w-10 h-10 bg-white rounded-full shadow-lg transition-transform duration-300 ${isAnnual ? 'translate-x-8' : ''}`} />
                </button>
              </div>
              <span className={`font-body font-semibold text-lg ${isAnnual ? 'text-foreground' : 'text-muted-foreground'}`}>
                Annual
              </span>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-success/20 border border-success/30 text-success font-body font-semibold text-sm">
                <Shield className="w-4 h-4 mr-2" />
                Save 10%
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-32 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative glass rounded-3xl p-10 shadow-2xl border transition-all duration-500 hover:shadow-glow hover:-translate-y-2 ${
                  plan.popular 
                    ? 'border-primary/50 shadow-primary/20 transform scale-105' 
                    : 'border-border/50 hover:border-primary/30'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-primary text-white px-6 py-3 rounded-full text-sm font-display font-bold flex items-center shadow-lg">
                      <Star className="h-4 w-4 mr-2" />
                      {plan.badge}
                    </div>
                  </div>
                )}

                {/* Header */}
                <div className="text-center mb-10">
                  <div className="bg-gradient-primary p-5 rounded-2xl w-fit mx-auto mb-6 shadow-lg">
                    <plan.icon className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-display font-bold mb-4 text-gradient">{plan.name}</h3>
                  <p className="text-muted-foreground mb-8 font-body leading-relaxed">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-5xl font-display font-bold text-gradient">
                      ${isAnnual ? plan.annualPrice : plan.monthlyPrice}
                    </span>
                    <span className="text-muted-foreground font-body">/month</span>
                  </div>
                  {isAnnual && (
                    <div className="text-sm text-success font-body font-semibold">
                      Save ${(plan.monthlyPrice - plan.annualPrice) * 12}/year
                    </div>
                  )}
                </div>

                {/* Expected Results */}
                <div className="glass rounded-2xl p-6 mb-8">
                  <h4 className="font-display font-bold mb-4 text-center text-gradient">Expected Results</h4>
                  <div className="grid grid-cols-1 gap-4 text-sm font-body">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-primary" />
                        <span>New Members:</span>
                      </div>
                      <span className="font-display font-bold text-success">{plan.results.members}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <DollarSign className="h-4 w-4 text-primary" />
                        <span>Revenue Increase:</span>
                      </div>
                      <span className="font-display font-bold text-success">{plan.results.revenue}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-primary" />
                        <span>Timeline:</span>
                      </div>
                      <span className="font-display font-bold">{plan.results.timeline}</span>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-6 mb-10">
                  <h4 className="font-display font-bold text-gradient">What's Included:</h4>
                  <ul className="space-y-4">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <div className="bg-success/20 p-1 rounded-full mt-1">
                          <Check className="h-4 w-4 text-success flex-shrink-0" />
                        </div>
                        <span className="text-sm font-body">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {plan.notIncluded.length > 0 && (
                    <div className="pt-6 border-t border-border/50">
                      <ul className="space-y-3">
                        {plan.notIncluded.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start space-x-3">
                            <div className="bg-muted/50 p-1 rounded-full mt-1">
                              <X className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                            </div>
                            <span className="text-sm text-muted-foreground font-body">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* CTA Button */}
                <Link to="/consultation">
                  <Button 
                    className={`w-full text-lg py-4 ${plan.popular ? 'btn-hero' : 'btn-outline-hero'}`}
                  >
                    GET STARTED
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-32 bg-gradient-dark relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="section-header">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-body font-semibold text-sm mb-6">
              <Target className="w-4 h-4 mr-2" />
              Add-On Services
            </div>
            <h2 className="section-title">ADD-ON SERVICES</h2>
            <p className="section-subtitle">
              Enhance your marketing with these one-time services
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {addOns.map((addon, index) => (
              <div key={index} className="glass rounded-2xl p-8 shadow-2xl border border-border/50 hover:shadow-glow transition-all duration-300 hover:-translate-y-2">
                <h3 className="text-2xl font-display font-bold mb-4 text-gradient">{addon.name}</h3>
                <p className="text-muted-foreground mb-6 font-body leading-relaxed">{addon.description}</p>
                <div className="mb-8">
                  <span className="text-3xl font-display font-bold text-gradient">${addon.price}</span>
                  <span className="text-muted-foreground font-body"> one-time</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {addon.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <div className="bg-success/20 p-1 rounded-full mt-1">
                        <Check className="h-4 w-4 text-success flex-shrink-0" />
                      </div>
                      <span className="text-sm font-body">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/consultation">
                  <Button className="btn-outline-hero w-full text-lg py-4">
                    ADD TO PACKAGE
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-32 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="section-header">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-body font-semibold text-sm mb-6">
              <Target className="w-4 h-4 mr-2" />
              FAQ
            </div>
            <h2 className="section-title">FREQUENTLY ASKED QUESTIONS</h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="glass rounded-2xl p-8 border border-border/50 hover:shadow-glow transition-all duration-300">
                <h3 className="font-display font-bold mb-4 text-gradient">{faq.question}</h3>
                <p className="text-muted-foreground font-body leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-hero relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white font-body font-semibold text-sm mb-6">
            <Target className="w-4 h-4 mr-2" />
            Ready to Transform?
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">
            READY TO TRANSFORM YOUR GYM?
          </h2>
          <p className="text-xl opacity-90 mb-10 font-body leading-relaxed">
            Choose your plan or schedule a consultation to discuss a custom solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/consultation">
              <Button className="btn-metal text-lg px-10 py-6">
                GET FREE CONSULTATION
              </Button>
            </Link>
            <Link to="/contact">
              <Button className="btn-outline-hero text-lg px-10 py-6 border-white text-white hover:bg-white hover:text-primary">
                CONTACT SALES TEAM
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;
