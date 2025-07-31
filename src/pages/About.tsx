import React, { useEffect, useState } from 'react';
import { Target, Eye, Award, Recycle, Shield, Cog, Lightbulb, Globe, Flame, CheckCircle, Factory, Beaker, Leaf, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useIsMobile } from '@/hooks/use-mobile';

interface VisibilityState {
  story: boolean;
  vision: boolean;
  values: boolean;
  why: boolean;
  certifications: boolean;
}

const About = () => {
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    story: false,
    vision: false,
    values: false,
    why: false,
    certifications: false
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

  const coreValues = [
    {
      icon: Shield,
      title: 'Integrity That Endures',
      description: 'Building trust through honest, transparent, and ethical practices in every partnership and transaction.',
      gradient: 'from-blue-600 to-indigo-600'
    },
    {
      icon: Leaf,
      title: 'Sustainability at the Core',
      description: 'Environmental responsibility drives every decision, creating solutions that protect our planet for future generations.',
      gradient: 'from-green-600 to-emerald-600'
    },
    {
      icon: Cog,
      title: 'Excellence in Execution',
      description: 'Delivering world-class quality and precision in manufacturing, sourcing, and service across all operations.',
      gradient: 'from-purple-600 to-violet-600'
    },
    {
      icon: Lightbulb,
      title: 'Innovation That Matters',
      description: 'Pioneering breakthrough technologies and processes that solve real-world challenges with meaningful impact.',
      gradient: 'from-orange-600 to-red-600'
    },
    {
      icon: Shield,
      title: 'Uncompromising HSE Culture',
      description: 'Health, Safety, and Environment are non-negotiable priorities embedded in every aspect of our operations.',
      gradient: 'from-red-600 to-pink-600'
    },
    {
      icon: Globe,
      title: 'World-Class Thinking, On-the-Ground Execution',
      description: 'Global standards and expertise combined with local understanding and personalized service delivery.',
      gradient: 'from-cyan-600 to-blue-600'
    }
  ];

  const whyChooseUs = [
    {
      icon: Factory,
      title: 'Everything Under One Roof',
      description: 'From manufacturing to global sourcing and supply.'
    },
    {
      icon: Award,
      title: 'World Class Standards',
      description: 'API, ISO, ASTM, and leading global benchmarks.'
    },
    {
      icon: Recycle,
      title: 'Sustainability at Heart',
      description: 'Circular practices, recycling, and clean energy focus.'
    },
    {
      icon: Beaker,
      title: 'Technical Expertise',
      description: 'Decades of know-how and on-site training support.'
    },
    {
      icon: Globe,
      title: 'Global Reach, Local Commitment',
      description: 'Seamless supply chain with a personal touch.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation That Delivers',
      description: 'Next generation fuels, lubricants, and chemicals designed for performance and purpose.'
    }
  ];

  const certifications = [
    {
      title: 'ISO 9001:2015',
      description: 'Quality Management System',
      icon: Award
    },
    {
      title: 'ISO 14001:2015',
      description: 'Environmental Management System',
      icon: Leaf
    },
    {
      title: 'ISO 45001:2018',
      description: 'Occupational Health & Safety Management System',
      icon: Shield
    },
    {
      title: 'ISO 22000:2018',
      description: 'Food Safety Management System',
      icon: CheckCircle
    }
  ];

  return (
    <div className="overflow-hidden relative">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-adinos-green/10 to-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-96 right-20 w-96 h-96 bg-gradient-to-r from-adinos-navy/10 to-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Multi-layered Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-adinos-navy via-blue-900 to-slate-900"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-adinos-green/20 via-transparent to-blue-600/20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
        
        {/* Responsive Background with About Image */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/3a979b47-58b8-42a4-9f10-7c0fc64c5ad3.png"
            alt="Adinos manufacturing facility"
            className="w-full h-full object-cover animate-[zoom-loop_6s_ease-in-out_infinite] scale-100"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        {/* Animated Overlay Patterns */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-adinos-green/50 to-transparent animate-pulse"></div>
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-adinos-green/40 to-transparent animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
          <div className="animate-[slide-in-up_1.5s_ease-out]">
            <h1 className="text-5xl md:text-8xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-white via-blue-100 to-adinos-green bg-clip-text text-transparent animate-gradient-x">
                Molecules in Momentum
              </span>
            </h1>
          </div>
          
          <div className="animate-[slide-in-up_1.5s_ease-out_0.3s_both]">
            <h2 className="text-2xl md:text-4xl mb-12 leading-relaxed">
              <span className="bg-gradient-to-r from-adinos-green via-emerald-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-x" style={{ animationDelay: '0.5s' }}>
                Powering Industry with Purpose
              </span>
            </h2>
          </div>
          
          <div className="animate-[slide-in-up_1.5s_ease-out_0.6s_both]">
            <p className="text-xl md:text-2xl mb-12 opacity-90 leading-relaxed max-w-5xl mx-auto text-justify">
              Adinos was born from a simple belief: industry can grow without compromising the planet. What began as a trusted name in global trading has transformed into a new age manufacturer, shaping the future of fuels, lubricants, and specialty chemicals with sustainability at the heart of every step.
            </p>
          </div>
        </div>

        {/* Floating Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gradient-to-b from-adinos-green to-transparent rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section 
        id="story"
        data-animate
        className={`py-24 relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.story ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/30"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-adinos-green/5 via-transparent to-adinos-navy/5"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="w-12 h-1 bg-gradient-to-r from-adinos-green to-blue-600 rounded-full animate-pulse"></div>
                <Factory className="w-8 h-8 text-adinos-green animate-float" />
                <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-adinos-green rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              </div>
              
              <h2 className="text-5xl font-bold text-transparent bg-gradient-to-r from-adinos-navy via-blue-700 to-adinos-green bg-clip-text leading-tight mb-8">
                Excellence Through Innovation
              </h2>
            </div>

            <div className="space-y-8 text-lg text-gray-700 leading-relaxed">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-adinos-green/20 to-blue-600/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <p className="relative transform group-hover:scale-[1.02] transition-all duration-300 p-6 rounded-lg bg-white/80 backdrop-blur-sm border border-gray-100 shadow-sm group-hover:shadow-lg text-justify leading-relaxed">
                  Our processes are built on world class standards — <span className="font-semibold text-adinos-green">API, ISO, ASTM</span>, and leading European benchmarks — ensuring every solution we deliver meets the highest levels of safety, quality, and performance.
                </p>
              </div>
              
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-adinos-green/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <p className="relative transform group-hover:scale-[1.02] transition-all duration-300 p-6 rounded-lg bg-white/80 backdrop-blur-sm border border-gray-100 shadow-sm group-hover:shadow-lg text-justify leading-relaxed">
                  We focus on fuel efficiency, renewable energy, and circular production, creating innovations that not only drive progress but also protect resources for generations to come.
                </p>
              </div>

              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/20 to-adinos-navy/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <p className="relative transform group-hover:scale-[1.02] transition-all duration-300 p-6 rounded-lg bg-white/80 backdrop-blur-sm border border-gray-100 shadow-sm group-hover:shadow-lg text-justify leading-relaxed font-medium text-adinos-navy">
                  With a state-of-the-art R&D and green manufacturing facility under the <span className="font-semibold text-adinos-green">Make in India</span> initiative, Adinos stands today as more than a supplier — we are a partner in building a cleaner, smarter future.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section 
        id="vision"
        data-animate
        className={`py-24 relative overflow-hidden transition-all duration-1000 delay-200 transform ${
          isVisible.vision ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-adinos-navy to-slate-800"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-adinos-green/15 via-purple-600/10 to-blue-600/15"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Vision */}
            <div className="group relative bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/30 transition-all duration-700 transform hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
                    <Globe className="w-8 h-8 text-blue-400" />
                  </div>
                  <h3 className="text-3xl font-bold text-white">🌍 Vision</h3>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed group-hover:text-white transition-colors duration-300">
                  To redefine how industries power progress — leading a new era of cleaner energy, smarter chemistry, and sustainable innovation that shapes a better world.
                </p>
              </div>
            </div>

            {/* Mission */}
            <div className="group relative bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/30 transition-all duration-700 transform hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-emerald-600/20 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
                    <Target className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="text-3xl font-bold text-white">🚀 Mission</h3>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed group-hover:text-white transition-colors duration-300">
                  To manufacture, source, and deliver next generation fuels, lubricants, and specialty chemicals with global expertise and uncompromising responsibility — empowering industries to thrive with purpose and reduce their impact on our planet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section 
        id="values"
        data-animate
        className={`py-24 relative overflow-hidden transition-all duration-1000 delay-300 transform ${
          isVisible.values ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/50 to-green-50/30"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="flex items-center gap-4 justify-center mb-6">
              <div className="w-12 h-1 bg-gradient-to-r from-adinos-navy to-adinos-green rounded-full animate-pulse"></div>
              <Users className="w-8 h-8 text-adinos-navy animate-float" />
              <div className="w-12 h-1 bg-gradient-to-r from-adinos-green to-adinos-navy rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            </div>
            
            <h2 className="text-5xl font-bold text-transparent bg-gradient-to-r from-adinos-navy via-blue-700 to-adinos-green bg-clip-text leading-tight mb-4">
              🔷 Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These six principles guide how we think, act, and grow — across every molecule we move and every market we serve.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map((value, index) => (
              <div 
                key={index}
                className={`group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border hover:border-adinos-green/20 transition-all duration-700 transform hover:scale-105 hover:-translate-y-2 animate-[slide-in-up_0.8s_ease-out]`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${value.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}></div>
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                
                <div className="relative z-10">
                  <div className="relative mb-6">
                    <div className={`absolute inset-0 bg-gradient-to-r ${value.gradient} rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
                    <div className="relative p-4 bg-gray-100/50 rounded-2xl backdrop-blur-sm border border-gray-200 group-hover:bg-gray-100 group-hover:border-gray-300 transition-all duration-500">
                      <value.icon className="relative w-12 h-12 text-adinos-green mx-auto group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-adinos-navy mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-adinos-navy group-hover:to-adinos-green group-hover:bg-clip-text transition-all duration-300">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300 leading-relaxed text-justify">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section 
        id="why"
        data-animate
        className={`py-24 relative overflow-hidden transition-all duration-1000 delay-400 transform ${
          isVisible.why ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-adinos-navy via-blue-900 to-emerald-900"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-adinos-green/20 via-transparent to-blue-600/20"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <div className="flex justify-center items-center gap-4 mb-8">
              <CheckCircle className="w-8 h-8 text-green-400 animate-float" />
              <div className="w-16 h-1 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse"></div>
              <div className="w-4 h-4 bg-emerald-400 rounded-full animate-pulse"></div>
              <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <Award className="w-8 h-8 text-teal-400 animate-float" style={{ animationDelay: '1s' }} />
            </div>
            <h2 className="text-5xl font-bold text-transparent bg-gradient-to-r from-white via-green-200 to-emerald-400 bg-clip-text mb-6 leading-tight">
              ✨ Why Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, index) => (
              <div 
                key={index}
                className={`group relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/30 transition-all duration-700 transform hover:scale-105 animate-[slide-in-up_0.8s_ease-out]`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-blue-600/20 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500"></div>
                
                <div className="relative z-10 text-white">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-2 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20 group-hover:bg-white/20 transition-all duration-500">
                      <item.icon className="w-6 h-6 text-green-400 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <CheckCircle className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3 group-hover:text-green-300 transition-colors duration-300">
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

      {/* Certifications Section */}
      <section 
        id="certifications"
        data-animate
        className={`py-24 relative overflow-hidden transition-all duration-1000 delay-500 transform ${
          isVisible.certifications ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/50 to-green-50/30"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="flex items-center gap-4 justify-center mb-6">
              <div className="w-12 h-1 bg-gradient-to-r from-adinos-navy to-adinos-green rounded-full animate-pulse"></div>
              <Award className="w-8 h-8 text-adinos-navy animate-float" />
              <div className="w-12 h-1 bg-gradient-to-r from-adinos-green to-adinos-navy rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            </div>
            
            <h2 className="text-5xl font-bold text-transparent bg-gradient-to-r from-adinos-navy via-blue-700 to-adinos-green bg-clip-text leading-tight mb-4">
              Certified for Excellence. Committed to Standards.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <div 
                key={index}
                className={`group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border hover:border-adinos-green/20 transition-all duration-700 transform hover:scale-105 hover:-translate-y-2 animate-[slide-in-up_0.8s_ease-out]`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-adinos-green/10 to-blue-600/10 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500"></div>
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                
                <div className="relative z-10 text-center">
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-gradient-to-r from-adinos-green to-blue-600 rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                    <div className="relative p-4 bg-gray-100/50 rounded-2xl backdrop-blur-sm border border-gray-200 group-hover:bg-gray-100 group-hover:border-gray-300 transition-all duration-500">
                      <cert.icon className="relative w-12 h-12 text-adinos-green mx-auto group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-adinos-navy mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-adinos-navy group-hover:to-adinos-green group-hover:bg-clip-text transition-all duration-300">
                    ✔ {cert.title}
                  </h3>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300 leading-relaxed text-sm">
                    {cert.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;