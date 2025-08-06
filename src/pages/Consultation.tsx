import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar, Clock, CheckCircle, Users, TrendingUp, Target } from 'lucide-react';

const Consultation = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    gymName: '',
    location: '',
    currentMembers: '',
    monthlyRevenue: '',
    mainChallenge: '',
    marketingBudget: '',
    preferredTime: '',
    additionalInfo: '',
    agreeToTerms: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const benefits = [
    {
      icon: Target,
      title: 'Custom Strategy',
      description: 'Personalized marketing plan based on your specific goals and market'
    },
    {
      icon: TrendingUp,
      title: 'Growth Projection',
      description: 'Realistic revenue and membership growth projections for your gym'
    },
    {
      icon: Users,
      title: 'Expert Guidance',
      description: '45 minutes with our senior marketing strategists'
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

  const handleInputChange = (field: string, value: string | boolean) => {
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
              <h1 className="text-4xl font-bold mb-6">Thank You!</h1>
              <p className="text-xl text-muted-foreground mb-8">
                Your consultation request has been submitted successfully. We'll contact you within 24 hours to schedule your free strategy session.
              </p>
              <div className="bg-muted/50 rounded-xl p-6 mb-8">
                <h3 className="font-semibold mb-4">What happens next?</h3>
                <ul className="text-left space-y-2">
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span>We'll review your gym's current situation</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span>Our team will prepare a custom strategy outline</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span>We'll call you to schedule your 45-minute consultation</span>
                  </li>
                </ul>
              </div>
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
              Free <span className="text-gradient">Strategy Consultation</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get a custom marketing strategy designed specifically for your gym. 
              No sales pitch, just actionable insights you can implement immediately.
            </p>
          </div>

          {/* Benefits */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-primary p-4 rounded-2xl w-fit mx-auto mb-4">
                  <benefit.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section id="consultation-form" className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card rounded-3xl p-8 md:p-12 shadow-lg border border-border">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-4">Tell Us About Your Gym</h2>
              <p className="text-muted-foreground">
                The more we know about your situation, the better we can help you during the consultation.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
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
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gymName">Gym Name *</Label>
                  <Input
                    id="gymName"
                    value={formData.gymName}
                    onChange={(e) => handleInputChange('gymName', e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Business Information */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="location">Location (City, State) *</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currentMembers">Current Members</Label>
                  <Select onValueChange={(value) => handleInputChange('currentMembers', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-50">0-50 members</SelectItem>
                      <SelectItem value="51-100">51-100 members</SelectItem>
                      <SelectItem value="101-250">101-250 members</SelectItem>
                      <SelectItem value="251-500">251-500 members</SelectItem>
                      <SelectItem value="500+">500+ members</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="monthlyRevenue">Monthly Revenue</Label>
                  <Select onValueChange={(value) => handleInputChange('monthlyRevenue', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-10k">$0 - $10,000</SelectItem>
                      <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                      <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                      <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                      <SelectItem value="100k+">$100,000+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="marketingBudget">Marketing Budget</Label>
                  <Select onValueChange={(value) => handleInputChange('marketingBudget', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-1k">$0 - $1,000/month</SelectItem>
                      <SelectItem value="1k-3k">$1,000 - $3,000/month</SelectItem>
                      <SelectItem value="3k-5k">$3,000 - $5,000/month</SelectItem>
                      <SelectItem value="5k-10k">$5,000 - $10,000/month</SelectItem>
                      <SelectItem value="10k+">$10,000+/month</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Challenges & Goals */}
              <div className="space-y-2">
                <Label htmlFor="mainChallenge">What's your biggest marketing challenge? *</Label>
                <Textarea
                  id="mainChallenge"
                  value={formData.mainChallenge}
                  onChange={(e) => handleInputChange('mainChallenge', e.target.value)}
                  placeholder="e.g., Not getting enough leads, low visibility online, struggling with retention..."
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="preferredTime">Preferred Consultation Time</Label>
                <Select onValueChange={(value) => handleInputChange('preferredTime', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select preferred time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="morning">Morning (9am - 12pm EST)</SelectItem>
                    <SelectItem value="afternoon">Afternoon (12pm - 5pm EST)</SelectItem>
                    <SelectItem value="evening">Evening (5pm - 8pm EST)</SelectItem>
                    <SelectItem value="flexible">I'm flexible</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="additionalInfo">Additional Information</Label>
                <Textarea
                  id="additionalInfo"
                  value={formData.additionalInfo}
                  onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                  placeholder="Anything else you'd like us to know about your gym or goals?"
                />
              </div>

              {/* Terms */}
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="terms"
                  checked={formData.agreeToTerms}
                  onCheckedChange={(checked) => handleInputChange('agreeToTerms', checked as boolean)}
                />
                <Label htmlFor="terms" className="text-sm leading-relaxed">
                  I agree to receive communication from GymGrow regarding my consultation. 
                  We respect your privacy and will never share your information.
                </Label>
              </div>

              {/* Submit Button */}
              <div className="text-center pt-6">
                <Button
                  type="submit"
                  variant="hero"
                  size="xl"
                  disabled={isSubmitting || !formData.agreeToTerms}
                  className="w-full md:w-auto"
                >
                  {isSubmitting ? 'Submitting...' : 'Book Free Consultation'}
                  {!isSubmitting && <Calendar className="ml-2 h-5 w-5" />}
                </Button>
                <p className="text-sm text-muted-foreground mt-4">
                  <Clock className="h-4 w-4 inline mr-1" />
                  Takes 2 minutes to complete • No spam, ever
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Consultation;