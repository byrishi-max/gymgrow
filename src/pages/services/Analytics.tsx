import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { CheckCircle, BarChart3, TrendingUp, Target, Users, DollarSign, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Analytics = () => {
  const metrics = [
    {
      icon: Users,
      title: 'Member Acquisition',
      description: 'Track new member sign-ups, sources, and conversion rates',
      kpis: ['Monthly new members', 'Cost per acquisition', 'Lead source performance', 'Conversion funnel']
    },
    {
      icon: DollarSign,
      title: 'Revenue Analytics',
      description: 'Monitor revenue trends, membership value, and financial performance',
      kpis: ['Monthly recurring revenue', 'Lifetime value', 'Revenue per member', 'Churn analysis']
    },
    {
      icon: TrendingUp,
      title: 'Marketing ROI',
      description: 'Measure return on investment across all marketing channels',
      kpis: ['Campaign performance', 'Channel attribution', 'Cost per lead', 'ROAS tracking']
    }
  ];

  const tools = [
    'Google Analytics 4 setup',
    'Facebook Pixel implementation',
    'Call tracking integration',
    'CRM analytics dashboards',
    'Heat mapping analysis',
    'A/B testing frameworks',
    'Custom reporting dashboards',
    'Performance monitoring alerts'
  ];

  const results = [
    { icon: BarChart3, metric: '35%', label: 'Increase in Conversion Rate' },
    { icon: Target, metric: '60%', label: 'Improvement in Ad Targeting' },
    { icon: TrendingUp, metric: '250%', label: 'Better Marketing ROI' },
    { icon: Users, metric: '90%', label: 'Data Accuracy Improvement' }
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
                <span className="text-primary">Analytics & Reporting</span> for Gyms
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Make data-driven decisions that accelerate your gym's growth. Our comprehensive 
                analytics and reporting solutions provide the insights you need to optimize 
                marketing performance and maximize member acquisition.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="group">
                  <Link to="/consultation">
                    Get Analytics Setup
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/portfolio">View Dashboard Examples</Link>
                </Button>
              </div>
            </div>
            
            <div className="bg-card border rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Analytics Impact</h3>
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

      {/* Metrics Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Key Performance Metrics</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Track the metrics that matter most for gym growth and profitability
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {metrics.map((metric, index) => (
              <div key={index} className="bg-card border rounded-2xl p-8 hover:shadow-lg transition-all duration-300">
                <metric.icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">{metric.title}</h3>
                <p className="text-muted-foreground mb-6">{metric.description}</p>
                <ul className="space-y-2">
                  {metric.kpis.map((kpi, kpiIndex) => (
                    <li key={kpiIndex} className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-primary mr-2" />
                      <span className="text-sm">{kpi}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Analytics Tools & Implementation</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Complete analytics stack setup and configuration for comprehensive tracking
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tools.map((tool, index) => (
              <div key={index} className="flex items-start space-x-3 bg-card border rounded-lg p-6">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <span className="text-lg">{tool}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Custom Analytics Dashboards</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Get real-time insights into your gym's performance with custom dashboards 
                that present complex data in easy-to-understand visualizations. Make informed 
                decisions quickly with automated reporting.
              </p>
              
              <div className="space-y-6">
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-bold mb-2">Real-time Monitoring</h3>
                  <p className="text-muted-foreground">Live data updates for immediate performance insights</p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-bold mb-2">Custom Alerts</h3>
                  <p className="text-muted-foreground">Automated notifications for important metric changes</p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-bold mb-2">Trend Analysis</h3>
                  <p className="text-muted-foreground">Historical data analysis to identify patterns</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Dashboard Features</h3>
              <div className="space-y-4">
                <div className="bg-card border rounded-lg p-4">
                  <div className="font-semibold">Member Acquisition</div>
                  <div className="text-sm text-muted-foreground">Track new sign-ups and conversion rates</div>
                </div>
                <div className="bg-card border rounded-lg p-4">
                  <div className="font-semibold">Revenue Tracking</div>
                  <div className="text-sm text-muted-foreground">Monitor monthly recurring revenue</div>
                </div>
                <div className="bg-card border rounded-lg p-4">
                  <div className="font-semibold">Marketing Performance</div>
                  <div className="text-sm text-muted-foreground">ROI and campaign effectiveness</div>
                </div>
                <div className="bg-card border rounded-lg p-4">
                  <div className="font-semibold">Member Retention</div>
                  <div className="text-sm text-muted-foreground">Churn rates and lifetime value</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reporting Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Automated Reporting</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Regular reports delivered to your inbox with actionable insights and recommendations
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Calendar className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Weekly Reports</h3>
              <p className="text-muted-foreground">Key metrics and performance trends</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <BarChart3 className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Monthly Analysis</h3>
              <p className="text-muted-foreground">Comprehensive performance review</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Campaign Reports</h3>
              <p className="text-muted-foreground">Marketing campaign effectiveness</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Growth Insights</h3>
              <p className="text-muted-foreground">Strategic recommendations</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Make Data-Driven Decisions?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Let's set up comprehensive analytics that give you the insights to accelerate growth.
          </p>
          <Button asChild size="lg" variant="secondary" className="group">
            <Link to="/consultation">
              Get Analytics Setup
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Analytics;