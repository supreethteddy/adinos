
import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, MessageSquare, Send, Building2, Target, Sparkles, ArrowRight } from 'lucide-react';
import LeafletMap from '@/components/LeafletMap';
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
}

const Contact = () => {
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    form: false,
    map: false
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


  return (
    <div className="overflow-hidden">
      {/* Hero Section - Full Width Banner like other pages */}
      <section className="relative h-[95vh]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/lovable-uploads/b8e8a41a-5832-4699-89a9-2453803b15c8.png"
            alt="Contact Us - Professional digital communication with global connectivity"
            className="w-full h-full object-contain brightness-110 contrast-105"
          />
          {/* Gradient overlay for text readability - no blue hue */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-transparent"></div>
        </div>
        
        {/* Content with Professional Text Background */}
        <div className="relative h-full flex items-center z-10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl">
              <div className="mb-8">
                {/* Enhanced Text Container with Maximum Transparency - Mobile Optimized */}
                <div className="bg-black/8 backdrop-blur-md rounded-xl p-4 sm:p-6 lg:p-8 border border-white/20 max-w-sm sm:max-w-xl shadow-2xl">
                  <div className="inline-flex items-center gap-2 bg-black/15 backdrop-blur-sm px-2 sm:px-3 py-1 sm:py-1.5 rounded-full border border-white/30 mb-3 sm:mb-4">
                    <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                    <span className="text-xs font-semibold text-white">Contact Us</span>
                  </div>
                  
                  <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold mb-2 sm:mb-3 leading-tight text-white" style={{ textShadow: '3px 3px 6px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.5)' }}>
                    Let's Connect
                  </h1>
                  
                  <h2 className="text-sm sm:text-base md:text-lg lg:text-xl mb-3 sm:mb-4 text-white font-medium" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 15px rgba(0,0,0,0.4)' }}>
                    Building Partnerships for a Sustainable Future
                  </h2>
                  
                  <p className="text-xs sm:text-sm md:text-base leading-relaxed mb-4 sm:mb-6 text-white font-medium" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 15px rgba(0,0,0,0.4)' }}>
                    At Adinos, we believe every conversation is a step toward a cleaner, smarter, 
                    and more sustainable future. Whether you're exploring partnerships, custom solutions, 
                    or have questions — we're here to connect.
                  </p>
                  
                  <Button 
                    onClick={() => document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' })}
                    size={isMobile ? "default" : "lg"}
                    className="bg-adinos-green hover:bg-emerald-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl font-semibold shadow-lg text-xs sm:text-sm w-full sm:w-auto"
                  >
                    Start the Conversation <ArrowRight className="ml-1 sm:ml-2 w-3 h-3 sm:w-4 sm:h-4" />
                  </Button>
                </div>
              </div>
            </div>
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
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-adinos-green bg-clip-text text-transparent">
                    Drop Us a Message
                  </span>
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed font-light">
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
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-adinos-green bg-clip-text text-transparent">
                Find Us on the Map
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light">
              Located in the heart of MIDC, Pune - easily accessible and ready to welcome you
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <LeafletMap 
              address="E47, MIDC, Daund, Kurkumbh MIDC, Pune – 413802"
              title="Adinos Newgen LLP"
              coordinates={{ lat: 18.6161, lng: 73.7286 }}
            />
                
            {/* Location Details */}
            <div className="mt-8 p-8 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg">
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
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
