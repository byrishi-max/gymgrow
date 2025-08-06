import React from 'react';
import { Button } from '@/components/ui/button';
import { Star, ArrowRight, Quote, Users, TrendingUp, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

const TestimonialsPreview = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      business: 'FitLife Gym',
      location: 'Austin, TX',
      rating: 5,
      text: 'Powerhouse transformed our online presence. We went from 50 new members per month to over 200!',
      result: '+300% member growth',
      icon: Users
    },
    {
      name: 'Mike Rodriguez',
      business: 'Iron Paradise',
      location: 'Miami, FL',
      rating: 5,
      text: 'Their Google Ads strategy brought us qualified leads that actually convert. Best investment we made.',
      result: '+450% lead quality',
      icon: TrendingUp
    },
    {
      name: 'Emily Chen',
      business: 'Zen Fitness Studio',
      location: 'Seattle, WA',
      rating: 5,
      text: 'The social media campaigns created a community around our brand. Our retention rates have never been higher.',
      result: '+85% retention rate',
      icon: Target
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
            <Quote className="w-4 h-4 mr-2" />
            Client Success
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
            <span className="text-gradient block">WHAT GYM OWNERS</span>
            <span className="text-foreground block">ARE SAYING</span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-body leading-relaxed">
            Real results from real fitness business owners who trust us with their growth
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="glass rounded-3xl p-8 hover:shadow-glow transition-all duration-500 hover:-translate-y-2 border border-border/50">
              <div className="bg-gradient-primary p-4 rounded-2xl w-fit mb-6 shadow-lg">
                <testimonial.icon className="h-8 w-8 text-white" />
              </div>
              
              <div className="flex items-center mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              
              <blockquote className="text-muted-foreground mb-8 italic font-body leading-relaxed text-lg">
                "{testimonial.text}"
              </blockquote>
              
              <div className="border-t border-border/50 pt-6">
                <div className="font-display font-bold text-foreground">{testimonial.name}</div>
                <div className="text-sm text-muted-foreground font-body">{testimonial.business}</div>
                <div className="text-sm text-muted-foreground font-body">{testimonial.location}</div>
                <div className="text-sm font-display font-bold text-gradient mt-3">{testimonial.result}</div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <Link to="/testimonials">
            <Button className="btn-hero text-lg px-10 py-6 group">
              READ MORE SUCCESS STORIES
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsPreview;