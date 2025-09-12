import React, { useEffect, useState } from 'react';
import { Mail, Briefcase, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';
import AnimatedHeroBanner from '@/components/AnimatedHeroBanner';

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
      {/* Hero Section - Animated Banner */}
      <AnimatedHeroBanner
        backgroundImage="/lovable-uploads/7b696c02-a99a-4577-8299-9abbdb8f91ef.png"
        backgroundAlt="Career Growth - Professional climbing steps to success with growth trajectory"
        icon={Briefcase}
        iconText="Career Opportunities"
        title="Join the Momentum"
        subtitle="Build Your Career with Purpose"
        description="At Adinos, we're not just shaping the future of energy – we're building careers that matter. Join a team where innovation meets sustainability, where your growth aligns with global progress, and where every day brings new opportunities to make an impact."
        ctaText="Start Your Journey"
        ctaAction={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
        alignment="left"
        backgroundOpacity="light"
      />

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
                
                image: '/lovable-uploads/b0008d45-d429-447c-b3d1-d28980b8bf1b.png',
                color: 'from-blue-600 to-indigo-600'
              },
              {
                step: '02',
                title: 'Grow & Learn',
                description: 'Develop your skills through mentorship, training, and challenging projects.',
                
                image: '/lovable-uploads/c0d439a0-2f1d-45c2-9caa-dccefa8b5be7.png',
                color: 'from-green-600 to-emerald-600'
              },
              {
                step: '03',
                title: 'Lead & Impact',
                description: 'Shape the future of sustainable industry and make a global difference.',
                
                image: '/lovable-uploads/d994b81b-b656-4df5-b2b7-e1204b739656.png',
                color: 'from-purple-600 to-violet-600'
              }
            ].map((item, index) => (
              <div key={index} className="relative">
                {/* Connection Line */}
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-adinos-green to-green-600 z-10"></div>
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
        className={`py-12 bg-gradient-to-br from-adinos-navy via-gray-900 to-slate-900 transition-all duration-1000 delay-400 transform ${
          isVisible.contact ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            {/* Main Contact Card */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
              <div className="mb-6">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">Get in Touch</h2>
                <div className="w-20 h-1 bg-adinos-green mx-auto"></div>
              </div>

              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-white mb-4">Think you'd be a great fit?</h3>
                <p className="text-lg text-gray-300 leading-relaxed mb-6 max-w-2xl mx-auto">
                  We're always interested in connecting with talented professionals who align with our values and vision. 
                  Send us your CV and tell us why you'd like to be part of the Adinos family.
                </p>
              </div>

              {/* Contact Information */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 mb-6">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-adinos-green rounded-2xl flex items-center justify-center">
                    <Mail className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-base text-gray-300 mb-1">👉 Send your CV and a short note about yourself to:</p>
                    <p className="text-xl font-bold text-white flex items-center gap-2">📩 
                      <a 
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=connect@adinosnewgen.com&su=Career%20Inquiry%20-%20Join%20the%20Momentum%20at%20Adinos" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="hover:underline" 
                        aria-label="Email us via Gmail"
                      >
                        connect@adinosnewgen.com
                      </a>
                      <button 
                        onClick={() => navigator.clipboard.writeText('connect@adinosnewgen.com')} 
                        className="text-sm text-adinos-green hover:text-green-300"
                        title="Copy email"
                      >
                        📋
                      </button>
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <Button 
                size="lg"
                className="bg-adinos-green hover:bg-emerald-600 text-white px-10 py-3 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                onClick={() => window.location.href = 'mailto:connect@adinosnewgen.com?subject=Career Inquiry - Join the Momentum at Adinos&body=Dear Adinos Team,%0A%0AI am interested in joining your team and would like to be considered for opportunities at Adinos.%0A%0AAttached is my CV and below is a short note about myself:%0A%0A[Please write a short note about yourself here]%0A%0AThank you for your consideration.%0A%0ABest regards,'}
              >
                <Mail className="mr-3 w-5 h-5" />
                Start Your Journey Today
              </Button>

              <p className="text-gray-400 mt-4 text-sm">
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