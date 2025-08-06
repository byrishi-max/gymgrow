import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { CheckCircle, Target, DollarSign, TrendingUp, Users, ArrowRight, Search, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const GoogleAds = () => {
  const adTypes = [
    {
      icon: Search,
      title: 'Search Ads',
      description: 'Capture high-intent prospects actively searching for gym memberships',
      features: ['Keyword targeting', 'Ad extensions', 'Location targeting', 'Bid optimization']
    },
    {
      icon: MapPin,
      title: 'Local Ads',
      description: 'Target users in your immediate area with location-based campaigns',
      features: ['Radius targeting', 'Local extensions', 'Store visits tracking', 'Call tracking']
    },
    {
      icon: Target,
      title: 'Display Ads',
      description: 'Build brand awareness with visual ads across Google\'s network',
      features: ['Remarketing', 'Interest targeting', 'Visual creatives', 'Placement targeting']
    }
  ];

  const benefits = [
    'Immediate visibility in search results',
    'Pay only for qualified clicks',
    'Precise audience targeting',
    'Real-time performance tracking',
    'Budget control and optimization',
    'Higher conversion rates than organic search'
  ];

  const results = [
    { icon: TrendingUp, metric: '400%', label: 'Increase in Quality Leads' },
    { icon: DollarSign, metric: '5:1', label: 'Average ROAS' },
    { icon: Users, metric: '85%', label: 'Lead-to-Member Rate' },
    { icon: Target, metric: '2.3%', label: 'Average CTR' }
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
                <span className="text-primary">Google Ads</span> for Gyms
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Drive immediate results with targeted Google Ads campaigns that reach potential members exactly 
                when they're searching for fitness solutions. Our certified Google Ads experts maximize your ROI 
                while minimizing wasted ad spend.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="group">
                  <Link to="/consultation">
                    Get Free Ads Audit
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/portfolio">View Campaign Results</Link>
                </Button>
              </div>
            </div>
            
            <div className="bg-card border rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Google Ads Performance</h3>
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

      {/* Ad Types Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Google Ads Campaign Types</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Strategic campaigns designed to capture prospects at every stage of their fitness journey
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {adTypes.map((type, index) => (
              <div key={index} className="bg-card border rounded-2xl p-8 hover:shadow-lg transition-all duration-300">
                <type.icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">{type.title}</h3>
                <p className="text-muted-foreground mb-6">{type.description}</p>
                <ul className="space-y-2">
                  {type.features.map((feature, featureIndex) => (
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

      {/* Benefits Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Google Ads Work for Gyms</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Reach motivated prospects who are actively searching for fitness solutions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-3 bg-card border rounded-lg p-6">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <span className="text-lg">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategy Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Google Ads Strategy</h2>
              <p className="text-xl text-muted-foreground mb-8">
                We don't just run ads - we create comprehensive campaigns that align with your business goals 
                and deliver measurable results. Every campaign is optimized for maximum ROI and member acquisition.
              </p>
              
              <div className="space-y-6">
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-bold mb-2">Keyword Research</h3>
                  <p className="text-muted-foreground">Identify high-converting keywords specific to your location and target audience</p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-bold mb-2">Ad Copy Optimization</h3>
                  <p className="text-muted-foreground">Compelling ad copy that highlights your unique value proposition and drives clicks</p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-bold mb-2">Landing Page Alignment</h3>
                  <p className="text-muted-foreground">Ensure ads direct to optimized landing pages for maximum conversion rates</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Campaign Performance Metrics</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Click-Through Rate</span>
                  <span className="font-bold text-primary">2.3%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Conversion Rate</span>
                  <span className="font-bold text-primary">12.5%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Cost Per Lead</span>
                  <span className="font-bold text-primary">$35</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Return on Ad Spend</span>
                  <span className="font-bold text-primary">500%</span>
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
            Ready to Scale Your Gym with Google Ads?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Get a free Google Ads audit and discover how to maximize your advertising ROI.
          </p>
          <Button asChild size="lg" variant="secondary" className="group">
            <Link to="/consultation">
              Get Free Ads Audit
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GoogleAds;