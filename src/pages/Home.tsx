import React, { useEffect, useState } from 'react';
import { ChevronRight, Fuel, Wrench, Beaker, Droplet, Recycle, Globe, Zap, Lightbulb, Heart, ArrowRight, CheckCircle } from 'lucide-react';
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
      description: 'Advanced biofuels and high performance additives — engineered to reduce emissions, improve efficiency, and power cleaner energy.',
      link: '/our-solutions#fuel'
    },
    {
      icon: Wrench,
      title: 'Lubricant Solutions',
      description: 'High performance engine, transmission, and industrial lubricants that deliver durability, protection, and sustainability across applications.',
      link: '/our-solutions#lubricant'
    },
    {
      icon: Beaker,
      title: 'Industrial & Specialty Chemicals',
      description: 'From fuel and lubricant additives to critical petrochemical feedstocks, we supply the molecules that enhance performance and enable innovation.',
      link: '/our-solutions#chemicals'
    },
    {
      icon: Droplet,
      title: 'Petroleum Products',
      description: 'Premium base oils and blending components, sourced with technical expertise and delivered with consistent quality worldwide.',
      link: '/our-solutions#petroleum'
    },
  ];

  const sustainability = [
    {
      icon: Recycle,
      title: 'Circular Packaging',
      description: 'Through our Adinos "ReLoop program", we collect, refurbish, and reuse industrial drums and IBCs — turning packaging into purpose and reducing waste.'
    },
    {
      icon: Globe,
      title: 'Base Oil Recovery',
      description: 'We recycle and re-refine used base oils into valuable, high quality products, conserving resources and cutting carbon footprints.'
    },
    {
      icon: Zap,
      title: 'Cleaner Energy',
      description: 'Our biofuels and renewable fuel additives reduce emissions and power industries with cleaner, future ready energy solutions.'
    },
    {
      icon: Lightbulb,
      title: 'Relentless Innovation for Impact',
      description: 'From emissions reduction to efficiency breakthroughs, we relentlessly pursue technologies and processes that elevate global sustainability standards.'
    },
  ];

  const globalCapabilities = [
    'Fuels & Biofuels that cut emissions and drive efficiency',
    'Lubricants & Additives engineered for protection and performance',
    'Specialty Chemicals & Petrochemicals powering diverse industries',
    'Global sourcing strength delivering on time, every time'
  ];

  return (
    <div className="overflow-hidden relative">
      {/* Hero Section - Dramatic Full Screen */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
        {/* Background Video/Image */}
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
              </video>
              <div className="absolute inset-0 bg-gradient-hero"></div>
            </>
          ) : (
            <>
              <img 
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Industrial energy facility"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-hero"></div>
            </>
          )}
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-adinos-green/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-128 h-128 bg-adinos-blue/10 rounded-full blur-3xl animate-float-slow"></div>
        </div>

        <div className="relative z-10 text-center text-white px-6 max-w-7xl mx-auto">
          <div className="space-y-12">
            <div className="space-y-8">
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.85] tracking-tight">
                <span className="block bg-gradient-to-r from-white via-adinos-light-green to-white bg-clip-text text-transparent animate-gradient-x">
                  At Adinos,
                </span>
                <span className="block bg-gradient-to-r from-adinos-light-green via-white to-adinos-green bg-clip-text text-transparent animate-gradient-x">
                  Progress Meets Purpose
                </span>
              </h1>
              
              <div className="max-w-5xl mx-auto space-y-6">
                <p className="text-2xl md:text-3xl lg:text-4xl leading-relaxed font-light opacity-95">
                  We deliver sustainable solutions for the industries that shape our world.
                </p>
                <p className="text-xl md:text-2xl leading-relaxed font-light opacity-85">
                  From biofuels and advanced lubricants to specialty chemicals and circular recovery systems, every offering is crafted to balance high performance with environmental responsibility.
                </p>
              </div>
            </div>
            
            <Button 
              size="lg" 
              className="relative group bg-secondary hover:bg-secondary/90 text-secondary-foreground px-16 py-8 text-2xl font-semibold rounded-full shadow-glow hover:shadow-elegant transition-all duration-700 hover:scale-110 transform overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-4">
                Discover Our Solutions
                <ChevronRight className="w-8 h-8 group-hover:translate-x-2 transition-transform duration-300" />
              </span>
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-8 h-14 border-2 border-white/60 rounded-full flex justify-center p-2">
            <div className="w-2 h-4 bg-white rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Company Snapshot - Elegant Layout */}
      <section 
        id="intro"
        data-animate
        className={`py-32 relative bg-gradient-to-br from-slate-50 via-white to-blue-50/50 transition-all duration-1000 transform ${
          isVisible.intro ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <div className="space-y-8">
                <h2 className="text-6xl md:text-7xl font-bold bg-gradient-text-primary bg-clip-text text-transparent leading-tight">
                  Company Snapshot
                </h2>
                <div className="w-24 h-1 bg-gradient-secondary rounded-full"></div>
              </div>
              
              <div className="space-y-8 text-xl leading-relaxed text-gray-700">
                <p className="transform hover:scale-[1.02] transition-all duration-300 p-8 rounded-2xl hover:bg-gradient-to-r hover:from-blue-50/80 hover:to-green-50/80 hover:shadow-card">
                  With a global presence, in-house technical expertise, and our circular initiative — Adinos ReLoop — we go beyond product supply to build cleaner, smarter, and more resilient industrial ecosystems.
                </p>
                <p className="transform hover:scale-[1.02] transition-all duration-300 p-8 rounded-2xl hover:bg-gradient-to-r hover:from-green-50/80 hover:to-blue-50/80 hover:shadow-card font-medium text-2xl text-adinos-navy">
                  Because progress matters most when it respects the planet.
                </p>
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute -inset-8 bg-gradient-secondary rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-all duration-700"></div>
              <img 
                src="/lovable-uploads/3a979b47-58b8-42a4-9f10-7c0fc64c5ad3.png"
                alt="Adinos facility"
                className="relative rounded-3xl shadow-card w-full h-[500px] object-cover transform group-hover:scale-105 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section - Premium Design */}
      <section 
        id="solutions"
        data-animate
        className={`py-40 relative bg-gradient-dark overflow-hidden transition-all duration-1000 transform ${
          isVisible.solutions ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-88 h-88 bg-adinos-green/5 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-128 h-128 bg-adinos-blue/5 rounded-full blur-3xl animate-float-slow"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-24 space-y-8">
            <h2 className="text-7xl md:text-8xl font-bold text-white leading-tight">
              <span className="block">Solutions Driving</span>
              <span className="block bg-gradient-to-r from-adinos-green via-adinos-light-green to-white bg-clip-text text-transparent">
                the Future
              </span>
            </h2>
            
            <div className="max-w-5xl mx-auto space-y-6">
              <div className="w-32 h-1 bg-gradient-secondary rounded-full mx-auto"></div>
              <p className="text-2xl md:text-3xl text-white/90 leading-relaxed font-light">
                At Adinos, innovation meets global reach. We deliver advanced products and expertise that power industries forward — with purpose, precision, and sustainability.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {solutions.map((solution, index) => (
              <Card
                key={index}
                className={`group relative overflow-hidden bg-white/10 backdrop-blur-xl border border-white/20 hover:border-white/40 shadow-card hover:shadow-glow transition-all duration-700 transform hover:scale-105 hover:-translate-y-6 cursor-pointer rounded-3xl ${
                  isVisible.solutions ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 0.2}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-adinos-green/10 via-transparent to-adinos-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
                
                <CardContent className="p-12 relative z-10 space-y-8">
                  <div className="flex items-center gap-6">
                    <div className="p-6 bg-gradient-secondary rounded-2xl shadow-glow group-hover:scale-110 transition-transform duration-500">
                      <solution.icon className="w-12 h-12 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-white group-hover:text-adinos-light-green transition-colors duration-300">
                      {solution.title}
                    </h3>
                  </div>
                  
                  <p className="text-xl text-white/80 leading-relaxed group-hover:text-white transition-colors duration-300">
                    {solution.description}
                  </p>
                  
                  <Button 
                    variant="outline" 
                    className="border-white/30 text-white hover:bg-white hover:text-adinos-navy transition-all duration-300 rounded-xl px-8 py-6 text-lg font-medium group-hover:scale-105"
                  >
                    Explore Products
                    <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* One Roof Section - Comprehensive Layout */}
      <section 
        id="sourcing"
        data-animate
        className={`py-40 relative bg-gradient-to-br from-white via-slate-50 to-blue-50/30 transition-all duration-1000 transform ${
          isVisible.sourcing ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto space-y-20">
            <div className="text-center space-y-12">
              <h2 className="text-7xl md:text-8xl font-bold bg-gradient-text-primary bg-clip-text text-transparent leading-tight">
                One Roof. One Partner.
                <span className="block bg-gradient-to-r from-adinos-green to-adinos-blue bg-clip-text text-transparent">
                  Worldwide Reach.
                </span>
              </h2>
              
              <div className="space-y-8 max-w-4xl mx-auto">
                <div className="w-32 h-1 bg-gradient-secondary rounded-full mx-auto"></div>
                <p className="text-3xl text-gray-700 leading-relaxed font-light">
                  Adinos is more than a manufacturer — we're your complete solutions partner.
                </p>
                <p className="text-xl text-gray-600 leading-relaxed">
                  We design and produce advanced fuels, lubricants, and specialty chemicals. We source and supply petroleum products and high performance additives through a network that spans the globe.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h3 className="text-4xl font-bold text-adinos-navy mb-8">
                  Under one roof, you'll find everything you need:
                </h3>
                
                <div className="space-y-6">
                  {globalCapabilities.map((capability, index) => (
                    <div 
                      key={index}
                      className="flex items-start gap-6 p-6 rounded-2xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 hover:shadow-card transition-all duration-300 transform hover:scale-[1.02]"
                    >
                      <CheckCircle className="w-8 h-8 text-adinos-green flex-shrink-0 mt-1" />
                      <p className="text-xl text-gray-700 leading-relaxed font-medium">
                        {capability}
                      </p>
                    </div>
                  ))}
                </div>
                
                <div className="pt-8">
                  <p className="text-2xl font-bold text-adinos-navy leading-relaxed">
                    Wherever your operations are, whatever your scale —
                    <span className="block text-adinos-green mt-2">
                      Adinos delivers with precision, reliability, and a worldwide presence you can trust.
                    </span>
                  </p>
                </div>
              </div>
              
              <div className="relative group">
                <div className="absolute -inset-8 bg-gradient-secondary rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-all duration-700"></div>
                <img 
                  src="/lovable-uploads/4db54b4f-a05f-4fd8-aa54-ac82617aecf6.png"
                  alt="Global operations"
                  className="relative rounded-3xl shadow-card w-full h-[500px] object-cover transform group-hover:scale-105 transition-all duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Section - Impactful Design */}
      <section 
        id="sustainability"
        data-animate
        className={`py-40 relative bg-gradient-dark overflow-hidden transition-all duration-1000 transform ${
          isVisible.sustainability ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-24 space-y-12">
            <h2 className="text-7xl md:text-8xl font-bold text-white leading-tight">
              <span className="block">Sustainability</span>
              <span className="block bg-gradient-to-r from-adinos-green via-adinos-light-green to-white bg-clip-text text-transparent">
                at Our Core
              </span>
            </h2>
            
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="w-32 h-1 bg-gradient-secondary rounded-full mx-auto"></div>
              <p className="text-2xl md:text-3xl text-white/90 leading-relaxed font-light">
                Together with our customers, we drive innovation and responsible practices — building a cleaner, sustainable future.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-7xl mx-auto mb-20">
            {sustainability.map((item, index) => (
              <Card
                key={index}
                className={`group relative overflow-hidden bg-white/10 backdrop-blur-xl border border-white/20 hover:border-white/40 shadow-card hover:shadow-glow transition-all duration-700 transform hover:scale-105 hover:-translate-y-6 rounded-3xl ${
                  isVisible.sustainability ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 0.15}s` }}
              >
                <CardContent className="p-12 space-y-8">
                  <div className="flex items-center gap-6">
                    <div className="p-6 bg-gradient-secondary rounded-2xl shadow-glow group-hover:scale-110 transition-transform duration-500">
                      <item.icon className="w-12 h-12 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-white group-hover:text-adinos-light-green transition-colors duration-300">
                      {item.title}
                    </h3>
                  </div>
                  
                  <p className="text-xl text-white/80 leading-relaxed group-hover:text-white transition-colors duration-300">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button 
              size="lg" 
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-12 py-6 text-xl font-semibold rounded-full shadow-glow hover:shadow-elegant transition-all duration-500 hover:scale-110"
            >
              Discover Our Sustainability Initiatives
              <ArrowRight className="ml-4 w-6 h-6" />
            </Button>
          </div>
        </div>
      </section>

      {/* Jeevanam CSR Section - Heartfelt Design */}
      <section 
        id="csr"
        data-animate
        className={`py-40 relative bg-gradient-to-br from-amber-50 via-white to-orange-50/50 transition-all duration-1000 transform ${
          isVisible.csr ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto text-center space-y-16">
            <div className="space-y-12">
              <div className="flex items-center justify-center gap-6 mb-8">
                <Heart className="w-16 h-16 text-amber-500" />
                <h2 className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-amber-600 via-orange-500 to-amber-600 bg-clip-text text-transparent">
                  Jeevanam
                </h2>
              </div>
              
              <h3 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
                Dignity in Every Moment
              </h3>
              
              <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full mx-auto"></div>
            </div>

            <div className="max-w-5xl mx-auto space-y-10 text-xl md:text-2xl text-gray-700 leading-relaxed font-light">
              <p className="transform hover:scale-[1.02] transition-all duration-300 p-8 rounded-2xl hover:bg-gradient-to-r hover:from-amber-50/80 hover:to-orange-50/80 hover:shadow-card">
                At Adinos, responsibility is not something we speak about — it's something we live quietly every day.
              </p>
              
              <p className="transform hover:scale-[1.02] transition-all duration-300 p-8 rounded-2xl hover:bg-gradient-to-r hover:from-orange-50/80 hover:to-amber-50/80 hover:shadow-card">
                Jeevanam is our way of being present where presence matters most: standing beside people in moments of hardship, staying close to animals in distress, nurturing green spaces that give life back to the earth, and honouring those who leave this world with no one else to remember them.
              </p>
              
              <p className="transform hover:scale-[1.02] transition-all duration-300 p-8 rounded-2xl hover:bg-gradient-to-r hover:from-amber-50/80 hover:to-orange-50/80 hover:shadow-card font-medium text-2xl text-amber-700">
                It is not an initiative we run; it is a part of who we are.
              </p>
              
              <p className="transform hover:scale-[1.02] transition-all duration-300 p-8 rounded-2xl hover:bg-gradient-to-r hover:from-orange-50/80 hover:to-amber-50/80 hover:shadow-card">
                Each act, however small, carries with it a belief that kindness can restore dignity and that compassion can heal wounds that are unseen.
              </p>
              
              <p className="transform hover:scale-[1.02] transition-all duration-300 p-8 rounded-2xl hover:bg-gradient-to-r hover:from-amber-50/80 hover:to-orange-50/80 hover:shadow-card text-3xl font-bold text-gray-800">
                Through Jeevanam, we remind ourselves every day that business is not only about progress, but about humanity.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;