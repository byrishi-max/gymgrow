import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      title: 'Local SEO Domination',
      description: 'Get your gym found first when people search for fitness centers in your area.',
      price: '$1,997',
      period: '/month',
      features: [
        'Google My Business optimization',
        'Local keyword research & ranking',
        'Citation building & management',
        'Review generation & management',
        'Local content creation',
        'Competitor analysis',
        'Monthly ranking reports',
        'Schema markup implementation'
      ],
      popular: false
    },
    {
      title: 'Complete Digital Marketing',
      description: 'Full-service marketing solution for maximum growth and lead generation.',
      price: '$4,997',
      period: '/month',
      features: [
        'Everything in Local SEO',
        'Google Ads management',
        'Facebook & Instagram ads',
        'Social media management',
        'Website optimization',
        'Lead generation funnels',
        'Email marketing automation',
        'Weekly strategy calls',
        'Dedicated account manager',
        'Priority support'
      ],
      popular: true
    },
    {
      title: 'Social Media Marketing',
      description: 'Build a strong social presence that converts followers into members.',
      price: '$2,497',
      period: '/month',
      features: [
        'Facebook & Instagram management',
        'Content creation & scheduling',
        'Community management',
        'Influencer partnerships',
        'Social media advertising',
        'Brand voice development',
        'Monthly analytics reports',
        'Engagement growth strategies'
      ],
      popular: false
    }
  ];

  const addOnServices = [
    {
      title: 'Website Development',
      description: 'Professional, mobile-responsive websites designed to convert visitors.',
      price: '$4,997',
      features: [
        'Custom responsive design',
        'Member portal integration',
        'Class scheduling system',
        'Payment processing',
        'SEO optimization',
        '6 months maintenance'
      ]
    },
    {
      title: 'Brand Identity Package',
      description: 'Complete brand makeover including logo, colors, and brand guidelines.',
      price: '$2,497',
      features: [
        'Logo design & variations',
        'Brand color palette',
        'Typography selection',
        'Brand guidelines document',
        'Social media templates',
        'Business card design'
      ]
    },
    {
      title: 'Video Production',
      description: 'Professional video content for marketing campaigns and social media.',
      price: '$1,997',
      features: [
        'Testimonial videos',
        'Facility tour videos',
        'Trainer introduction videos',
        'Social media content',
        'Professional editing',
        'Multiple format delivery'
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-muted/50 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Our <span className="text-gradient">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive marketing solutions designed specifically for gym owners 
              who want to dominate their local market.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-header">
            <h2 className="section-title">Marketing Packages</h2>
            <p className="section-subtitle">
              Choose the package that fits your gym's growth goals
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className={`relative bg-card rounded-3xl p-8 shadow-lg border transition-all duration-300 hover:shadow-xl ${
                  service.popular 
                    ? 'border-primary shadow-primary/20 transform scale-105' 
                    : 'border-border hover:border-primary/50'
                }`}
              >
                {service.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-primary text-white px-6 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">{service.description}</p>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gradient">{service.price}</span>
                    <span className="text-muted-foreground">{service.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link to="/consultation#consultation-form">
                  <Button 
                    variant={service.popular ? "hero" : "outline"} 
                    size="lg" 
                    className="w-full group"
                  >
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-on Services */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-header">
            <h2 className="section-title">Additional Services</h2>
            <p className="section-subtitle">
              Enhance your marketing with these specialized services
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {addOnServices.map((service, index) => (
              <div key={index} className="bg-card rounded-2xl p-8 shadow-md border border-border">
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <div className="mb-6">
                  <span className="text-2xl font-bold text-gradient">{service.price}</span>
                  <span className="text-muted-foreground"> one-time</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-2">
                      <Check className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/consultation#consultation-form">
                  <Button variant="outline" className="w-full">
                    Learn More
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Not Sure Which Package is Right for You?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let's discuss your goals and create a custom solution that fits your budget and objectives.
          </p>
          <Link to="/consultation#consultation-form">
            <Button variant="hero" size="xl">
              Schedule Free Strategy Call
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;