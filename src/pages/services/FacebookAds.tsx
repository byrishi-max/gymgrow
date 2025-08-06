import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { CheckCircle, Facebook, Instagram, Target, Users, TrendingUp, Video, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FacebookAds = () => {
  const adFormats = [
    {
      icon: Video,
      title: 'Video Ads',
      description: 'Showcase gym facilities and member transformations with engaging video content',
      features: ['Workout demonstrations', 'Member testimonials', 'Facility tours', 'Before/after stories']
    },
    {
      icon: Instagram,
      title: 'Instagram Ads',
      description: 'Visual storytelling that resonates with fitness enthusiasts on Instagram',
      features: ['Story ads', 'Reels promotion', 'Photo carousels', 'Influencer content']
    },
    {
      icon: Target,
      title: 'Targeted Campaigns',
      description: 'Precision targeting based on demographics, interests, and behaviors',
      features: ['Interest targeting', 'Lookalike audiences', 'Custom audiences', 'Retargeting']
    }
  ];

  const targetingOptions = [
    'Demographics (age, gender, location)',
    'Interests (fitness, health, specific sports)',
    'Behaviors (gym-goers, health conscious)',
    'Custom audiences (website visitors, email lists)',
    'Lookalike audiences (similar to best customers)',
    'Life events (New Year, moving to area)'
  ];

  const results = [
    { icon: Users, metric: '300%', label: 'Increase in Leads' },
    { icon: TrendingUp, metric: '45%', label: 'Lower Cost Per Lead' },
    { icon: Target, metric: '18%', label: 'Conversion Rate' },
    { icon: Video, metric: '2.5M', label: 'Video Views Monthly' }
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
                <span className="text-primary">Facebook & Instagram Ads</span> for Gyms
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Reach and convert your ideal gym members through highly targeted Facebook and Instagram advertising. 
                Our visual campaigns showcase your gym's unique culture and drive qualified leads at scale.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="group">
                  <Link to="/consultation">
                    Get Social Ads Strategy
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/portfolio">View Ad Examples</Link>
                </Button>
              </div>
            </div>
            
            <div className="bg-card border rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Facebook Ads Results</h3>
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

      {/* Ad Formats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Facebook & Instagram Ad Formats</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Engaging ad formats designed to capture attention and drive action
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {adFormats.map((format, index) => (
              <div key={index} className="bg-card border rounded-2xl p-8 hover:shadow-lg transition-all duration-300">
                <format.icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">{format.title}</h3>
                <p className="text-muted-foreground mb-6">{format.description}</p>
                <ul className="space-y-2">
                  {format.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-primary mr-2" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Targeting Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Precision Targeting</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Reach the right people with Facebook's powerful targeting capabilities
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {targetingOptions.map((option, index) => (
              <div key={index} className="flex items-start space-x-3 bg-card border rounded-lg p-6">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <span className="text-lg">{option}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campaign Strategy Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Facebook Ads Approach</h2>
              <p className="text-xl text-muted-foreground mb-8">
                We create compelling visual campaigns that tell your gym's story and convert browsers into members. 
                Our approach combines creative excellence with data-driven optimization for maximum ROI.
              </p>
              
              <div className="space-y-6">
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-bold mb-2">Audience Research</h3>
                  <p className="text-muted-foreground">Deep dive into your ideal member demographics and psychographics</p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-bold mb-2">Creative Development</h3>
                  <p className="text-muted-foreground">Eye-catching visuals and compelling copy that stops the scroll</p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-bold mb-2">Performance Optimization</h3>
                  <p className="text-muted-foreground">Continuous testing and optimization for improved results</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Campaign Types We Run</h3>
              <div className="space-y-4">
                <div className="bg-card border rounded-lg p-4">
                  <div className="font-semibold">Lead Generation</div>
                  <div className="text-sm text-muted-foreground">Free trial offers and membership inquiries</div>
                </div>
                <div className="bg-card border rounded-lg p-4">
                  <div className="font-semibold">Brand Awareness</div>
                  <div className="text-sm text-muted-foreground">Showcase facility and build community</div>
                </div>
                <div className="bg-card border rounded-lg p-4">
                  <div className="font-semibold">Retargeting</div>
                  <div className="text-sm text-muted-foreground">Re-engage website visitors and warm leads</div>
                </div>
                <div className="bg-card border rounded-lg p-4">
                  <div className="font-semibold">Event Promotion</div>
                  <div className="text-sm text-muted-foreground">Classes, challenges, and special events</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Content Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Content That Converts</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Visual storytelling that showcases your gym's unique value and motivates action
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Video className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Transformation Videos</h3>
              <p className="text-muted-foreground">Before/after member journeys</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Community Photos</h3>
              <p className="text-muted-foreground">Group classes and events</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Facility Tours</h3>
              <p className="text-muted-foreground">Equipment and amenities</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Success Stories</h3>
              <p className="text-muted-foreground">Member testimonials</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Dominate Social Media Advertising?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Let's create Facebook and Instagram campaigns that turn your ideal prospects into loyal members.
          </p>
          <Button asChild size="lg" variant="secondary" className="group">
            <Link to="/consultation">
              Get Social Ads Strategy
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FacebookAds;