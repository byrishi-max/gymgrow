import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { X } from 'lucide-react';
import { LeadData } from './types';

interface LeadFormProps {
  onSubmit: (data: LeadData) => void;
  onClose: () => void;
}

const services = [
  'Local SEO',
  'Social Media Marketing',
  'Google Ads',
  'Facebook Ads',
  'Website Design',
  'Lead Generation',
  'Content Marketing',
  'Analytics & Reporting'
];

const LeadForm: React.FC<LeadFormProps> = ({ onSubmit, onClose }) => {
  const [formData, setFormData] = useState<LeadData>({
    name: '',
    gymName: '',
    email: '',
    phone: '',
    preferredServices: []
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      onSubmit(formData);
    }
  };

  const handleServiceChange = (service: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      preferredServices: checked 
        ? [...prev.preferredServices, service]
        : prev.preferredServices.filter(s => s !== service)
    }));
  };

  return (
    <div className="bg-background border border-border rounded-lg p-4 mt-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-sm">Let's get you started! 🚀</h3>
        <Button variant="ghost" size="icon" onClick={onClose} className="h-6 w-6">
          <X className="h-3 w-3" />
        </Button>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <Label htmlFor="name" className="text-xs">Your Name *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            placeholder="John Smith"
            className="h-8 text-xs"
            required
          />
        </div>
        
        <div>
          <Label htmlFor="gymName" className="text-xs">Gym/Business Name</Label>
          <Input
            id="gymName"
            value={formData.gymName}
            onChange={(e) => setFormData(prev => ({ ...prev, gymName: e.target.value }))}
            placeholder="FitLife Gym"
            className="h-8 text-xs"
          />
        </div>
        
        <div>
          <Label htmlFor="email" className="text-xs">Email *</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
            placeholder="john@fitlifegym.com"
            className="h-8 text-xs"
            required
          />
        </div>
        
        <div>
          <Label htmlFor="phone" className="text-xs">Phone Number</Label>
          <Input
            id="phone"
            value={formData.phone}
            onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
            placeholder="(555) 123-4567"
            className="h-8 text-xs"
          />
        </div>
        
        <div>
          <Label className="text-xs mb-2 block">Interested Services</Label>
          <div className="grid grid-cols-2 gap-2">
            {services.map((service) => (
              <div key={service} className="flex items-center space-x-1">
                <Checkbox
                  id={service}
                  checked={formData.preferredServices.includes(service)}
                  onCheckedChange={(checked) => handleServiceChange(service, checked as boolean)}
                  className="h-3 w-3"
                />
                <Label htmlFor={service} className="text-xs">{service}</Label>
              </div>
            ))}
          </div>
        </div>
        
        <Button type="submit" className="w-full h-8 text-xs">
          Get My Free Strategy! 🎯
        </Button>
      </form>
    </div>
  );
};

export default LeadForm;