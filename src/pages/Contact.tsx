
import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, MessageSquare, Send, Building2, Target, Sparkles, ArrowRight, Star } from 'lucide-react';
import LeafletMap from '@/components/LeafletMap';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useIsMobile } from '@/hooks/use-mobile';

// Enhanced Floating Particles Component
const FloatingParticles = () => {
  const particles = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    initialX: Math.random() * 100,
    initialY: Math.random() * 100,
    duration: Math.random() * 35 + 25,
    delay: Math.random() * 6,
    opacity: Math.random() * 0.2 + 0.1,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-gradient-to-r from-green-500/10 to-blue-500/10 backdrop-blur-sm"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            left: `${particle.initialX}%`,
            top: `${particle.initialY}%`,
            opacity: particle.opacity,
            animation: `float-particles ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

// Enhanced Interactive Background Effects
const InteractiveBackground = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <div 
        className="absolute w-72 h-72 bg-gradient-to-r from-green-500/5 to-blue-500/5 rounded-full blur-3xl transition-all duration-1000 ease-out"
        style={{
          left: `${mousePosition.x - 8}%`,
          top: `${mousePosition.y - 8}%`,
          transform: 'translate(-50%, -50%)',
        }}
      />
      <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-gradient-to-bl from-purple-500/3 to-indigo-500/3 blur-2xl animate-[morph_16s_ease-in-out_infinite]" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-gradient-to-tr from-emerald-500/3 to-teal-500/3 blur-2xl animate-[morph_20s_ease-in-out_infinite]" style={{ animationDelay: '3s' }} />
    </div>
  );
};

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
    <div className="overflow-hidden relative">
      {/* Enhanced Background Systems */}
      <FloatingParticles />
      <InteractiveBackground />
      
      {/* Enhanced Animated Backgrounds */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-20 left-10 w-60 h-60 bg-gradient-to-r from-green-500/8 to-emerald-500/8 rounded-full blur-3xl animate-[float-large_19s_ease-in-out_infinite]" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-96 right-20 w-72 h-72 bg-gradient-to-r from-blue-500/8 to-indigo-500/8 rounded-full blur-3xl animate-[float-large_23s_ease-in-out_infinite]" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-48 h-48 bg-gradient-to-r from-purple-500/8 to-pink-500/8 rounded-full blur-3xl animate-[float-large_21s_ease-in-out_infinite]" style={{ animationDelay: '3s' }}></div>
      </div>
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
                
                <Button 
                  onClick={() => document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center gap-2 bg-adinos-green hover:bg-emerald-600 text-white px-8 py-3 rounded-full transition-colors duration-300"
                >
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
