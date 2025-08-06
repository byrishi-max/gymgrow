import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar, Phone, Zap, Target, Shield, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const CallToActionSection = () => {
  const benefits = [
    { icon: Zap, text: 'Free Strategy Session' },
    { icon: Shield, text: 'No Long-term Contracts' },
    { icon: Star, text: 'Proven Results Guaranteed' },
  ];

  return (
    <section className="py-32 bg-gradient-hero relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-white/5 rounded-full animate-float" />
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-white/5 rounded-full animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/5 rounded-full animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white font-body font-semibold text-sm mb-8">
          <Target className="w-4 h-4 mr-2" />
          Limited Time Offer
        </div>

        <h2 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-8 leading-none">
          READY TO TRANSFORM
          <span className="block text-gradient-metal">YOUR GYM'S GROWTH?</span>
        </h2>
        
        <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto font-body leading-relaxed">
          Join hundreds of successful gym owners who've scaled their businesses with our proven marketing strategies. 
          Get started with a free consultation today.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
          <Link to="/consultation">
            <Button className="btn-metal text-lg px-12 py-6 group">
              <Calendar className="mr-3 h-6 w-6" />
              GET FREE CONSULTATION
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
            </Button>
          </Link>
          
          <Link to="/contact">
            <Button className="btn-outline-hero text-lg px-12 py-6 border-white text-white hover:bg-white hover:text-primary">
              <Phone className="mr-3 h-6 w-6" />
              CALL (555) 123-4567
            </Button>
          </Link>
        </div>
        
        <div className="flex flex-wrap justify-center gap-8 text-white/90 text-sm font-body">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center px-4 py-2 rounded-full bg-white/10 border border-white/20">
              <benefit.icon className="w-4 h-4 mr-2" />
              {benefit.text}
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <p className="text-white/70 text-sm font-body mb-4">
            Trusted by 500+ gym owners nationwide
          </p>
          <div className="flex justify-center items-center space-x-4">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full bg-gradient-metal border-2 border-white flex items-center justify-center text-primary text-sm font-display font-bold shadow-lg"
                >
                  {i}
                </div>
              ))}
            </div>
            <div className="text-white/70 text-sm font-body">
              Average 4.9/5 rating
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;