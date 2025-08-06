import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Star, Play, Quote, TrendingUp, Users, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

const Testimonials = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Reviews' },
    { id: 'seo', label: 'Local SEO' },
    { id: 'ads', label: 'Paid Advertising' },
    { id: 'social', label: 'Social Media' },
    { id: 'growth', label: 'Overall Growth' }
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      position: 'Owner',
      business: 'FitZone Gym',
      location: 'Austin, TX',
      category: 'growth',
      rating: 5,
      text: "GymGrow completely transformed our business. In just 6 months, we went from 150 members to over 400. Their local SEO strategy got us ranking #1 for 'gym near me' and their ad campaigns bring in 20+ qualified leads every week. Best investment we've ever made!",
      results: {
        members: '+267%',
        revenue: '+420%',
        leads: '+180%'
      },
      featured: true,
      videoThumbnail: true
    },
    {
      id: 2,
      name: 'Mike Rodriguez',
      position: 'Owner',
      business: 'Iron Paradise',
      location: 'Miami, FL',
      category: 'ads',
      rating: 5,
      text: "Their Google Ads campaigns are incredible. We're getting a 4:1 return on ad spend consistently. The team really understands the fitness industry and knows how to target the right people. Our membership sales have never been stronger.",
      results: {
        roas: '4:1',
        revenue: '+350%',
        cpl: '-65%'
      },
      featured: false
    },
    {
      id: 3,
      name: 'Jessica Chen',
      position: 'Owner',
      business: 'Elite Fitness Studio',
      location: 'Denver, CO',
      category: 'social',
      rating: 5,
      text: "The social media marketing has been game-changing. Our Instagram went from 500 followers to 25,000 in 8 months. But more importantly, we're converting social followers into paying members. The content they create showcases our community perfectly.",
      results: {
        followers: '+4900%',
        engagement: '+340%',
        conversions: '+280%'
      },
      featured: true
    },
    {
      id: 4,
      name: 'David Thompson',
      position: 'Owner',
      business: 'CrossFit Central',
      location: 'Portland, OR',
      category: 'seo',
      rating: 5,
      text: "We were invisible online before working with GymGrow. Now we rank #1 for every local fitness keyword that matters. Our organic traffic increased by 500% and we get 15-20 calls per week from people finding us on Google.",
      results: {
        traffic: '+500%',
        calls: '+800%',
        rankings: '#1'
      },
      featured: false
    },
    {
      id: 5,
      name: 'Amanda Foster',
      position: 'Owner',
      business: 'Yoga Wellness Center',
      location: 'San Diego, CA',
      category: 'growth',
      rating: 5,
      text: "Working with GymGrow has been the best decision for our studio. They helped us pivot during COVID with virtual classes and now we're stronger than ever. Their comprehensive approach covers everything from SEO to social media to email marketing.",
      results: {
        members: '+185%',
        revenue: '+240%',
        retention: '+45%'
      },
      featured: false
    },
    {
      id: 6,
      name: 'Ryan Mitchell',
      position: 'Owner',
      business: 'Strength Academy',
      location: 'Chicago, IL',
      category: 'ads',
      rating: 5,
      text: "The lead generation system they built for us is incredible. We went from struggling to find new members to having a waiting list. Their Facebook and Google ads bring in high-quality leads that actually convert to memberships.",
      results: {
        leads: '+450%',
        conversion: '+120%',
        waitlist: '50+'
      },
      featured: false
    }
  ];

  const filteredTestimonials = selectedCategory === 'all' 
    ? testimonials 
    : testimonials.filter(t => t.category === selectedCategory);

  const featuredTestimonials = testimonials.filter(t => t.featured);

  const overallStats = [
    { label: 'Average Revenue Increase', value: '340%', icon: TrendingUp },
    { label: 'Total Clients Served', value: '500+', icon: Users },
    { label: 'Combined Revenue Generated', value: '$50M+', icon: DollarSign }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-muted/50 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Client <span className="text-gradient">Success Stories</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Don't just take our word for it. See what real gym owners are saying about 
              their transformation with GymGrow Marketing Agency.
            </p>
          </div>

          {/* Overall Stats */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {overallStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-primary p-4 rounded-2xl w-fit mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="stat-number">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Video Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-header">
            <h2 className="section-title">Featured Success Stories</h2>
            <p className="section-subtitle">
              Watch our clients share their transformation stories
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {featuredTestimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-card rounded-3xl p-8 shadow-lg border border-border">
                {/* Success Image */}
                {testimonial.videoThumbnail && (
                  <div className="relative mb-6 rounded-2xl overflow-hidden aspect-video">
                    <img 
                      src="/src/assets/hero-gym.jpg" 
                      alt="Gym transformation success story" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <div className="text-sm font-semibold">Success Story</div>
                      <div className="text-xs opacity-90">Real Results</div>
                    </div>
                  </div>
                )}

                {/* Quote */}
                <div className="relative mb-6">
                  <Quote className="h-8 w-8 text-primary/30 absolute -top-2 -left-2" />
                  <p className="text-lg italic pl-6">{testimonial.text}</p>
                </div>

                {/* Results */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {Object.entries(testimonial.results).map(([key, value]) => (
                    <div key={key} className="text-center p-3 bg-muted/50 rounded-xl">
                      <div className="text-xl font-bold text-gradient">{value}</div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wide">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Author */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.position}, {testimonial.business}
                    </div>
                    <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                  </div>
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-warning fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className="rounded-full"
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* All Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTestimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card">
                {/* Quote */}
                <div className="relative mb-6">
                  <Quote className="h-6 w-6 text-primary/30 absolute -top-1 -left-1" />
                  <p className="pl-4 italic">{testimonial.text}</p>
                </div>

                {/* Rating */}
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-warning fill-current" />
                  ))}
                </div>

                {/* Results */}
                <div className="grid grid-cols-3 gap-2 mb-6">
                  {Object.entries(testimonial.results).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-sm font-bold text-gradient">{value}</div>
                      <div className="text-xs text-muted-foreground">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Author */}
                <div className="border-t border-border pt-4">
                  <div className="font-semibold text-sm">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {testimonial.position}, {testimonial.business}
                  </div>
                  <div className="text-xs text-muted-foreground">{testimonial.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Join These Success Stories?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let's discuss how we can help your gym achieve similar extraordinary results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/consultation">
              <Button variant="hero" size="xl">
                Get Your Free Strategy Call
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button variant="outline" size="xl">
                View Detailed Case Studies
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Testimonials;
