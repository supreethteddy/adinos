import React, { useEffect, useState } from 'react';
import { Mail, Briefcase, Target, Award, Send, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';

interface VisibilityState {
  journey: boolean;
  contact: boolean;
}

const Career = () => {
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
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

  return (
    <div className="overflow-hidden">
      {/* Hero Section with Background Image */}
      <section className="relative min-h-screen">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/lovable-uploads/7b696c02-a99a-4577-8299-9abbdb8f91ef.png"
            alt="Career Growth - Professional climbing steps to success with growth trajectory"
            className="w-full h-full object-cover brightness-110 contrast-105"
          />
          {/* Gradient overlay for text readability - lighter for better image visibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-adinos-navy/70 via-adinos-navy/40 to-transparent"></div>
        </div>
        
        {/* Content with Professional Text Background */}
        <div className="relative h-screen flex items-center z-10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl">
              <div className="mb-8">
                {/* Compact Transparent Text Container */}
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 lg:p-8 border border-white/10 max-w-xl">
                  <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20 mb-4">
                    <Briefcase className="w-4 h-4 text-white" />
                    <span className="text-xs font-semibold text-white">Career Opportunities</span>
                  </div>
                  
                  <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 leading-tight">
                    <span className="bg-gradient-to-r from-white via-adinos-green to-cyan-400 bg-clip-text text-transparent drop-shadow-2xl">
                      Join the Momentum
                    </span>
                  </h1>
                  
                  <h2 className="text-base md:text-lg lg:text-xl mb-4 text-white font-medium drop-shadow-lg">
                    Where Purpose Meets Progress at Adinos
                  </h2>
                  
                  <p className="text-sm md:text-base leading-relaxed mb-6 text-white font-medium drop-shadow-2xl" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.8), 0 0 20px rgba(255,255,255,0.3)' }}>
                    At Adinos, we're not just building a company — we're building a sustainable future. 
                    Join our team of innovators, problem-solvers, and change-makers who are shaping tomorrow's industry.
                  </p>
                  
                  <Button 
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-adinos-green hover:bg-emerald-600 text-white px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl font-semibold shadow-lg text-sm"
                  >
                    Start Your Journey <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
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
                image: '/lovable-uploads/b0008d45-d429-447c-b3d1-d28980b8bf1b.png',
                color: 'from-blue-600 to-indigo-600'
              },
              {
                step: '02',
                title: 'Grow & Learn',
                description: 'Develop your skills through mentorship, training, and challenging projects.',
                icon: Target,
                image: '/lovable-uploads/c0d439a0-2f1d-45c2-9caa-dccefa8b5be7.png',
                color: 'from-green-600 to-emerald-600'
              },
              {
                step: '03',
                title: 'Lead & Impact',
                description: 'Shape the future of sustainable industry and make a global difference.',
                icon: Award,
                image: '/lovable-uploads/d994b81b-b656-4df5-b2b7-e1204b739656.png',
                color: 'from-purple-600 to-violet-600'
              }
            ].map((item, index) => (
              <div key={index} className="relative">
                {/* Connection Line */}
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-adinos-green to-blue-600 z-10"></div>
                )}
                
                <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group relative">
                  {/* Background Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={`${item.title} - Journey step illustration`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    
                    {/* Step Number Overlay */}
                    <div className="absolute top-4 left-4">
                      <div className={`text-4xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1`}>
                        {item.step}
                      </div>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-8 text-center">
                    <div className="flex items-center justify-center mb-4">
                      <div className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <item.icon className="w-8 h-8 text-white" />
                      </div>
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