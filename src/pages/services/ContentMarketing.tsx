import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { CheckCircle, PenTool, Video, Camera, Users, TrendingUp, BookOpen, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ContentMarketing = () => {
  const contentTypes = [
    {
      icon: Video,
      title: 'Video Content',
      description: 'Engaging workout videos, member stories, and educational content',
      examples: ['Workout tutorials', 'Member transformations', 'Behind-the-scenes', 'Live classes']
    },
    {
      icon: PenTool,
      title: 'Blog Articles',
      description: 'SEO-optimized articles that educate and attract potential members',
      examples: ['Fitness tips', 'Nutrition guides', 'Industry insights', 'Success stories']
    },
    {
      icon: Camera,
      title: 'Visual Content',
      description: 'Professional photography and graphics for social media',
      examples: ['Facility photos', 'Exercise demonstrations', 'Motivational quotes', 'Infographics']
    }
  ];

  const benefits = [
    'Establish authority in fitness industry',
    'Improve search engine rankings',
    'Build trust with potential members',
    'Increase social media engagement',
    'Generate qualified leads organically',
    'Create shareable content for members'
  ];

  const results = [
    { icon: TrendingUp, metric: '400%', label: 'Increase in Organic Traffic' },
    { icon: Users, metric: '250%', label: 'Social Media Engagement' },
    { icon: BookOpen, metric: '50+', label: 'Articles Published Monthly' },
    { icon: Video, metric: '1M+', label: 'Video Views Generated' }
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
                <span className="text-primary">Content Marketing</span> for Gyms
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Build your gym's authority and attract members through valuable, engaging content. 
                Our content marketing strategies position your gym as the go-to fitness destination 
                while driving organic growth and member engagement.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="group">
                  <Link to="/consultation">
                    Get Content Strategy
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/portfolio">View Content Examples</Link>
                </Button>
              </div>
            </div>
            
            <div className="bg-card border rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Content Performance</h3>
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

      {/* Content Types Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Content That Converts</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Strategic content creation across multiple formats to engage your audience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contentTypes.map((type, index) => (
              <div key={index} className="bg-card border rounded-2xl p-8 hover:shadow-lg transition-all duration-300">
                <type.icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">{type.title}</h3>
                <p className="text-muted-foreground mb-6">{type.description}</p>
                <ul className="space-y-2">
                  {type.examples.map((example, exampleIndex) => (
                    <li key={exampleIndex} className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-primary mr-2" />
                      <span className="text-sm">{example}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Content Marketing Works</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Build long-term relationships and establish your gym as a trusted fitness authority
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-3 bg-card border rounded-lg p-6">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <span className="text-lg">{benefit}</span>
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
              <h2 className="text-4xl font-bold mb-6">Our Content Strategy</h2>
              <p className="text-xl text-muted-foreground mb-8">
                We create content that not only engages but also converts. Every piece is strategically 
                designed to guide prospects through their fitness journey while positioning your gym 
                as the obvious choice.
              </p>
              
              <div className="space-y-6">
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-bold mb-2">Content Planning</h3>
                  <p className="text-muted-foreground">Strategic content calendar aligned with business goals</p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-bold mb-2">SEO Optimization</h3>
                  <p className="text-muted-foreground">Content optimized for search engines and user intent</p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-bold mb-2">Performance Tracking</h3>
                  <p className="text-muted-foreground">Measure engagement, traffic, and conversion impact</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Content Calendar Topics</h3>
              <div className="space-y-4">
                <div className="bg-card border rounded-lg p-4">
                  <div className="font-semibold">Monday - Motivation</div>
                  <div className="text-sm text-muted-foreground">Success stories and inspirational content</div>
                </div>
                <div className="bg-card border rounded-lg p-4">
                  <div className="font-semibold">Wednesday - Workouts</div>
                  <div className="text-sm text-muted-foreground">Exercise tutorials and fitness tips</div>
                </div>
                <div className="bg-card border rounded-lg p-4">
                  <div className="font-semibold">Friday - Features</div>
                  <div className="text-sm text-muted-foreground">Gym amenities and member spotlights</div>
                </div>
                <div className="bg-card border rounded-lg p-4">
                  <div className="font-semibold">Sunday - Nutrition</div>
                  <div className="text-sm text-muted-foreground">Healthy recipes and nutrition advice</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Distribution Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Multi-Channel Distribution</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Maximize reach by distributing content across all relevant platforms
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Blog</h3>
              <p className="text-muted-foreground">SEO-optimized articles on your website</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Camera className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Social Media</h3>
              <p className="text-muted-foreground">Instagram, Facebook, and TikTok content</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Video className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">YouTube</h3>
              <p className="text-muted-foreground">Workout videos and gym tours</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <p className="text-muted-foreground">Newsletter and nurture sequences</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Build Content That Converts?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Let's create a content marketing strategy that establishes your gym as the fitness authority.
          </p>
          <Button asChild size="lg" variant="secondary" className="group">
            <Link to="/consultation">
              Get Content Strategy
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContentMarketing;