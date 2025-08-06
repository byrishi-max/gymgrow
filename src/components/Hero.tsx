import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp, Users, Award, Dumbbell, Zap, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/hero-gym.jpg';

const Hero = () => {
  const stats = [
    { icon: TrendingUp, value: '300%', label: 'Avg Revenue Increase' },
    { icon: Users, value: '500+', label: 'Gyms Transformed' },
    { icon: Award, value: '95%', label: 'Client Retention Rate' },
  ];

  const features = [
    { icon: Dumbbell, text: 'Proven Strategies' },
    { icon: Zap, text: 'Fast Results' },
    { icon: Target, text: 'Data-Driven' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-dark">
      {/* Background Video/Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/80 to-primary/20" />
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-10 animate-fade-in-up">
            <div className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-body font-semibold text-sm">
                <Zap className="w-4 h-4 mr-2" />
                #1 Gym Marketing Agency
              </div>

              <h1 className="text-6xl md:text-7xl lg:text-8xl font-display font-bold leading-none">
                <span className="text-gradient block">TRANSFORM</span>
                <span className="text-foreground block">YOUR GYM</span>
                <span className="text-gradient block">TODAY</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-body leading-relaxed">
                We help gym owners dominate their local market with proven digital 
                marketing strategies that drive real results and explosive growth.
              </p>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm border border-border/50">
                  <feature.icon className="w-4 h-4 text-primary" />
                  <span className="text-sm font-body font-medium text-foreground">{feature.text}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6">
              <Link to="/consultation">
                <Button className="btn-hero group text-lg px-10 py-6">
                  JOIN NOW
                  <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button className="btn-outline-hero text-lg px-10 py-6">
                  TRAIN WITH US
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="pt-8">
              <p className="text-sm text-muted-foreground mb-6 font-body">
                Trusted by 500+ gym owners nationwide
              </p>
              <div className="flex items-center space-x-8">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-12 h-12 rounded-full bg-gradient-primary border-3 border-background flex items-center justify-center text-white text-sm font-display font-bold shadow-lg"
                    >
                      {i}
                    </div>
                  ))}
                  <div className="w-12 h-12 rounded-full bg-muted border-3 border-background flex items-center justify-center text-xs font-display font-bold">
                    +495
                  </div>
                </div>
                <div className="text-sm text-muted-foreground font-body">
                  Average 4.9/5 rating
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Stats Card */}
          <div className="space-y-8 animate-slide-in-right">
            <div className="glass rounded-3xl p-10 shadow-2xl border border-border/50">
              <h3 className="text-3xl font-display font-bold mb-8 text-center text-gradient">
                OUR RESULTS SPEAK
              </h3>
              <div className="space-y-8">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-6 p-6 rounded-2xl bg-background/30 hover:bg-background/50 transition-all duration-300 hover:scale-105"
                  >
                    <div className="bg-gradient-primary p-4 rounded-2xl shadow-lg">
                      <stat.icon className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <div className="stat-number">{stat.value}</div>
                      <div className="stat-label">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-10 pt-8 border-t border-border/50">
                <p className="text-center text-muted-foreground text-sm font-body">
                  Results from the last 12 months
                </p>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="hidden lg:block">
              <div className="absolute top-20 right-20 w-24 h-24 bg-primary/20 rounded-full animate-float shadow-glow" />
              <div className="absolute bottom-20 right-40 w-20 h-20 bg-secondary/20 rounded-full animate-float shadow-glow" style={{ animationDelay: '1s' }} />
              <div className="absolute top-40 right-60 w-16 h-16 bg-accent/20 rounded-full animate-float shadow-glow" style={{ animationDelay: '2s' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-8 h-14 border-3 border-primary rounded-full flex justify-center">
          <div className="w-2 h-4 bg-primary rounded-full mt-3 animate-pulse" />
        </div>
      </div>

      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>
    </section>
  );
};

export default Hero;