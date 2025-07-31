import React, { useEffect, useState } from 'react';
import { Mail, Users, Lightbulb, Globe, Heart, Briefcase, Target, Award, Send, ArrowRight, Building, Rocket } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';

interface VisibilityState {
  culture: boolean;
  opportunities: boolean;
  journey: boolean;
  contact: boolean;
}

const Career = () => {
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    culture: false,
    opportunities: false,
    journey: false,
    contact: false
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

  const whyJoinUs = [
    {
      icon: Lightbulb,
      title: 'Innovation & Growth',
      description: 'Contribute to cutting-edge solutions that shape the future of energy and sustainable chemicals.',
      gradient: 'from-blue-600 to-indigo-600'
    },
    {
      icon: Users,
      title: 'Collaborative Excellence',
      description: 'Work with passionate professionals who share a commitment to innovation and sustainability.',
      gradient: 'from-green-600 to-emerald-600'
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description: 'Make a difference on a worldwide scale through sustainable industrial solutions.',
      gradient: 'from-purple-600 to-violet-600'
    },
    {
      icon: Heart,
      title: 'Purpose-Driven Work',
      description: 'Be part of something meaningful that balances progress with environmental responsibility.',
      gradient: 'from-red-600 to-pink-600'
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section with Background Image */}
      <section className="relative min-h-screen">
        {/* Full Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/180e0851-2047-41d3-a1d0-2910b75e2fe5.png"
            alt="Adinos manufacturing facility"
            className="w-full h-full object-cover"
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        {/* Angular Split Design */}
        <div className="relative h-screen flex z-10">
          {/* Left Side - Angled Content */}
          <div className="w-full lg:w-2/3 flex items-center justify-start p-8 lg:p-16 relative z-10">
            <div className="max-w-2xl text-white">
              <div className="mb-8">
                <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 mb-8">
                  <Briefcase className="w-6 h-6 text-adinos-green" />
                  <span className="text-lg font-medium">Careers at Adinos</span>
                </div>
                
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-7xl font-bold mb-8 leading-tight">
                  <span className="bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent">
                    Join the
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-adinos-green via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                    Momentum
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    at Adinos
                  </span>
                </h1>
                
                <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl mb-8 text-gray-300 leading-relaxed">
                  Where Purpose Meets Progress, and Your Career Shapes the Future
                </p>
                
                <p className="text-lg mb-10 text-gray-400 leading-relaxed max-w-xl">
                  At Adinos, we're not just building a company — we're building a sustainable future. 
                  Join our team of innovators, problem-solvers, and change-makers.
                </p>
                
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-adinos-green to-emerald-600 hover:from-emerald-600 hover:to-adinos-green text-white px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Join Our Team <ArrowRight className="ml-3 w-6 h-6" />
                </Button>
              </div>
            </div>
          </div>
          
          {/* Right Side - Floating Elements */}
          <div className="hidden lg:block w-1/3 relative">
            <div className="absolute top-20 right-10 w-32 h-32 bg-gradient-to-r from-adinos-green/20 to-blue-500/20 rounded-3xl backdrop-blur-sm border border-white/10 flex items-center justify-center animate-float">
              <Rocket className="w-16 h-16 text-adinos-green" />
            </div>
            <div className="absolute top-1/2 right-20 w-40 h-40 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full backdrop-blur-sm border border-white/10 flex items-center justify-center animate-float" style={{ animationDelay: '2s' }}>
              <Building className="w-20 h-20 text-purple-400" />
            </div>
            <div className="absolute bottom-32 right-16 w-36 h-36 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl backdrop-blur-sm border border-white/10 flex items-center justify-center animate-float" style={{ animationDelay: '4s' }}>
              <Target className="w-18 h-18 text-blue-400" />
            </div>
          </div>
        </div>
      </section>

      {/* Culture Section - Zigzag Layout */}
      <section 
        id="culture"
        data-animate
        className={`py-20 bg-white transition-all duration-1000 transform ${
          isVisible.culture ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-adinos-navy mb-4">Our Culture</h2>
            <div className="w-24 h-1 bg-adinos-green mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              At Adinos, we believe that the best work happens when people feel valued, challenged, and inspired.
            </p>
          </div>

          {/* Zigzag Culture Elements */}
          <div className="space-y-20">
            {/* First Row - Left Emphasis */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
              <div className="lg:col-span-2">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-10 rounded-3xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center">
                      <Lightbulb className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-adinos-navy">Innovation First</h3>
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    We encourage creative thinking and provide the resources and support needed to turn great ideas into reality. 
                    Your innovative solutions can shape the future of sustainable industry.
                  </p>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="w-48 h-48 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full flex items-center justify-center">
                  <Lightbulb className="w-24 h-24 text-blue-600" />
                </div>
              </div>
            </div>

            {/* Second Row - Right Emphasis */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
              <div className="flex justify-center lg:order-1">
                <div className="w-48 h-48 bg-gradient-to-br from-green-100 to-emerald-200 rounded-full flex items-center justify-center">
                  <Target className="w-24 h-24 text-green-600" />
                </div>
              </div>
              <div className="lg:col-span-2 lg:order-2">
                <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-10 rounded-3xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center">
                      <Target className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-adinos-navy">Sustainability Mindset</h3>
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Every decision we make considers its impact on the environment and future generations. 
                    Join us in creating solutions that power industries while respecting our planet.
                  </p>
                </div>
              </div>
            </div>

            {/* Third Row - Left Emphasis */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
              <div className="lg:col-span-2">
                <div className="bg-gradient-to-br from-purple-50 to-violet-100 p-10 rounded-3xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-violet-600 rounded-2xl flex items-center justify-center">
                      <Users className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-adinos-navy">Continuous Learning</h3>
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    We invest in our people's growth through training, mentorship, and opportunities to expand their skills. 
                    Your career development is our priority.
                  </p>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="w-48 h-48 bg-gradient-to-br from-purple-100 to-violet-200 rounded-full flex items-center justify-center">
                  <Users className="w-24 h-24 text-purple-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Join Us - Full Width Background */}
      <section 
        id="opportunities"
        data-animate
        className={`py-20 relative overflow-hidden transition-all duration-1000 delay-200 transform ${
          isVisible.opportunities ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        {/* Background */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/3a979b47-58b8-42a4-9f10-7c0fc64c5ad3.png"
            alt="Adinos team working"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-adinos-navy/95 via-purple-900/85 to-blue-900/95"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">Why Choose Adinos?</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Be part of a team that's redefining what it means to be a responsible industry leader.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyJoinUs.map((item, index) => (
              <div 
                key={index}
                className="group relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 hover:border-white/40 transition-all duration-700 transform hover:scale-105"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-20 rounded-3xl transition-opacity duration-500`}></div>
                
                <div className="relative z-10 text-center text-white">
                  <div className="relative mb-6">
                    <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-full blur-xl opacity-30 group-hover:opacity-60 transition-opacity duration-500`}></div>
                    <div className="relative w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-500">
                      <item.icon className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 group-hover:bg-clip-text transition-all duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-300 group-hover:text-white transition-colors duration-300 leading-relaxed text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Section - Steps Layout */}
      <section 
        id="journey"
        data-animate
        className={`py-20 bg-gray-50 transition-all duration-1000 delay-300 transform ${
          isVisible.journey ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-adinos-navy mb-4">Your Journey Awaits</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ready to make an impact? Here's how your career at Adinos can unfold.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Apply & Connect',
                description: 'Send us your CV and tell us about your passion for sustainable innovation.',
                icon: Send,
                color: 'from-blue-600 to-indigo-600'
              },
              {
                step: '02',
                title: 'Grow & Learn',
                description: 'Develop your skills through mentorship, training, and challenging projects.',
                icon: Target,
                color: 'from-green-600 to-emerald-600'
              },
              {
                step: '03',
                title: 'Lead & Impact',
                description: 'Shape the future of sustainable industry and make a global difference.',
                icon: Award,
                color: 'from-purple-600 to-violet-600'
              }
            ].map((item, index) => (
              <div key={index} className="relative">
                {/* Connection Line */}
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-adinos-green to-blue-600 z-10"></div>
                )}
                
                <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group relative overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                  
                  <div className="relative z-10 text-center">
                    <div className="flex items-center justify-center mb-6">
                      <div className={`w-20 h-20 bg-gradient-to-r ${item.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <item.icon className="w-10 h-10 text-white" />
                      </div>
                    </div>
                    
                    <div className={`text-6xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-4 opacity-20`}>
                      {item.step}
                    </div>
                    
                    <h3 className="text-2xl font-bold text-adinos-navy mb-4">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get in Touch - Contact Section */}
      <section 
        id="contact"
        data-animate
        className={`py-20 bg-gradient-to-br from-adinos-navy via-blue-900 to-purple-900 transition-all duration-1000 delay-400 transform ${
          isVisible.contact ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            {/* Main Contact Card */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/20 shadow-2xl">
              <div className="mb-8">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">Get in Touch</h2>
                <div className="w-24 h-1 bg-adinos-green mx-auto mb-8"></div>
              </div>

              <div className="mb-12">
                <h3 className="text-3xl font-semibold text-white mb-6">Think you'd be a great fit?</h3>
                <p className="text-xl text-gray-300 leading-relaxed mb-8 max-w-2xl mx-auto">
                  We're always interested in connecting with talented professionals who align with our values and vision. 
                  Send us your CV and tell us why you'd like to be part of the Adinos family.
                </p>
              </div>

              {/* Contact Information */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 mb-8">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-adinos-green rounded-2xl flex items-center justify-center">
                    <Mail className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-lg text-gray-300 mb-1">👉 Send your CV and a short note about yourself to:</p>
                    <p className="text-2xl font-bold text-white">📩 connect@adinosnewgen.com</p>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <Button 
                size="lg"
                className="bg-adinos-green hover:bg-emerald-600 text-white px-12 py-4 rounded-full text-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                onClick={() => window.location.href = 'mailto:connect@adinosnewgen.com?subject=Career Inquiry - Join the Momentum at Adinos&body=Dear Adinos Team,%0A%0AI am interested in joining your team and would like to be considered for opportunities at Adinos.%0A%0AAttached is my CV and below is a short note about myself:%0A%0A[Please write a short note about yourself here]%0A%0AThank you for your consideration.%0A%0ABest regards,'}
              >
                <Mail className="mr-3 w-6 h-6" />
                Start Your Journey Today
              </Button>

              <p className="text-gray-400 mt-6 text-sm">
                Join the momentum. Shape the future. Make an impact.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Career;