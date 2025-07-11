
import React, { useEffect, useState } from 'react';
import { ChevronRight, Fuel, Wrench, Beaker, Users, Recycle, Leaf, Heart, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useIsMobile } from '@/hooks/use-mobile';

interface VisibilityState {
  intro: boolean;
  solutions: boolean;
  sourcing: boolean;
  sustainability: boolean;
  csr: boolean;
}

const Home = () => {
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    intro: false,
    solutions: false,
    sourcing: false,
    sustainability: false,
    csr: false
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

    // Wait for DOM to be ready
    setTimeout(() => {
      const sections = document.querySelectorAll('[data-animate]');
      sections.forEach(section => observer.observe(section));
    }, 100);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const solutions = [
    {
      icon: Fuel,
      title: 'Fuel Solutions',
      description: 'Advanced renewable and conventional fuel solutions for diverse applications.',
      gradient: 'from-blue-600 via-blue-500 to-adinos-green',
      cardGradient: 'from-blue-500/20 via-blue-400/15 to-adinos-green/20',
      textGradient: 'from-gray-900 to-black',
      delay: '0s'
    },
    {
      icon: Wrench,
      title: 'Lubricants',
      description: 'High-performance industrial and automotive lubricants for optimal efficiency.',
      gradient: 'from-adinos-green via-emerald-500 to-teal-600',
      cardGradient: 'from-adinos-green/20 via-emerald-400/15 to-teal-500/20',
      textGradient: 'from-black to-gray-900',
      delay: '0.2s'
    },
    {
      icon: Beaker,
      title: 'Specialty Chemicals',
      description: 'Innovative chemical solutions for oil & gas, water treatment, and manufacturing.',
      gradient: 'from-purple-600 via-blue-600 to-adinos-navy',
      cardGradient: 'from-purple-500/20 via-blue-500/15 to-adinos-navy/20',
      textGradient: 'from-gray-900 to-black',
      delay: '0.4s'
    },
    {
      icon: Users,
      title: 'Technical Consultancy',
      description: 'Expert technical guidance and consulting services for complex challenges.',
      gradient: 'from-adinos-navy via-blue-700 to-indigo-600',
      cardGradient: 'from-adinos-navy/20 via-blue-600/15 to-indigo-500/20',
      textGradient: 'from-black to-gray-900',
      delay: '0.6s'
    },
  ];

  const sustainability = [
    {
      icon: Recycle,
      title: 'Circular Packaging',
      description: 'Sustainable packaging solutions that minimize environmental impact.',
      gradient: 'from-green-400 to-emerald-600'
    },
    {
      icon: Fuel,
      title: 'Base Oil Recycling',
      description: 'Advanced recycling processes for sustainable oil management.',
      gradient: 'from-blue-400 to-cyan-600'
    },
    {
      icon: Leaf,
      title: 'Biofuels',
      description: 'Clean, renewable fuel alternatives for a greener future.',
      gradient: 'from-green-500 to-lime-600'
    },
    {
      icon: Beaker,
      title: 'Innovation',
      description: 'Cutting-edge research and development in sustainable technologies.',
      gradient: 'from-purple-500 to-pink-600'
    },
  ];

  return (
    <div className="overflow-hidden relative">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-adinos-green/10 to-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-96 right-20 w-96 h-96 bg-gradient-to-r from-adinos-navy/10 to-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Hero Section with Responsive Background */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Multi-layered Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-adinos-navy via-blue-900 to-slate-900"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-adinos-green/20 via-transparent to-blue-600/20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
        
        {/* Responsive Background - Video for Desktop, Image for Mobile */}
        <div className="absolute inset-0">
          {!isMobile ? (
            <>
              <video 
                autoPlay 
                muted 
                loop 
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              {/* Dark overlay for better text visibility */}
              <div className="absolute inset-0 bg-black/70"></div>
            </>
          ) : (
            <>
              <img 
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Industrial energy facility"
                className="w-full h-full object-cover"
              />
              {/* Dark overlay for better text visibility on mobile */}
              <div className="absolute inset-0 bg-black/75"></div>
            </>
          )}
        </div>

        {/* Animated Overlay Patterns */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-adinos-green/50 to-transparent animate-pulse"></div>
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-adinos-green/40 to-transparent animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          <div className="animate-[slide-in-up_1.5s_ease-out]">
            <h1 className="text-5xl md:text-8xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-white via-blue-100 to-adinos-green bg-clip-text text-transparent animate-gradient-x">
                Powering Progress,
              </span>
              <br />
              <span className="bg-gradient-to-r from-adinos-green via-emerald-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-x" style={{ animationDelay: '0.5s' }}>
                Sustaining the Planet
              </span>
            </h1>
          </div>
          
          <div className="animate-[slide-in-up_1.5s_ease-out_0.3s_both]">
            <p className="text-xl md:text-2xl mb-12 opacity-90 leading-relaxed max-w-4xl mx-auto">
              Smart energy, advanced chemicals, and sustainable systems — delivered globally, with purpose.
            </p>
          </div>
          
          <div className="animate-[slide-in-up_1.5s_ease-out_0.6s_both]">
            <Button 
              size="lg" 
              className="relative group bg-gradient-to-r from-adinos-green via-emerald-600 to-green-600 hover:from-emerald-600 hover:via-adinos-green hover:to-teal-600 text-white px-12 py-6 text-xl font-semibold rounded-full transition-all duration-700 hover:scale-110 hover:shadow-2xl transform hover:rotate-1 overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
              <span className="relative z-10">Discover Our Solutions</span>
              <ChevronRight className="ml-3 w-6 h-6 animate-bounce group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </div>
        </div>

        {/* Floating Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gradient-to-b from-adinos-green to-transparent rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Company Intro with Parallax */}
      <section 
        id="intro"
        data-animate
        className={`py-24 relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.intro ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/30"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-adinos-green/5 via-transparent to-adinos-navy/5"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl font-bold text-transparent bg-gradient-to-r from-adinos-navy via-blue-700 to-adinos-green bg-clip-text leading-tight">
                Leading the Future of Energy
              </h2>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p className="transform hover:scale-105 transition-transform duration-300 p-4 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50">
                  At Adinos, we deliver performance-driven, environmentally conscious solutions that power industries 
                  while protecting our planet. Our comprehensive portfolio spans renewable fuels, advanced lubricants, 
                  specialty chemicals, and technical consultancy services.
                </p>
                <p className="transform hover:scale-105 transition-transform duration-300 p-4 rounded-lg hover:bg-gradient-to-r hover:from-green-50 hover:to-blue-50">
                  With decades of expertise and a commitment to innovation, we bridge the gap between traditional 
                  energy solutions and tomorrow's sustainable technologies.
                </p>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-adinos-green to-blue-600 rounded-2xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
              <img 
                src="/lovable-uploads/3a979b47-58b8-42a4-9f10-7c0fc64c5ad3.png"
                alt="Adinos facility"
                className="relative rounded-2xl shadow-2xl w-full h-96 object-cover transform group-hover:scale-105 group-hover:rotate-1 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Solutions Section with Advanced Animations and Gradients */}
      <section 
        id="solutions"
        data-animate
        className={`py-32 relative overflow-hidden transition-all duration-1000 delay-200 transform ${
          isVisible.solutions ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        {/* Multi-layered Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-adinos-navy to-slate-800"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-adinos-green/15 via-purple-600/10 to-blue-600/15"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-purple-900/10"></div>
        
        {/* Animated Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-adinos-green/5 to-transparent animate-pulse"></div>
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-blue-500/5 to-transparent animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Animated Background Particles with Gradients */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-gradient-to-r from-adinos-green to-emerald-400 rounded-full animate-ping opacity-30" style={{ animationDelay: '0s' }}></div>
          <div className="absolute top-3/4 right-1/4 w-6 h-6 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-ping opacity-40" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-3/4 w-2 h-2 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full animate-ping opacity-50" style={{ animationDelay: '4s' }}></div>
          <div className="absolute bottom-1/4 left-1/2 w-3 h-3 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full animate-ping opacity-30" style={{ animationDelay: '6s' }}></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          {/* Enhanced Header with Gradient Text */}
          <div className="text-center mb-20 relative">
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-transparent via-adinos-green to-transparent animate-pulse"></div>
            
            <h2 className={`text-6xl md:text-7xl font-bold text-transparent bg-gradient-to-r from-white via-blue-200 via-purple-200 to-adinos-green bg-clip-text mb-8 leading-tight transform transition-all duration-1000 animate-gradient-x ${
              isVisible.solutions ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-10 opacity-0 scale-95'
            }`}>
              Our Solutions
            </h2>
            
            <div className="relative">
              <p className={`text-xl md:text-2xl text-transparent bg-gradient-to-r from-gray-300 via-blue-200 to-gray-300 bg-clip-text max-w-3xl mx-auto leading-relaxed transform transition-all duration-1000 delay-300 ${
                isVisible.solutions ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
              }`}>
                Comprehensive solutions tailored to your industry needs with cutting-edge technology
              </p>
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-transparent via-blue-400 via-purple-400 to-transparent animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>

          {/* Enhanced Solutions Grid with Gradient Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {solutions.map((solution, index) => (
              <div
                key={index}
                className={`group relative transform transition-all duration-1000 ${
                  isVisible.solutions ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-95'
                }`}
                style={{ transitionDelay: `${0.1 + index * 0.15}s` }}
              >
                {/* Floating Gradient Background Elements */}
                <div 
                  className={`absolute -inset-4 bg-gradient-to-r ${solution.gradient} opacity-20 rounded-3xl blur-xl group-hover:opacity-50 transition-all duration-700 animate-pulse`}
                  style={{ animationDelay: solution.delay }}
                ></div>
                
                {/* Main Card with Gradient Background */}
                <Card className={`relative overflow-hidden bg-gradient-to-br ${solution.cardGradient} backdrop-blur-xl border border-white/10 group-hover:border-white/30 shadow-2xl group-hover:shadow-3xl transition-all duration-700 transform group-hover:scale-110 group-hover:-translate-y-4 group-hover:rotate-1 cursor-pointer h-full`}>
                  {/* Animated Gradient Border */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${solution.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-lg`}></div>
                  
                  {/* Gradient Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-lg"></div>
                  
                  <CardContent className="p-8 text-center relative z-10 h-full flex flex-col justify-between">
                    {/* Icon Section with Enhanced Gradient Animation */}
                    <div className="relative mb-8">
                      <div className={`absolute inset-0 bg-gradient-to-r ${solution.gradient} rounded-full blur-2xl opacity-30 group-hover:opacity-70 group-hover:scale-125 transition-all duration-700`}></div>
                      <div className={`relative p-4 rounded-full bg-gradient-to-r ${solution.cardGradient} group-hover:from-white/20 group-hover:to-white/10 transition-all duration-500 border border-white/10 group-hover:border-white/30`}>
                        <solution.icon className="w-12 h-12 text-white mx-auto group-hover:scale-125 group-hover:rotate-12 transition-all duration-700" />
                      </div>
                      
                      {/* Orbiting Gradient Elements */}
                      <div className={`absolute top-0 right-0 w-3 h-3 bg-gradient-to-r ${solution.textGradient} rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-500`}></div>
                      <div className={`absolute bottom-0 left-0 w-2 h-2 bg-gradient-to-r ${solution.textGradient} rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-500`} style={{ animationDelay: '0.5s' }}></div>
                    </div>
                    
                    {/* Content Section with Gradient Text */}
                    <div className="space-y-4 flex-grow">
                      <h3 className={`text-2xl md:text-3xl font-semibold text-transparent bg-gradient-to-r ${solution.textGradient} bg-clip-text group-hover:scale-105 transition-all duration-500 transform`}>
                        {solution.title}
                      </h3>
                      <p className="text-black group-hover:text-gray-800 transition-all duration-500 leading-relaxed text-base group-hover:transform group-hover:translate-y-1">
                        {solution.description}
                      </p>
                    </div>
                    
                    {/* Gradient Hover Indicator */}
                    <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className={`w-full h-1 bg-gradient-to-r ${solution.textGradient} rounded-full`}></div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Floating Gradient Elements Around Card */}
                <div className={`absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-r from-adinos-green to-blue-400 rounded-full opacity-0 group-hover:opacity-70 group-hover:animate-bounce transition-all duration-500`}></div>
                <div className={`absolute -bottom-2 -left-2 w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-0 group-hover:opacity-60 group-hover:animate-bounce transition-all duration-500`} style={{ animationDelay: '0.2s' }}></div>
              </div>
            ))}
          </div>
          
          {/* Call to Action with Gradient Animation */}
          <div className={`text-center mt-16 transform transition-all duration-1000 delay-700 ${
            isVisible.solutions ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <Button 
              size="lg" 
              className="relative group bg-gradient-to-r from-adinos-green via-emerald-600 via-blue-500 to-purple-600 hover:from-emerald-600 hover:via-blue-500 hover:via-purple-500 hover:to-adinos-green text-white px-10 py-4 text-lg font-semibold rounded-full transition-all duration-700 hover:scale-110 hover:shadow-2xl transform hover:rotate-1 overflow-hidden animate-gradient-x"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-white/20 via-white/10 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
              <span className="relative z-10">Explore All Solutions</span>
              <ChevronRight className="ml-3 w-5 h-5 animate-bounce group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </div>
        </div>
      </section>

      {/* Global Sourcing with Enhanced Effects */}
      <section 
        id="sourcing"
        data-animate
        className={`py-24 relative overflow-hidden transition-all duration-1000 delay-300 transform ${
          isVisible.sourcing ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/50 to-green-50/30"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative group order-2 lg:order-1">
              <div className="absolute inset-0 bg-gradient-to-r from-adinos-navy to-adinos-green rounded-2xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
              <img 
                src="/lovable-uploads/6d7f4c96-4250-409c-ade1-47e0941ead7a.png"
                alt="Adinos fuel station"
                className="relative rounded-2xl shadow-2xl w-full h-96 object-cover transform group-hover:scale-105 group-hover:-rotate-1 transition-all duration-700"
              />
            </div>
            <div className="space-y-8 order-1 lg:order-2">
              <h2 className="text-5xl font-bold text-transparent bg-gradient-to-r from-adinos-navy via-blue-700 to-adinos-green bg-clip-text leading-tight">
                Global Sourcing Excellence
              </h2>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p className="transform hover:scale-105 transition-transform duration-300 p-4 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50">
                  We strategically deliver oil and chemical solutions by leveraging technical expertise, 
                  global partnerships, and innovative supply chain management.
                </p>
                <p className="transform hover:scale-105 transition-transform duration-300 p-4 rounded-lg hover:bg-gradient-to-r hover:from-green-50 hover:to-blue-50">
                  From sourcing raw materials to delivering finished products, we optimize every step 
                  of the process to provide cost-effective, sustainable solutions.
                </p>
              </div>
              <Button className="bg-gradient-to-r from-adinos-navy via-blue-700 to-indigo-800 hover:from-blue-800 hover:via-adinos-navy hover:to-purple-700 text-white px-8 py-4 text-lg hover:scale-110 hover:shadow-xl transition-all duration-500 transform hover:rotate-1">
                Learn More About Our Network
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability with Floating Cards */}
      <section 
        id="sustainability"
        data-animate
        className={`py-24 relative overflow-hidden transition-all duration-1000 delay-400 transform ${
          isVisible.sustainability ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-adinos-navy via-blue-900 to-emerald-900"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-adinos-green/20 via-transparent to-blue-600/20"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-transparent bg-gradient-to-r from-white via-green-200 to-emerald-400 bg-clip-text mb-6 leading-tight">
              Sustainability at Our Core
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Building a sustainable future through innovative solutions and responsible practices
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sustainability.map((item, index) => (
              <div 
                key={index}
                className={`group relative bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 border border-white/10 hover:border-white/30 transition-all duration-700 transform hover:scale-110 hover:-translate-y-4 animate-[slide-in-up_0.8s_ease-out] cursor-pointer`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-20 rounded-2xl transition-opacity duration-500`}></div>
                <div className="relative z-10 text-center text-white">
                  <div className="relative mb-6">
                    <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-full blur-xl opacity-30 group-hover:opacity-60 transition-opacity duration-500`}></div>
                    <item.icon className="relative w-16 h-16 mx-auto group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-green-300 group-hover:bg-clip-text transition-all duration-300">
                    {item.title}
                  </h3>
                  <p className="opacity-90 group-hover:opacity-100 transition-opacity duration-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CSR Initiative with Team Image */}
      <section 
        id="csr"
        data-animate
        className={`py-24 relative overflow-hidden transition-all duration-1000 delay-500 transform ${
          isVisible.csr ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white via-green-50/50 to-blue-50/30"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto text-center">
            <div className="mb-16 relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-adinos-green to-blue-600 rounded-2xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
              <img 
                src="/lovable-uploads/4db54b4f-a05f-4fd8-aa54-ac82617aecf6.png"
                alt="Adinos team"
                className="relative rounded-2xl shadow-2xl w-full h-80 object-cover transform group-hover:scale-105 group-hover:rotate-1 transition-all duration-700"
              />
            </div>
            
            <h2 className="text-5xl font-bold text-transparent bg-gradient-to-r from-adinos-navy via-blue-700 to-adinos-green bg-clip-text mb-8 leading-tight">
              Jeevanam Initiative
            </h2>
            <p className="text-xl text-gray-700 mb-16 max-w-4xl mx-auto leading-relaxed">
              Our commitment to Corporate Social Responsibility extends beyond business through our 
              Jeevanam initiative, focusing on creating positive impact in communities and environment.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Heart, title: 'Animal Rescue', desc: 'Supporting wildlife conservation and animal welfare programs in local communities.', gradient: 'from-pink-500 to-red-600' },
                { icon: Users, title: 'Community Care', desc: 'Empowering communities through education, healthcare, and sustainable development initiatives.', gradient: 'from-blue-500 to-purple-600' },
                { icon: Leaf, title: 'Greenery Projects', desc: 'Environmental restoration and green space development for healthier ecosystems.', gradient: 'from-green-500 to-emerald-600' }
              ].map((item, index) => (
                <div 
                  key={index}
                  className={`group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl border hover:border-adinos-green/20 transition-all duration-700 transform hover:scale-105 hover:-translate-y-2 animate-[slide-in-up_0.8s_ease-out]`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}></div>
                  <div className="relative z-10 text-center">
                    <div className="relative mb-6">
                      <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
                      <item.icon className="relative w-16 h-16 text-adinos-green mx-auto group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" />
                    </div>
                    <h3 className="text-2xl font-semibold text-adinos-navy mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-adinos-navy group-hover:to-adinos-green group-hover:bg-clip-text transition-all duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section with Gas Station Background */}
      <section className="relative py-32 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/af6f8ce4-bae0-40e4-9879-955e46d4b282.png"
            alt="Gas station at night"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30"></div>
        </div>

        {/* Animated Overlay Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-adinos-green/60 to-transparent animate-pulse"></div>
          <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-gradient-to-r from-adinos-green to-emerald-400 rounded-full animate-ping opacity-40" style={{ animationDelay: '0s' }}></div>
          <div className="absolute top-3/4 right-1/3 w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full animate-ping opacity-50" style={{ animationDelay: '3s' }}></div>
          <div className="absolute bottom-1/3 left-1/2 w-4 h-4 bg-gradient-to-r from-emerald-400 to-green-400 rounded-full animate-ping opacity-30" style={{ animationDelay: '6s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            {/* Header Section */}
            <div className="mb-12">
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-gradient-to-r from-adinos-green to-blue-500 rounded-full blur-2xl opacity-30 animate-pulse"></div>
                <Fuel className="relative w-16 h-16 mx-auto text-adinos-green animate-bounce" />
              </div>
              
              <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                <span className="bg-gradient-to-r from-white via-blue-200 to-adinos-green bg-clip-text text-transparent animate-gradient-x">
                  Ready to Transform
                </span>
                <br />
                <span className="bg-gradient-to-r from-adinos-green via-emerald-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-x" style={{ animationDelay: '0.5s' }}>
                  Your Energy Future?
                </span>
              </h2>
              
              <p className="text-xl md:text-2xl mb-12 opacity-90 leading-relaxed max-w-3xl mx-auto">
                Join thousands of businesses worldwide who trust Adinos for their energy and chemical solutions. 
                Let's build a sustainable tomorrow, together.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-16">
              <Button 
                size="lg" 
                className="group relative bg-gradient-to-r from-adinos-green via-emerald-600 to-green-600 hover:from-emerald-600 hover:via-adinos-green hover:to-teal-600 text-white px-12 py-6 text-xl font-semibold rounded-full transition-all duration-700 hover:scale-110 hover:shadow-2xl transform hover:rotate-1 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                <span className="relative z-10">Get Started Today</span>
                <ChevronRight className="ml-3 w-6 h-6 animate-bounce group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              
              <Button 
                size="lg" 
                variant="outline"
                className="group relative bg-white/10 backdrop-blur-sm border-2 border-white/30 hover:bg-white/20 hover:border-white/50 text-white px-12 py-6 text-xl font-semibold rounded-full transition-all duration-700 hover:scale-110 hover:shadow-2xl transform hover:-rotate-1 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                <Play className="mr-3 w-6 h-6 group-hover:scale-125 transition-transform duration-300" />
                <span className="relative z-10">Watch Our Story</span>
              </Button>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: '500+', label: 'Global Clients' },
                { number: '25+', label: 'Countries Served' },
                { number: '99.9%', label: 'Reliability Rate' },
                { number: '24/7', label: 'Support Available' }
              ].map((stat, index) => (
                <div 
                  key={index}
                  className={`group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/30 transition-all duration-500 hover:bg-white/10 transform hover:scale-105 animate-[slide-in-up_0.8s_ease-out]`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-adinos-green/20 to-blue-500/20 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500"></div>
                  <div className="relative z-10">
                    <div className="text-3xl md:text-4xl font-bold text-transparent bg-gradient-to-r from-white to-adinos-green bg-clip-text mb-2">
                      {stat.number}
                    </div>
                    <div className="text-sm md:text-base text-gray-300 group-hover:text-white transition-colors duration-300">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Gradient Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white via-white/80 to-transparent"></div>
      </section>
    </div>
  );
};

export default Home;
