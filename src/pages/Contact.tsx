
import React, { useState } from 'react';
import { MapPin, Phone, Mail, MessageSquare, Send, Building2, Users, Target, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    agreedToPrivacy: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckboxChange = (checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      agreedToPrivacy: checked
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission logic here
  };

  return (
    <div>
      {/* Hero Section - Diagonal Split Design */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-secondary"></div>
        <div className="absolute inset-0 bg-[url('/lovable-uploads/4db54b4f-a05f-4fd8-aa54-ac82617aecf6.png')] bg-cover bg-center opacity-10"></div>
        
        {/* Diagonal Split */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg, transparent 0%, transparent 45%, rgba(255,255,255,0.95) 45%, rgba(255,255,255,0.95) 100%)'
        }}></div>
        
        {/* Floating Animation Icons */}
        <div className="absolute top-20 left-20 animate-bounce delay-1000">
          <MessageSquare className="w-8 h-8 text-white/60" />
        </div>
        <div className="absolute top-32 right-32 animate-pulse delay-2000">
          <Sparkles className="w-6 h-6 text-white/40" />
        </div>
        <div className="absolute bottom-40 left-40 animate-bounce delay-3000">
          <Target className="w-10 h-10 text-white/50" />
        </div>
        
        <div className="relative h-full flex items-center">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Side - Text Content */}
              <div className="text-white z-10 animate-fade-in">
                <h1 className="text-6xl font-bold mb-6 leading-tight">
                  Let's <span className="text-accent">Connect</span>
                </h1>
                <p className="text-xl mb-8 leading-relaxed opacity-90">
                  At Adinos, we believe every conversation is a step toward a cleaner, smarter, 
                  and more sustainable future. Whether you're exploring a partnership, looking for 
                  custom solutions, or simply want to learn more — we're always ready to connect.
                </p>
                <div className="flex space-x-6">
                  <div className="flex items-center space-x-2">
                    <Phone className="w-5 h-5" />
                    <span>Quick Response</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-5 h-5" />
                    <span>Expert Team</span>
                  </div>
                </div>
              </div>
              
              {/* Right Side - Contact Card */}
              <div className="z-10 animate-fade-in delay-300">
                <Card className="backdrop-blur-sm bg-white/95 shadow-2xl border-0">
                  <CardContent className="p-8">
                    <div className="text-center mb-6">
                      <Building2 className="w-12 h-12 text-primary mx-auto mb-3" />
                      <h3 className="text-xl font-semibold text-foreground">Quick Contact</h3>
                      <p className="text-muted-foreground">Get in touch instantly</p>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50">
                        <MapPin className="w-5 h-5 text-primary" />
                        <div>
                          <p className="font-medium text-sm">Our Location</p>
                          <p className="text-xs text-muted-foreground">E47, MIDC, Daund, Kurkumbh MIDC, Pune – 413802</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50">
                        <Mail className="w-5 h-5 text-primary" />
                        <div>
                          <p className="font-medium text-sm">Email Us</p>
                          <p className="text-xs text-muted-foreground">connect@adinosnewgen.com</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Message Form Section - Zigzag Layout */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-16 animate-fade-in">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                <MessageSquare className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-4xl font-bold mb-4">📝 Drop Us a Message</h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Got a question, idea, or opportunity? Let's talk — we're here to help.<br />
                Please fill out the form below, and a member of our team will get back to you shortly.
              </p>
            </div>

            {/* Contact Form */}
            <Card className="shadow-xl border-0 bg-card/50 backdrop-blur-sm animate-fade-in delay-300">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium">
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        className="h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium">
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email address"
                        className="h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm font-medium">
                        Phone Number <span className="text-muted-foreground">(optional)</span>
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Enter your phone number"
                        className="h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="company" className="text-sm font-medium">
                        Company Name <span className="text-muted-foreground">(optional)</span>
                      </Label>
                      <Input
                        id="company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="Enter your company name"
                        className="h-12"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm font-medium">
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your requirements, questions, or how we can help you..."
                      className="min-h-[120px] resize-none"
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="privacy"
                      checked={formData.agreedToPrivacy}
                      onCheckedChange={handleCheckboxChange}
                    />
                    <Label
                      htmlFor="privacy"
                      className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      ✅ I agree to the privacy policy
                    </Label>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
                    disabled={!formData.agreedToPrivacy}
                  >
                    Send Message
                    <Send className="ml-2 w-4 h-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section - Full Width Background */}
      <section className="relative py-20 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="absolute inset-0 bg-[url('/lovable-uploads/2730d2e4-aa38-435b-ac5f-70169b3e09e2.png')] bg-cover bg-center opacity-5"></div>
        
        <div className="relative container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4">Find Us on the Map</h2>
            <p className="text-xl text-muted-foreground">
              Located in the heart of MIDC, Pune - easily accessible and ready to welcome you
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="shadow-xl border-0 overflow-hidden animate-fade-in delay-300">
              <CardContent className="p-0">
                {/* Map Placeholder */}
                <div className="relative h-96 bg-gradient-to-br from-muted/30 to-muted/60 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 mx-auto mb-4 text-primary" />
                    <h3 className="text-xl font-semibold mb-2">Interactive Map</h3>
                    <p className="text-muted-foreground mb-4">
                      E47, MIDC, Daund, Kurkumbh MIDC, Pune – 413802
                    </p>
                    <p className="text-sm text-muted-foreground">
                      To display an interactive map, you'll need to integrate with a mapping service like Mapbox or Google Maps
                    </p>
                  </div>
                  
                  {/* Location marker animation */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-4 h-4 bg-primary rounded-full animate-ping"></div>
                    <div className="absolute top-0 left-0 w-4 h-4 bg-primary rounded-full"></div>
                  </div>
                </div>
                
                {/* Location Details */}
                <div className="p-6 bg-card">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
                      <h4 className="font-semibold mb-1">Address</h4>
                      <p className="text-sm text-muted-foreground">
                        E47, MIDC, Daund, Kurkumbh MIDC, Pune – 413802
                      </p>
                    </div>
                    <div className="text-center">
                      <Phone className="w-8 h-8 text-primary mx-auto mb-2" />
                      <h4 className="font-semibold mb-1">Contact</h4>
                      <p className="text-sm text-muted-foreground">
                        connect@adinosnewgen.com
                      </p>
                    </div>
                    <div className="text-center">
                      <Building2 className="w-8 h-8 text-primary mx-auto mb-2" />
                      <h4 className="font-semibold mb-1">Industrial Area</h4>
                      <p className="text-sm text-muted-foreground">
                        MIDC Industrial Zone
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
