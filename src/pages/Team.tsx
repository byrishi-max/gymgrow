import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { 
  Linkedin, 
  Twitter, 
  Mail, 
  Award, 
  Users, 
  TrendingUp,
  Target,
  Zap,
  Star
} from 'lucide-react';
import { Link } from 'react-router-dom';
import teamPhoto from '@/assets/team-photo.jpg';

const Team = () => {
  const leadership = [
    {
      name: 'Sarah Mitchell',
      position: 'CEO & Founder',
      bio: 'Former gym owner turned marketing expert. Sarah built and sold two successful fitness franchises before founding GymGrow. Her hands-on experience gives her unique insight into the challenges gym owners face.',
      expertise: ['Business Strategy', 'Franchise Development', 'Revenue Optimization'],
      achievements: ['Built $5M fitness business', '500+ gyms consulted', '15 years experience'],
      image: teamPhoto,
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'sarah@gymgrow.com'
      }
    },
    {
      name: 'Michael Rodriguez',
      position: 'VP of Digital Marketing',
      bio: 'Google Ads certified expert with 12+ years in digital marketing. Michael has managed over $10M in ad spend and consistently delivers 3x+ ROAS for gym clients.',
      expertise: ['Google Ads', 'Facebook Advertising', 'Conversion Optimization'],
      achievements: ['$10M+ ad spend managed', '3.5x average ROAS', 'Google Premier Partner'],
      image: teamPhoto,
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'michael@gymgrow.com'
      }
    },
    {
      name: 'Jessica Chen',
      position: 'Head of SEO & Content',
      bio: 'SEO specialist who has helped 200+ local businesses dominate their markets. Jessica\'s strategies have generated over 2M organic visits for gym clients.',
      expertise: ['Local SEO', 'Content Marketing', 'Technical SEO'],
      achievements: ['2M+ organic visits driven', '95% first page rankings', 'Content marketing expert'],
      image: teamPhoto,
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'jessica@gymgrow.com'
      }
    }
  ];

  const teamMembers = [
    {
      name: 'David Thompson',
      position: 'Senior Account Manager',
      specialties: ['Client Relations', 'Strategy Development', 'Performance Analysis'],
      experience: '8 years',
      image: teamPhoto
    },
    {
      name: 'Amanda Foster',
      position: 'Social Media Strategist',
      specialties: ['Instagram Marketing', 'Community Building', 'Influencer Partnerships'],
      experience: '6 years',
      image: teamPhoto
    },
    {
      name: 'Ryan Mitchell',
      position: 'Web Developer',
      specialties: ['Website Development', 'UX/UI Design', 'Technical SEO'],
      experience: '7 years',
      image: teamPhoto
    },
    {
      name: 'Lisa Park',
      position: 'Data Analyst',
      specialties: ['Performance Tracking', 'ROI Analysis', 'Campaign Optimization'],
      experience: '5 years',
      image: teamPhoto
    },
    {
      name: 'Kevin Zhang',
      position: 'Creative Director',
      specialties: ['Brand Design', 'Video Production', 'Creative Campaigns'],
      experience: '9 years',
      image: teamPhoto
    },
    {
      name: 'Emily Johnson',
      position: 'Content Writer',
      specialties: ['Content Creation', 'Blog Writing', 'Email Marketing'],
      experience: '4 years',
      image: teamPhoto
    }
  ];

  const companyValues = [
    {
      icon: Target,
      title: 'Results-Driven',
      description: 'Every strategy we implement is designed to deliver measurable ROI for our clients.'
    },
    {
      icon: Users,
      title: 'Client-First',
      description: 'Your success is our success. We treat every gym like our own business.'
    },
    {
      icon: TrendingUp,
      title: 'Continuous Growth',
      description: 'We never stop learning and improving our strategies to stay ahead of the curve.'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'We embrace new technologies and creative approaches to solve marketing challenges.'
    }
  ];

  const stats = [
    { label: 'Team Members', value: '25+' },
    { label: 'Years Combined Experience', value: '150+' },
    { label: 'Certifications Held', value: '40+' },
    { label: 'Client Success Rate', value: '95%' }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-muted/50 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Meet the <span className="text-gradient">Experts</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our team of gym marketing specialists combines deep industry knowledge 
              with cutting-edge digital marketing expertise to drive real results.
            </p>
          </div>

          {/* Team Stats */}
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="stat-number">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-header">
            <h2 className="section-title">Leadership Team</h2>
            <p className="section-subtitle">
              Meet the visionaries behind GymGrow's success
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {leadership.map((leader, index) => (
              <div key={index} className="bg-card rounded-3xl p-8 shadow-lg border border-border text-center">
                <div className="mb-6">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-2xl font-bold mb-2">{leader.name}</h3>
                  <p className="text-primary font-semibold mb-4">{leader.position}</p>
                </div>

                <p className="text-muted-foreground mb-6 text-left">{leader.bio}</p>

                {/* Expertise */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 text-left">Expertise:</h4>
                  <div className="flex flex-wrap gap-2">
                    {leader.expertise.map((skill, skillIndex) => (
                      <span 
                        key={skillIndex}
                        className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Achievements */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 text-left">Key Achievements:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1 text-left">
                    {leader.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="flex items-center">
                        <Star className="h-3 w-3 text-warning mr-2 flex-shrink-0" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Social Links */}
                <div className="flex justify-center space-x-4">
                  <a href={leader.social.linkedin} className="text-muted-foreground hover:text-primary transition-colors">
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a href={leader.social.twitter} className="text-muted-foreground hover:text-primary transition-colors">
                    <Twitter className="h-5 w-5" />
                  </a>
                  <a href={`mailto:${leader.social.email}`} className="text-muted-foreground hover:text-primary transition-colors">
                    <Mail className="h-5 w-5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-header">
            <h2 className="section-title">Our Values</h2>
            <p className="section-subtitle">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyValues.map((value, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-primary p-4 rounded-2xl w-fit mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-header">
            <h2 className="section-title">Our Expert Team</h2>
            <p className="section-subtitle">
              The specialists working behind the scenes to grow your gym
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p className="text-primary font-semibold mb-4">{member.position}</p>
                
                <div className="mb-4">
                  <h4 className="font-semibold mb-2 text-sm">Specialties:</h4>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {member.specialties.map((specialty, spIndex) => (
                      <span 
                        key={spIndex}
                        className="bg-muted text-muted-foreground px-2 py-1 rounded text-xs"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="text-sm text-muted-foreground">
                  <span className="font-semibold">{member.experience}</span> experience
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team CTA */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Award className="h-16 w-16 mx-auto mb-6 opacity-80" />
          <h2 className="text-4xl font-bold mb-6">
            Want to Join Our Growing Team?
          </h2>
          <p className="text-xl opacity-90 mb-8">
            We're always looking for talented marketers who are passionate about 
            helping gym owners succeed. Join us in making a real impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline-hero" size="xl" className="bg-white text-primary hover:bg-white/90">
              View Open Positions
            </Button>
            <Button variant="ghost" size="xl" className="text-white border-white hover:bg-white/10">
              Send Us Your Resume
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Team CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Work with Our Team?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let's schedule a consultation and you can meet the experts who will 
            be working on your gym's marketing strategy.
          </p>
          <Link to="/consultation">
            <Button variant="hero" size="xl">
              Meet Your Future Marketing Team
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Team;
