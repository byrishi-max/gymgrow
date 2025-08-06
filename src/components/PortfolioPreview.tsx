import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp, Users, DollarSign, Target, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import portfolioImage from '@/assets/portfolio-gym.jpg';

const PortfolioPreview = () => {
  const caseStudies = [
    {
      name: 'Elite Fitness Center',
      location: 'Los Angeles, CA',
      image: portfolioImage,
      challenge: 'Low online visibility and declining memberships',
      solution: 'Complete digital transformation with SEO, PPC, and social media',
      results: [
        { icon: TrendingUp, metric: '400%', label: 'Website Traffic Increase' },
        { icon: Users, metric: '250+', label: 'New Members/Month' },
        { icon: DollarSign, metric: '$85K', label: 'Monthly Revenue Increase' }
      ]
    },
    {
      name: 'CrossFit Thunder',
      location: 'Denver, CO',
      image: portfolioImage,
      challenge: 'High competition and low lead quality',
      solution: 'Targeted local SEO and Facebook advertising campaigns',
      results: [
        { icon: TrendingUp, metric: '320%', label: 'Local Search Rankings' },
        { icon: Users, metric: '180+', label: 'Quality Leads/Month' },
        { icon: DollarSign, metric: '$65K', label: 'Revenue Growth' }
      ]
    }
  ];

  return (
    <section className="py-32 bg-gradient-dark relative overflow-hidden">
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
            Case Studies
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
            <span className="text-gradient block">SUCCESS STORIES</span>
            <span className="text-foreground block">FROM REAL CLIENTS</span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-body leading-relaxed">
            See how we've helped fitness businesses achieve dramatic growth through strategic marketing
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {caseStudies.map((study, index) => (
            <div key={index} className="glass rounded-3xl overflow-hidden hover:shadow-glow transition-all duration-500 hover:-translate-y-2 border border-border/50">
              <div className="aspect-video overflow-hidden">
                <img 
                  src={study.image} 
                  alt={study.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              <div className="p-10">
                <div className="mb-6">
                  <h3 className="text-3xl font-display font-bold text-gradient mb-2">{study.name}</h3>
                  <p className="text-muted-foreground font-body">{study.location}</p>
                </div>
                
                <div className="mb-8">
                  <div className="mb-4">
                    <span className="font-display font-bold text-destructive">Challenge: </span>
                    <span className="text-muted-foreground font-body">{study.challenge}</span>
                  </div>
                  <div>
                    <span className="font-display font-bold text-primary">Solution: </span>
                    <span className="text-muted-foreground font-body">{study.solution}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {study.results.map((result, resultIndex) => (
                    <div key={resultIndex} className="text-center p-4 glass rounded-2xl border border-border/50">
                      <result.icon className="h-6 w-6 text-primary mx-auto mb-3" />
                      <div className="font-display font-bold text-2xl text-gradient">{result.metric}</div>
                      <div className="text-sm text-muted-foreground font-body">{result.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <Link to="/portfolio">
            <Button className="btn-hero text-lg px-10 py-6 group">
              VIEW FULL PORTFOLIO
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PortfolioPreview;