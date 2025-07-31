
import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, MessageSquare, Send, Building2, Users, Target, Sparkles, Clock, Globe, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useIsMobile } from '@/hooks/use-mobile';

interface VisibilityState {
  form: boolean;
  map: boolean;
  info: boolean;
}

const Contact = () => {
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    form: false,
    map: false,
    info: false
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    agreedToPrivacy: false
  });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target.id && entry.target.id in isVisible) {
            setIsVisible(prev => ({
              ...prev,
              [entry.target.id as keyof VisibilityState]: entry.isIntersecting
            }));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    setTimeout(() => {
      const sections = document.querySelectorAll('[data-animate]');
      sections.forEach(section => observer.observe(section));
    }, 100);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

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

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Our Location',
      description: 'E47, MIDC, Daund, Kurkumbh MIDC, Pune – 413802',
      gradient: 'from-blue-600 to-indigo-600'
    },
    {
      icon: Mail,
      title: 'Email Us',
      description: 'connect@adinosnewgen.com',
      gradient: 'from-green-600 to-emerald-600'
    },
    {
      icon: Clock,
      title: 'Response Time',
      description: 'We respond within 24 hours',
      gradient: 'from-purple-600 to-violet-600'
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Serving clients worldwide',
      gradient: 'from-orange-600 to-red-600'
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section - Diagonal Split Design matching About/Career pages */}
      <section className="relative min-h-screen">
        <div className="absolute inset-0 bg-gradient-to-br from-adinos-navy via-blue-900 to-slate-800"></div>
        
        {/* Floating Animation Icons */}
        <div className="absolute top-20 left-20 animate-bounce delay-1000">
          <MessageSquare className="w-8 h-8 text-white/40" />
        </div>
        <div className="absolute top-32 right-32 animate-pulse delay-2000">
          <Sparkles className="w-6 h-6 text-adinos-green/60" />
        </div>
        <div className="absolute bottom-40 left-40 animate-bounce delay-3000">
          <Target className="w-10 h-10 text-white/30" />
        </div>
        
        {/* Diagonal Split Design */}
        <div className="relative h-screen flex">
          {/* Left Content Side */}
          <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16 relative z-10">
            <div className="max-w-xl text-white">
              <div className="mb-8">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 mb-6">
                  <Mail className="w-5 h-5 text-adinos-green" />
                  <span className="text-sm font-medium">Contact Adinos</span>
                </div>
                
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight">
                  <span className="bg-gradient-to-r from-white to-adinos-green bg-clip-text text-transparent">
                    Let's
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-adinos-green to-cyan-400 bg-clip-text text-transparent">
                    Connect
                  </span>
                </h1>
                
                <p className="text-sm sm:text-base md:text-lg leading-relaxed mb-8 text-gray-300">
                  At Adinos, we believe every conversation is a step toward a cleaner, smarter, 
                  and more sustainable future. Whether you're exploring a partnership, looking for 
                  custom solutions, or simply want to learn more — we're always ready to connect.
                </p>
                
                <Button className="bg-adinos-green hover:bg-emerald-600 text-white px-8 py-3 rounded-full">
                  Get in Touch <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
          
          {/* Right Image Side - Diagonal Cut */}
          <div className="hidden lg:block w-1/2 relative">
            <div className="absolute inset-0 transform skew-x-12 origin-top-left overflow-hidden">
              <img 
                src="/lovable-uploads/4db54b4f-a05f-4fd8-aa54-ac82617aecf6.png"
                alt="Adinos contact"
                className="w-full h-full object-cover transform -skew-x-12 scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-adinos-navy/20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Section - Card Grid like About page */}
      <section 
        id="info"
        data-animate
        className={`py-20 bg-white transition-all duration-1000 transform ${
          isVisible.info ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-adinos-navy mb-6">Get in Touch</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Think you'd be a great fit? We're here to help with any questions, partnerships, or opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {contactInfo.map((info, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-white to-gray-50 hover:scale-105">
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${info.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <info.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-adinos-navy mb-3">{info.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{info.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section - Alternating layout like About page */}
      <section 
        id="form"
        data-animate
        className={`py-20 bg-gradient-to-br from-blue-50 to-green-50 transition-all duration-1000 transform ${
          isVisible.form ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - Form Content */}
            <div>
              <div className="mb-8">
                <div className="inline-flex items-center gap-2 bg-adinos-green/10 px-4 py-2 rounded-full mb-6">
                  <MessageSquare className="w-5 h-5 text-adinos-green" />
                  <span className="text-sm font-medium text-adinos-green">Drop Us a Message</span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-adinos-navy mb-6">📝 Drop Us a Message</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Got a question, idea, or opportunity? Let's talk — we're here to help.
                  Please fill out the form below, and a member of our team will get back to you shortly.
                </p>
              </div>
            </div>

            {/* Right Side - Form */}
            <div>
              <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-sm font-semibold text-adinos-navy">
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
                          className="h-12 border-gray-300 focus:border-adinos-green focus:ring-adinos-green"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm font-semibold text-adinos-navy">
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
                          className="h-12 border-gray-300 focus:border-adinos-green focus:ring-adinos-green"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-sm font-semibold text-adinos-navy">
                          Phone Number <span className="text-gray-500 font-normal">(optional)</span>
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="Enter your phone number"
                          className="h-12 border-gray-300 focus:border-adinos-green focus:ring-adinos-green"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="company" className="text-sm font-semibold text-adinos-navy">
                          Company Name <span className="text-gray-500 font-normal">(optional)</span>
                        </Label>
                        <Input
                          id="company"
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={handleInputChange}
                          placeholder="Enter your company name"
                          className="h-12 border-gray-300 focus:border-adinos-green focus:ring-adinos-green"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-sm font-semibold text-adinos-navy">
                        Message *
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us about your requirements, questions, or how we can help you..."
                        className="min-h-[120px] resize-none border-gray-300 focus:border-adinos-green focus:ring-adinos-green"
                      />
                    </div>

                    <div className="flex items-center space-x-3">
                      <Checkbox
                        id="privacy"
                        checked={formData.agreedToPrivacy}
                        onCheckedChange={handleCheckboxChange}
                        className="border-adinos-green data-[state=checked]:bg-adinos-green"
                      />
                      <Label
                        htmlFor="privacy"
                        className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-gray-700"
                      >
                        ✅ I agree to the privacy policy
                      </Label>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full h-12 bg-adinos-green hover:bg-emerald-600 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg"
                      disabled={!formData.agreedToPrivacy}
                    >
                      Send Message
                      <Send className="ml-2 w-5 h-5" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section - Full Width Background like About page */}
      <section 
        id="map"
        data-animate
        className={`py-20 bg-white transition-all duration-1000 transform ${
          isVisible.map ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-adinos-navy mb-6">Find Us on the Map</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Located in the heart of MIDC, Pune - easily accessible and ready to welcome you
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <Card className="shadow-2xl border-0 overflow-hidden">
              <CardContent className="p-0">
                {/* Map Placeholder */}
                <div className="relative h-96 bg-gradient-to-br from-adinos-navy/10 to-adinos-green/10 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 mx-auto mb-4 text-adinos-green" />
                    <h3 className="text-2xl font-bold text-adinos-navy mb-2">Interactive Map</h3>
                    <p className="text-gray-600 mb-4 text-lg font-medium">
                      E47, MIDC, Daund, Kurkumbh MIDC, Pune – 413802
                    </p>
                    <p className="text-sm text-gray-500 max-w-md mx-auto">
                      To display an interactive map, you'll need to integrate with a mapping service like Mapbox or Google Maps
                    </p>
                  </div>
                  
                  {/* Location marker animation */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-6 h-6 bg-adinos-green rounded-full animate-ping opacity-75"></div>
                    <div className="absolute top-0 left-0 w-6 h-6 bg-adinos-green rounded-full"></div>
                  </div>
                </div>
                
                {/* Location Details */}
                <div className="p-8 bg-gradient-to-br from-blue-50 to-green-50">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-adinos-green rounded-xl flex items-center justify-center mx-auto mb-4">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="font-bold text-adinos-navy mb-2">Address</h4>
                      <p className="text-gray-600">
                        E47, MIDC, Daund,<br />Kurkumbh MIDC, Pune – 413802
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-adinos-green rounded-xl flex items-center justify-center mx-auto mb-4">
                        <Mail className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="font-bold text-adinos-navy mb-2">Contact</h4>
                      <p className="text-gray-600">
                        connect@adinosnewgen.com
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-adinos-green rounded-xl flex items-center justify-center mx-auto mb-4">
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="font-bold text-adinos-navy mb-2">Industrial Zone</h4>
                      <p className="text-gray-600">
                        MIDC Industrial Area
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
