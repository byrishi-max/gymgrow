import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageSquare, 
  Calendar,
  CheckCircle,
  HeadphonesIcon
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
    contactMethod: '',
    urgency: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      detail: '(555) 123-4567',
      description: 'Call us Monday-Friday, 9am-6pm EST'
    },
    {
      icon: Mail,
      title: 'Email',
      detail: 'hello@gymgrow.com',
      description: 'We respond within 2 hours during business hours'
    },
    {
      icon: MapPin,
      title: 'Address',
      detail: '123 Marketing Ave, Suite 500',
      description: 'New York, NY 10001'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      detail: 'Mon-Fri: 9am-6pm EST',
      description: 'Weekend support via email'
    }
  ];

  const officeLocations = [
    {
      city: 'New York',
      address: '123 Marketing Ave, Suite 500',
      zip: 'New York, NY 10001',
      phone: '(555) 123-4567',
      primary: true
    },
    {
      city: 'Los Angeles',
      address: '456 Fitness Blvd, Floor 12',
      zip: 'Los Angeles, CA 90210',
      phone: '(555) 234-5678',
      primary: false
    },
    {
      city: 'Chicago',
      address: '789 Growth Street, Suite 300',
      zip: 'Chicago, IL 60601',
      phone: '(555) 345-6789',
      primary: false
    }
  ];

  const faqs = [
    {
      question: 'How quickly can we get started?',
      answer: 'Most clients begin seeing results within 30-60 days of starting their campaign. Our onboarding process typically takes 2-3 weeks.'
    },
    {
      question: 'Do you work with gyms of all sizes?',
      answer: 'Yes! We work with everything from small boutique studios to large multi-location franchises. Our strategies scale based on your needs.'
    },
    {
      question: 'What makes you different from other agencies?',
      answer: 'We specialize exclusively in the fitness industry. This focus allows us to deliver proven strategies that work specifically for gyms and fitness businesses.'
    },
    {
      question: 'Can I cancel my contract anytime?',
      answer: 'Yes, we offer flexible contracts. You can cancel with 30 days notice, though we recommend giving campaigns at least 90 days to show full results.'
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <section className="pt-32 pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-card rounded-3xl p-12 shadow-lg border border-border">
              <CheckCircle className="h-16 w-16 text-success mx-auto mb-6" />
              <h1 className="text-4xl font-bold mb-6">Message Sent!</h1>
              <p className="text-xl text-muted-foreground mb-8">
                Thank you for contacting us. We'll get back to you within 2 business hours.
              </p>
              <Button variant="hero" size="lg" onClick={() => window.location.href = '/'}>
                Return to Homepage
              </Button>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-muted/50 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Let's <span className="text-gradient">Connect</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ready to transform your gym's marketing? Get in touch with our team 
              and let's discuss how we can help you achieve your growth goals.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-primary p-4 rounded-2xl w-fit mx-auto mb-4">
                  <info.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{info.title}</h3>
                <p className="text-lg font-semibold text-gradient mb-1">{info.detail}</p>
                <p className="text-sm text-muted-foreground">{info.description}</p>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/consultation">
              <Button variant="hero" size="xl" className="group">
                <Calendar className="mr-2 h-5 w-5" />
                Schedule Free Consultation
              </Button>
            </Link>
            <Button variant="outline" size="xl" className="group">
              <HeadphonesIcon className="mr-2 h-5 w-5" />
              Call Now: (555) 123-4567
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="bg-card rounded-3xl p-8 shadow-lg border border-border">
              <div className="mb-8">
                <h2 className="text-3xl font-bold mb-4">Send us a Message</h2>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll get back to you within 2 business hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Gym/Business Name</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Select onValueChange={(value) => handleInputChange('subject', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="consultation">Free Consultation</SelectItem>
                        <SelectItem value="pricing">Pricing Information</SelectItem>
                        <SelectItem value="services">Service Questions</SelectItem>
                        <SelectItem value="support">Customer Support</SelectItem>
                        <SelectItem value="partnership">Partnership Inquiry</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="urgency">Priority Level</Label>
                    <Select onValueChange={(value) => handleInputChange('urgency', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low - General inquiry</SelectItem>
                        <SelectItem value="medium">Medium - Need response within 24hrs</SelectItem>
                        <SelectItem value="high">High - Urgent, need response today</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    placeholder="Tell us about your gym and how we can help..."
                    className="min-h-[120px]"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  size="xl"
                  disabled={isSubmitting}
                  className="w-full"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  {!isSubmitting && <MessageSquare className="ml-2 h-5 w-5" />}
                </Button>
              </form>
            </div>

            {/* Office Locations & FAQ */}
            <div className="space-y-8">
              {/* Office Locations */}
              <div className="bg-card rounded-3xl p-8 shadow-lg border border-border">
                <h3 className="text-2xl font-bold mb-6">Our Locations</h3>
                <div className="space-y-6">
                  {officeLocations.map((location, index) => (
                    <div 
                      key={index} 
                      className={`p-4 rounded-xl ${location.primary ? 'bg-primary/10 border border-primary/20' : 'bg-muted/50'}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-lg">{location.city}</h4>
                        {location.primary && (
                          <span className="bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium">
                            Headquarters
                          </span>
                        )}
                      </div>
                      <p className="text-muted-foreground text-sm mb-1">{location.address}</p>
                      <p className="text-muted-foreground text-sm mb-2">{location.zip}</p>
                      <p className="font-semibold text-sm">{location.phone}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick FAQ */}
              <div className="bg-card rounded-3xl p-8 shadow-lg border border-border">
                <h3 className="text-2xl font-bold mb-6">Quick Questions</h3>
                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <div key={index} className="border-b border-border pb-4 last:border-b-0">
                      <h4 className="font-semibold mb-2 text-sm">{faq.question}</h4>
                      <p className="text-muted-foreground text-sm">{faq.answer}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-border">
                  <Link to="/faq">
                    <Button variant="outline" className="w-full">
                      View All FAQ
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Prefer to Talk Directly?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Schedule a free consultation call and speak with one of our gym marketing experts.
          </p>
          <Link to="/consultation">
            <Button variant="hero" size="xl">
              Book Your Free Strategy Call
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
