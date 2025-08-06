import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { CheckCircle, MapPin, Star, TrendingUp, Users, ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const LocalSEO = () => {
  const benefits = [
    'Show up first when people search "gym near me"',
    'Get more walk-ins from Google Maps',
    'Outrank competitors in your area',
    'Build trust with 5-star Google reviews',
    'Attract local members who actually visit',
    'Dominate voice search results'
  ];

  const whyChooseUs = [
    {
      title: 'Gym-Specific Expertise',
      description: 'We only work with fitness businesses. We know what works.'
    },
    {
      title: 'Proven Track Record',
      description: '300+ gyms ranked #1 in their local area using our strategies.'
    },
    {
      title: 'Fast Results',
      description: 'Most clients see improved rankings within 30-60 days.'
    },
    {
      title: 'Complete Management',
      description: 'We handle everything - you focus on training members.'
    }
  ];

  const results = [
    { icon: Search, metric: '285%', label: 'More Local Searches' },
    { icon: MapPin, metric: '#1', label: 'Google Maps Ranking' },
    { icon: Users, metric: '340%', label: 'Increase in Walk-ins' },
    { icon: Star, metric: '4.8★', label: 'Average Review Rating' }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">
                <span className="text-primary">Local SEO</span> for Gyms
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Get your gym found first when people search for fitness in your area. Our Local SEO 
                strategies dominate Google Maps and local search results to drive qualified members 
                through your doors.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="group">
                  <Link to="/consultation">
                    Get Free SEO Audit
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/portfolio">View Success Stories</Link>
                </Button>
              </div>
            </div>
            
            <div className="bg-card border rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Local SEO Performance</h3>
              <div className="grid grid-cols-2 gap-6">
                {results.map((result, index) => (
                  <div key={index} className="text-center">
                    <result.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold text-primary">{result.metric}</div>
                    <div className="text-sm text-muted-foreground">{result.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What Is Local SEO?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Local SEO makes your gym appear at the top of Google when people in your area search for fitness. 
              More visibility = more members walking through your door.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card border rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Rank Higher</h3>
              <p className="text-muted-foreground">Show up first for "gym near me" searches</p>
            </div>
            <div className="bg-card border rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Dominate Maps</h3>
              <p className="text-muted-foreground">Own the Google Maps results in your area</p>
            </div>
            <div className="bg-card border rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">Build Trust</h3>
              <p className="text-muted-foreground">Get more 5-star reviews and testimonials</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Your Gym Needs Local SEO</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              78% of people search for gyms online before joining. Make sure they find YOU first.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-3 bg-card border rounded-lg p-6">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <span className="text-lg font-medium">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Example Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 md:p-12 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">Real Success Story</h2>
                <p className="text-xl mb-6 text-white/90">
                  "FitZone Gym was invisible online. After 3 months with this team, 
                  we're #1 for 'gym near me' and getting 40+ new members monthly from Google searches alone."
                </p>
                <div className="flex items-center gap-4">
                  <div className="text-2xl font-bold">40+</div>
                  <div className="text-white/80">New Members/Month</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-4">Before vs After</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-2xl font-bold text-red-300">Page 3</div>
                      <div className="text-sm text-white/80">Google Ranking</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-300">#1</div>
                      <div className="text-sm text-white/80">Google Ranking</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose Us for Local SEO?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We're not just another marketing agency. We specialize in gyms and fitness businesses.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="bg-card border rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-muted-foreground text-lg">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Dominate Local Search?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Get a free local SEO audit and see exactly how we'll get your gym ranked #1 in your area.
          </p>
          <Button asChild size="lg" variant="secondary" className="group">
            <Link to="/consultation">
              Get My Free SEO Audit Now
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LocalSEO;