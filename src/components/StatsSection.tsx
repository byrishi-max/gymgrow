import React from 'react';
import { TrendingUp, Users, Target, Shield, Zap } from 'lucide-react';

const StatsSection = () => {
  const stats = [
    { 
      number: '500+', 
      label: 'GYMS HELPED', 
      description: 'Fitness businesses transformed',
      icon: Users,
      color: 'primary'
    },
    { 
      number: '300%', 
      label: 'AVG REVENUE GROWTH', 
      description: 'Increase in first year',
      icon: TrendingUp,
      color: 'secondary'
    },
    { 
      number: '15M+', 
      label: 'LEADS GENERATED', 
      description: 'Quality prospects delivered',
      icon: Target,
      color: 'success'
    },
    { 
      number: '98%', 
      label: 'CLIENT RETENTION', 
      description: 'Long-term partnerships',
      icon: Shield,
      color: 'accent'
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
            <Zap className="w-4 h-4 mr-2" />
            Our Results
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
            <span className="text-gradient block">PROVEN RESULTS</span>
            <span className="text-foreground block">FOR FITNESS BUSINESSES</span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-body leading-relaxed">
            Our data-driven approach delivers measurable growth for gym owners across the country
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="glass rounded-3xl p-8 h-full hover:shadow-glow transition-all duration-500 hover:-translate-y-2 border border-border/50">
                <div className="bg-gradient-primary p-4 rounded-2xl w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-4xl lg:text-5xl font-display font-bold text-gradient mb-4 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-xl font-display font-bold mb-3 text-foreground">{stat.label}</div>
                <div className="text-muted-foreground text-sm font-body">{stat.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;