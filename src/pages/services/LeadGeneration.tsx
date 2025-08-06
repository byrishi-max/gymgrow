import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { CheckCircle, Target, Users, TrendingUp, Phone, Mail, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const LeadGeneration = () => {
  const strategies = [
    {
      icon: Target,
      title: 'Free Trial Campaigns',
      description: 'Attract prospects with irresistible free trial offers',
      tactics: ['Landing page optimization', 'Social media promotion', 'Paid advertising', 'Email follow-up']
    },
    {
      icon: Phone,
      title: 'Call Tracking',
      description: 'Monitor and optimize phone lead generation',
      tactics: ['Call recording', 'Lead scoring', 'Response tracking', 'Conversion analysis']
    },
    {
      icon: Mail,
      title: 'Email Marketing',
      description: 'Nurture leads through automated email sequences',
      tactics: ['Drip campaigns', 'Segmentation', 'Personalization', 'A/B testing']
    }
  ];

  const leadSources = [
    'Google Ads campaigns',
    'Facebook & Instagram ads',
    'Local SEO optimization',
    'Content marketing',
    'Referral programs',
    'Free trial offers',
    'Challenge campaigns',
    'Community events'
  ];

  const results = [
    { icon: Users, metric: '500+', label: 'Qualified Leads Monthly' },
    { icon: TrendingUp, metric: '35%', label: 'Lead-to-Member Rate' },
    { icon: Phone, metric: '24hr', label: 'Average Response Time' },
    { icon: Target, metric: '65%', label: 'Cost Reduction' }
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
                <span className="text-primary">Lead Generation</span> for Gyms
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Fill your sales pipeline with qualified prospects ready to join your gym. 
                Our comprehensive lead generation strategies attract, capture, and convert 
                potential members at every stage of their fitness journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="group">
                  <Link to="/consultation">
                    Get Lead Gen Strategy
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/portfolio">View Success Stories</Link>
                </Button>
              </div>
            </div>
            
            <div className="bg-card border rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Lead Generation Results</h3>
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

      {/* Strategies Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Lead Generation Strategies</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Multi-channel approach to capture and convert prospects
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {strategies.map((strategy, index) => (
              <div key={index} className="bg-card border rounded-2xl p-8 hover:shadow-lg transition-all duration-300">
                <strategy.icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">{strategy.title}</h3>
                <p className="text-muted-foreground mb-6">{strategy.description}</p>
                <ul className="space-y-2">
                  {strategy.tactics.map((tactic, tacticIndex) => (
                    <li key={tacticIndex} className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-primary mr-2" />
                      <span className="text-sm">{tactic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Sources Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Multiple Lead Sources</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Diversified lead generation ensures consistent member acquisition
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadSources.map((source, index) => (
              <div key={index} className="flex items-start space-x-3 bg-card border rounded-lg p-6">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <span className="text-lg">{source}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Lead Generation Process</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Systematic approach to identifying, attracting, and converting your ideal gym members. 
                We don't just generate leads - we deliver qualified prospects ready to join.
              </p>
              
              <div className="space-y-6">
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-bold mb-2">Audience Research</h3>
                  <p className="text-muted-foreground">Identify your ideal member demographics and motivations</p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-bold mb-2">Multi-Channel Campaigns</h3>
                  <p className="text-muted-foreground">Deploy coordinated campaigns across multiple platforms</p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-bold mb-2">Lead Nurturing</h3>
                  <p className="text-muted-foreground">Automated follow-up sequences to convert prospects</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Lead Quality Metrics</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Lead Response Rate</span>
                  <span className="font-bold text-primary">85%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Show-up Rate</span>
                  <span className="font-bold text-primary">70%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Conversion Rate</span>
                  <span className="font-bold text-primary">35%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Cost Per Lead</span>
                  <span className="font-bold text-primary">$25</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Magnets Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Irresistible Lead Magnets</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Compelling offers that attract your ideal prospects
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Calendar className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Free Trial Passes</h3>
              <p className="text-muted-foreground">7-day trial memberships</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Fitness Challenges</h3>
              <p className="text-muted-foreground">30-day transformation challenges</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Personal Training</h3>
              <p className="text-muted-foreground">Complimentary training sessions</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Fitness Plans</h3>
              <p className="text-muted-foreground">Custom workout and nutrition guides</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Fill Your Sales Pipeline?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Let's create a lead generation system that delivers qualified prospects consistently.
          </p>
          <Button asChild size="lg" variant="secondary" className="group">
            <Link to="/consultation">
              Get Lead Gen Strategy
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LeadGeneration;