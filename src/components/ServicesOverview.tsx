import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  Search, 
  Users, 
  MessageSquare, 
  BarChart3, 
  Megaphone, 
  Smartphone,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ServicesOverview = () => {
  const services = [
    {
      icon: Search,
      title: 'Local SEO Domination',
      description: 'Get your gym found first when people search for fitness centers in your area.',
      features: ['Google My Business optimization', 'Local keyword ranking', 'Review management'],
      price: 'From $1,997/mo'
    },
    {
      icon: MessageSquare,
      title: 'Social Media Marketing',
      description: 'Build a strong social presence that converts followers into members.',
      features: ['Instagram & Facebook ads', 'Content creation', 'Community management'],
      price: 'From $2,497/mo'
    },
    {
      icon: Megaphone,
      title: 'Paid Advertising',
      description: 'Drive immediate results with targeted Google and Facebook ad campaigns.',
      features: ['Google Ads management', 'Facebook & Instagram ads', 'Landing page optimization'],
      price: 'From $1,497/mo'
    },
    {
      icon: Users,
      title: 'Lead Generation',
      description: 'Convert website visitors into gym members with proven funnels.',
      features: ['Lead magnets', 'Email sequences', 'Conversion optimization'],
      price: 'From $997/mo'
    },
    {
      icon: Smartphone,
      title: 'Website Development',
      description: 'Professional websites designed to convert visitors into members.',
      features: ['Mobile-responsive design', 'Member portal integration', 'Performance optimization'],
      price: 'From $4,997'
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reporting',
      description: 'Track your ROI with detailed reporting and performance insights.',
      features: ['Monthly reports', 'ROI tracking', 'Performance optimization'],
      price: 'Included'
    }
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">
            Complete Marketing Solutions
          </h2>
          <p className="section-subtitle">
            Everything your gym needs to dominate the local market and 
            attract a steady stream of new members
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card group hover:border-primary/50"
            >
              {/* Icon */}
              <div className="bg-gradient-primary p-4 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="h-8 w-8 text-white" />
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
                
                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Price */}
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-gradient">
                      {service.price}
                    </span>
                    <Button variant="ghost" size="sm" className="group">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-hero rounded-3xl p-12 text-white">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your Gym?
            </h3>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Let's create a custom marketing strategy that will double your membership 
              within the next 90 days.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/consultation#consultation-form">
                <Button variant="outline-hero" size="xl" className="bg-white text-primary hover:bg-white/90">
                  Get Free Strategy Session
                </Button>
              </Link>
              <Link to="/services">
                <Button variant="ghost" size="xl" className="text-white border-white hover:bg-white/10">
                  View All Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;