import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { TrendingUp, Users, DollarSign, Star } from 'lucide-react';
import portfolioGym from '@/assets/portfolio-gym.jpg';
import heroGym from '@/assets/hero-gym.jpg';
import teamPhoto from '@/assets/team-photo.jpg';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'seo', label: 'Local SEO' },
    { id: 'ads', label: 'Paid Advertising' },
    { id: 'social', label: 'Social Media' },
    { id: 'website', label: 'Website Design' }
  ];

  const projects = [
    {
      id: 1,
      title: 'FitZone Gym',
      category: 'seo',
      location: 'Austin, TX',
      image: portfolioGym,
      results: {
        revenue: '+420%',
        members: '+285',
        leads: '+180%',
        rating: '4.9'
      },
      description: 'Complete digital transformation including local SEO, website redesign, and social media marketing.',
      challenge: 'Struggling with low visibility and declining membership in a competitive market.',
      solution: 'Implemented comprehensive local SEO strategy, redesigned website for better conversions, and launched targeted ad campaigns.',
      outcome: 'Became the #1 ranked gym in their area and increased monthly revenue by 420%.',
      testimonial: {
        text: "GymGrow transformed our business completely. We went from struggling to stay open to having a waiting list for memberships.",
        author: "Sarah Johnson",
        position: "Owner, FitZone Gym"
      }
    },
    {
      id: 2,
      title: 'Iron Paradise',
      category: 'ads',
      location: 'Miami, FL',
      image: heroGym,
      results: {
        revenue: '+350%',
        members: '+198',
        leads: '+250%',
        rating: '4.8'
      },
      description: 'Google Ads and Facebook advertising campaign that generated massive lead flow.',
      challenge: 'New gym with zero brand recognition in a saturated market.',
      solution: 'Created compelling ad campaigns targeting specific demographics and interests.',
      outcome: 'Generated over 500 qualified leads in first 3 months.',
      testimonial: {
        text: "The ROI from our ad campaigns has been incredible. Every dollar spent returns at least $4 in revenue.",
        author: "Mike Rodriguez",
        position: "Owner, Iron Paradise"
      }
    },
    {
      id: 3,
      title: 'Elite Fitness Studio',
      category: 'social',
      location: 'Denver, CO',
      image: teamPhoto,
      results: {
        revenue: '+275%',
        members: '+156',
        leads: '+145%',
        rating: '4.9'
      },
      description: 'Social media marketing and influencer partnerships that built a strong community.',
      challenge: 'Boutique studio struggling to compete with larger chain gyms.',
      solution: 'Developed authentic social media presence and partnered with local fitness influencers.',
      outcome: 'Built community of 25K+ engaged followers and tripled membership.',
      testimonial: {
        text: "Our social media presence went from non-existent to the talk of the town. The community we built is amazing.",
        author: "Jessica Chen",
        position: "Owner, Elite Fitness Studio"
      }
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-muted/50 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Success <span className="text-gradient">Stories</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real results from real gym owners who trusted us to transform their business. 
              These case studies show what's possible when you partner with GymGrow.
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="stat-number">$50M+</div>
              <div className="stat-label">Revenue Generated</div>
            </div>
            <div className="text-center">
              <div className="stat-number">500+</div>
              <div className="stat-label">Gyms Transformed</div>
            </div>
            <div className="text-center">
              <div className="stat-number">300%</div>
              <div className="stat-label">Avg Revenue Growth</div>
            </div>
            <div className="text-center">
              <div className="stat-number">95%</div>
              <div className="stat-label">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filterItem) => (
              <Button
                key={filterItem.id}
                variant={filter === filterItem.id ? "default" : "outline"}
                onClick={() => setFilter(filterItem.id)}
                className="rounded-full"
              >
                {filterItem.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {filteredProjects.map((project, index) => (
              <div key={project.id} className="bg-card rounded-3xl p-8 md:p-12 shadow-lg border border-border">
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}>
                  {/* Content */}
                  <div className={`space-y-8 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                    <div>
                      <div className="flex items-center space-x-4 mb-4">
                        <h2 className="text-3xl font-bold">{project.title}</h2>
                        <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                          {project.location}
                        </span>
                      </div>
                      <p className="text-lg text-muted-foreground">{project.description}</p>
                    </div>

                    {/* Results Grid */}
                    <div className="grid grid-cols-2 gap-6">
                      <div className="text-center p-4 bg-muted/50 rounded-xl">
                        <TrendingUp className="h-6 w-6 text-success mx-auto mb-2" />
                        <div className="text-2xl font-bold text-success">{project.results.revenue}</div>
                        <div className="text-sm text-muted-foreground">Revenue Growth</div>
                      </div>
                      <div className="text-center p-4 bg-muted/50 rounded-xl">
                        <Users className="h-6 w-6 text-primary mx-auto mb-2" />
                        <div className="text-2xl font-bold text-primary">{project.results.members}</div>
                        <div className="text-sm text-muted-foreground">New Members</div>
                      </div>
                      <div className="text-center p-4 bg-muted/50 rounded-xl">
                        <DollarSign className="h-6 w-6 text-secondary mx-auto mb-2" />
                        <div className="text-2xl font-bold text-secondary">{project.results.leads}</div>
                        <div className="text-sm text-muted-foreground">Lead Increase</div>
                      </div>
                      <div className="text-center p-4 bg-muted/50 rounded-xl">
                        <Star className="h-6 w-6 text-warning mx-auto mb-2" />
                        <div className="text-2xl font-bold text-warning">{project.results.rating}</div>
                        <div className="text-sm text-muted-foreground">Google Rating</div>
                      </div>
                    </div>

                    {/* Process */}
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-destructive mb-2">Challenge:</h4>
                        <p className="text-muted-foreground">{project.challenge}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-primary mb-2">Solution:</h4>
                        <p className="text-muted-foreground">{project.solution}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-success mb-2">Outcome:</h4>
                        <p className="text-muted-foreground">{project.outcome}</p>
                      </div>
                    </div>

                    {/* Testimonial */}
                    <div className="bg-gradient-primary/10 p-6 rounded-xl border-l-4 border-primary">
                      <p className="text-lg italic mb-4">"{project.testimonial.text}"</p>
                      <div>
                        <div className="font-semibold">{project.testimonial.author}</div>
                        <div className="text-sm text-muted-foreground">{project.testimonial.position}</div>
                      </div>
                    </div>
                  </div>

                  {/* Image */}
                  <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="rounded-2xl shadow-lg w-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Become Our Next Success Story?
          </h2>
          <p className="text-xl opacity-90 mb-8">
            Join hundreds of gym owners who have transformed their business with our proven strategies.
          </p>
          <Button variant="outline-hero" size="xl" className="bg-white text-primary hover:bg-white/90">
            Start Your Transformation
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Portfolio;