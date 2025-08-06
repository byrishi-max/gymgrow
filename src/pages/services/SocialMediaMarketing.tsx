import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { CheckCircle, Instagram, Facebook, Video, Users, TrendingUp, MessageCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SocialMediaMarketing = () => {
  const platforms = [
    {
      icon: Instagram,
      name: 'Instagram',
      description: 'Visual content showcasing workouts, transformations, and gym culture',
      features: ['Stories & Reels', 'Hashtag Strategy', 'Influencer Partnerships', 'User-Generated Content']
    },
    {
      icon: Facebook,
      name: 'Facebook',
      description: 'Community building and targeted advertising for member acquisition',
      features: ['Facebook Groups', 'Event Promotion', 'Targeted Ads', 'Live Streaming']
    },
    {
      icon: Video,
      name: 'TikTok',
      description: 'Viral fitness content and reaching younger demographics',
      features: ['Trending Challenges', 'Quick Workouts', 'Behind-the-Scenes', 'Trainer Spotlights']
    }
  ];

  const services = [
    'Content creation and curation',
    'Social media strategy development',
    'Community management',
    'Paid social advertising',
    'Influencer partnerships',
    'User-generated content campaigns',
    'Social media analytics',
    'Brand reputation management'
  ];

  const results = [
    { icon: Users, metric: '500%', label: 'Follower Growth' },
    { icon: TrendingUp, metric: '350%', label: 'Engagement Rate Increase' },
    { icon: MessageCircle, metric: '200+', label: 'Leads per Month' },
    { icon: Video, metric: '2M+', label: 'Video Views Monthly' }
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
                <span className="text-primary">Social Media Marketing</span> for Gyms
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Build a thriving online community and attract new members through engaging social media content. 
                Our strategies turn followers into loyal gym members who can't stop talking about your brand.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="group">
                  <Link to="/consultation">
                    Get Social Strategy
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/portfolio">View Success Stories</Link>
                </Button>
              </div>
            </div>
            
            <div className="bg-card border rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Social Media Results</h3>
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

      {/* Platforms Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Platforms We Dominate</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Strategic presence across all major social platforms where your potential members spend their time
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {platforms.map((platform, index) => (
              <div key={index} className="bg-card border rounded-2xl p-8 hover:shadow-lg transition-all duration-300">
                <platform.icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">{platform.name}</h3>
                <p className="text-muted-foreground mb-6">{platform.description}</p>
                <ul className="space-y-2">
                  {platform.features.map((feature, featureIndex) => (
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

      {/* Services Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Social Media Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive social media management that drives real business results
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div key={index} className="flex items-start space-x-3 bg-card border rounded-lg p-6">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <span className="text-lg">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content Strategy Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Content That Converts</h2>
              <p className="text-xl text-muted-foreground mb-8">
                We create compelling content that showcases your gym's unique personality and attracts your ideal members. 
                From workout videos to transformation stories, every post is designed to drive engagement and membership sales.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-primary" />
                  <span className="text-lg">Professional photography & videography</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-primary" />
                  <span className="text-lg">Member transformation stories</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-primary" />
                  <span className="text-lg">Behind-the-scenes content</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-primary" />
                  <span className="text-lg">Educational fitness tips</span>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Content Calendar Includes:</h3>
              <div className="space-y-4">
                <div className="bg-card border rounded-lg p-4">
                  <div className="font-semibold">Monday - Motivation</div>
                  <div className="text-sm text-muted-foreground">Inspirational quotes and member spotlights</div>
                </div>
                <div className="bg-card border rounded-lg p-4">
                  <div className="font-semibold">Wednesday - Workout</div>
                  <div className="text-sm text-muted-foreground">Exercise tutorials and fitness tips</div>
                </div>
                <div className="bg-card border rounded-lg p-4">
                  <div className="font-semibold">Friday - Fun</div>
                  <div className="text-sm text-muted-foreground">Behind-the-scenes and community events</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Build Your Fitness Community?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Let's create a social media presence that turns followers into members and members into advocates.
          </p>
          <Button asChild size="lg" variant="secondary" className="group">
            <Link to="/consultation">
              Get Social Media Strategy
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SocialMediaMarketing;