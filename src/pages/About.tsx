import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Users, Target, Award, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import teamPhoto from '@/assets/team-photo.jpg';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Results-Driven',
      description: 'We focus on delivering measurable ROI for every campaign we run.'
    },
    {
      icon: Users,
      title: 'Client-Focused',
      description: 'Your success is our success. We treat your gym like our own business.'
    },
    {
      icon: Award,
      title: 'Industry Expertise',
      description: '10+ years of specialized experience in fitness industry marketing.'
    },
    {
      icon: TrendingUp,
      title: 'Proven Methods',
      description: 'Our strategies have generated over $50M in revenue for gym owners.'
    }
  ];

  const stats = [
    { number: '500+', label: 'Gyms Transformed' },
    { number: '$50M+', label: 'Revenue Generated' },
    { number: '95%', label: 'Client Retention' },
    { number: '300%', label: 'Avg Growth Rate' }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-muted/50 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="text-gradient">GymGrow</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We're not just another marketing agency. We're gym growth specialists 
              with a proven track record of transforming fitness businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold">
                Our Mission: <span className="text-gradient">Empower Gym Owners</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Founded in 2019, GymGrow was born from a simple observation: most gym owners 
                are passionate about fitness but struggle with marketing. We bridge that gap 
                by providing specialized marketing expertise that speaks the language of the 
                fitness industry.
              </p>
              <p className="text-lg text-muted-foreground">
                We've helped over 500 gym owners across the country build thriving businesses 
                that serve their communities while generating sustainable revenue. Our approach 
                combines cutting-edge digital marketing with deep industry knowledge.
              </p>
              <Link to="/consultation">
                <Button variant="hero" size="xl">
                  Start Your Transformation
                </Button>
              </Link>
            </div>
            <div className="relative">
              <img
                src={teamPhoto}
                alt="GymGrow team"
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-2xl shadow-xl border border-border">
                <div className="text-3xl font-bold text-gradient">10+</div>
                <div className="text-muted-foreground">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-header">
            <h2 className="section-title">Our Core Values</h2>
            <p className="section-subtitle">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="bg-gradient-primary p-4 rounded-2xl w-fit mx-auto">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-hero rounded-3xl p-12 text-white text-center">
            <h2 className="text-4xl font-bold mb-12">Our Impact</h2>
            <div className="grid md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="space-y-2">
                  <div className="text-4xl md:text-5xl font-bold">{stat.number}</div>
                  <div className="text-white/80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Join Our Success Stories?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let's discuss how we can help your gym achieve extraordinary growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/consultation">
              <Button variant="hero" size="xl">
                Get Free Strategy Call
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button variant="outline" size="xl">
                View Case Studies
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;