import React, { useEffect, useState } from 'react';
import { Target, Eye, Award, Recycle, Shield, Cog, Settings, Lightbulb, Globe, Flame, CheckCircle, Factory, Beaker, Leaf, Users, ArrowRight, Sparkles, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';

// Enhanced Floating Particles Component
const FloatingParticles = () => {
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    size: Math.random() * 6 + 3,
    initialX: Math.random() * 100,
    initialY: Math.random() * 100,
    duration: Math.random() * 25 + 20,
    delay: Math.random() * 5,
    opacity: Math.random() * 0.4 + 0.1,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-gradient-to-r from-blue-500/20 to-green-500/20 backdrop-blur-sm"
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
        className="absolute w-96 h-96 bg-gradient-to-r from-blue-500/8 to-green-500/8 rounded-full blur-3xl transition-all duration-1000 ease-out"
        style={{
          left: `${mousePosition.x - 12}%`,
          top: `${mousePosition.y - 12}%`,
          transform: 'translate(-50%, -50%)',
        }}
      />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-blue-500/5 to-purple-500/5 blur-2xl animate-[morph_20s_ease-in-out_infinite]" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-green-500/5 to-emerald-500/5 blur-2xl animate-[morph_25s_ease-in-out_infinite]" style={{ animationDelay: '5s' }} />
    </div>
  );
};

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
      gradient: 'from-blue-600 to-indigo-600',
      image: '/lovable-uploads/3a979b47-58b8-42a4-9f10-7c0fc64c5ad3.png'
    },
    {
      icon: Leaf,
      title: 'Sustainability at the Core',
      description: 'Environmental responsibility drives every decision, creating solutions that protect our planet for future generations.',
      gradient: 'from-green-600 to-emerald-600',
      image: '/lovable-uploads/96d5f7d7-7248-4059-9273-6c986e077ed6.png'
    },
    {
      icon: Cog,
      title: 'Excellence in Execution',
      description: 'Delivering world-class quality and precision in manufacturing, sourcing, and service across all operations.',
      gradient: 'from-purple-600 to-violet-600',
      image: '/lovable-uploads/0e9a83b4-0434-4e25-97aa-3831fef61001.png'
    }
  ];

  const whyChooseUs = [
    {
      icon: Factory,
      title: 'Everything Under One Roof',
      description: 'From manufacturing to global sourcing and supply.',
      image: '/lovable-uploads/78a21ab5-c4d8-4ba0-950a-a9bd77b3ba77.png'
    },
    {
      icon: Award,
      title: 'World Class Standards',
      description: 'API, ISO, ASTM, and leading global benchmarks.',
      image: '/lovable-uploads/90a1eba5-ab1e-43a0-96ff-32c714c71ee0.png'
    },
    {
      icon: Recycle,
      title: 'Sustainability at Heart',
      description: 'Circular practices, recycling, and clean energy focus.',
      image: '/lovable-uploads/af6f8ce4-bae0-40e4-9879-955e46d4b282.png'
    }
  ];

  return (
    <div className="overflow-hidden relative">
      {/* Enhanced Background Systems */}
      <FloatingParticles />
      <InteractiveBackground />
      
      {/* Enhanced Animated Background Elements */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-full blur-3xl animate-[float-large_22s_ease-in-out_infinite]" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-96 right-20 w-96 h-96 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-full blur-3xl animate-[float-large_28s_ease-in-out_infinite]" style={{ animationDelay: '3s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-gradient-to-r from-purple-500/10 to-violet-500/10 rounded-full blur-3xl animate-[float-large_25s_ease-in-out_infinite]" style={{ animationDelay: '6s' }}></div>
      </div>
      {/* Hero Section - Diagonal Split Layout */}
      <section className="relative min-h-screen">
        <div className="absolute inset-0 bg-gradient-to-br from-adinos-navy via-blue-900 to-slate-800"></div>
        
        {/* Diagonal Split Design */}
        <div className="relative h-screen flex">
          {/* Left Content Side */}
          <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:pl-8 lg:pr-20 relative z-10">
            <div className="max-w-xl text-white">
              <div className="mb-8">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 mb-6">
                  <Factory className="w-5 h-5 text-adinos-green" />
                  <span className="text-sm font-medium">About Adinos</span>
                </div>
                
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight">
                  <span className="bg-gradient-to-r from-white to-adinos-green bg-clip-text text-transparent">
                    Molecules in
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-adinos-green to-cyan-400 bg-clip-text text-transparent">
                    Momentum
                  </span>
                </h1>
                
                <h2 className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl mb-8 text-gray-300">
                  Powering Industry with Purpose
                </h2>
                
                <p className="text-sm sm:text-base md:text-lg leading-relaxed mb-8 text-gray-300 text-justify">
                  Adinos was born from a simple belief: industry can grow without compromising the planet.
                  What began as a trusted name in global trading has transformed into a new age manufacturer, shaping the future of fuels, lubricants, and specialty chemicals with sustainability at the heart of every step.
                </p>
                
                <Button className="bg-adinos-green hover:bg-emerald-600 text-white px-8 py-3 rounded-full">
                  Our Story <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
          
          {/* Right Image Side - Enlarged to fill half template */}
          <div className="hidden lg:block w-1/2 relative z-10">
            <img
              src="/lovable-uploads/c6d588bc-b7e2-4190-b7dd-d30837c19365.png"
              alt="Adinos team members holding a globe representing our global reach"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Story Section - Alternating Image & Text Layout */}
      <section 
        id="story"
        data-animate
        className={`py-20 bg-white transition-all duration-1000 transform ${
          isVisible.story ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          {/* First Story Block */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <img 
                  src="/lovable-uploads/0e9a83b4-0434-4e25-97aa-3831fef61001.png"
                  alt="World class standards"
                  className="rounded-3xl shadow-2xl w-full h-96 object-cover"
                />
                <div className="absolute -bottom-6 -right-6 bg-adinos-green text-white p-6 rounded-2xl shadow-xl">
                  <Award className="w-8 h-8 mb-2" />
                  <p className="font-semibold text-sm">World Class Standards</p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="bg-gradient-to-br from-blue-50 to-green-50 p-8 rounded-3xl">
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-adinos-navy mb-6">Excellence Through Innovation</h2>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Our processes are built on world class standards — <span className="font-semibold text-adinos-green">API, ISO, ASTM</span>, 
                  and leading European benchmarks — ensuring every solution we deliver meets the highest levels of safety, 
                  quality, and performance.
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-adinos-green rounded-full"></div>
                  <span className="text-adinos-green font-semibold">Certified Excellence</span>
                </div>
              </div>
            </div>
          </div>

          {/* Second Story Block */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <div className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-3xl">
                <h3 className="text-3xl font-bold text-adinos-navy mb-6">Sustainable Innovation</h3>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  We focus on fuel efficiency, renewable energy, and circular production, creating innovations 
                  that not only drive progress but also protect resources for generations to come.
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span className="text-green-600 font-semibold">Circular Economy</span>
                </div>
              </div>
            </div>
            <div>
              <div className="relative">
                <img 
                  src="/lovable-uploads/96d5f7d7-7248-4059-9273-6c986e077ed6.png"
                  alt="Sustainable practices"
                  className="rounded-3xl shadow-2xl w-full h-96 object-cover"
                />
                <div className="absolute -bottom-6 -left-6 bg-green-600 text-white p-6 rounded-2xl shadow-xl">
                  <Leaf className="w-8 h-8 mb-2" />
                  <p className="font-semibold text-sm">Green Future</p>
                </div>
              </div>
            </div>
          </div>

          {/* Third Story Block */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <img 
                  src="/lovable-uploads/78a21ab5-c4d8-4ba0-950a-a9bd77b3ba77.png"
                  alt="Make in India facility"
                  className="rounded-3xl shadow-2xl w-full h-96 object-cover"
                />
                <div className="absolute -bottom-6 -right-6 bg-orange-600 text-white p-6 rounded-2xl shadow-xl">
                  <Globe className="w-8 h-8 mb-2" />
                  <p className="font-semibold text-sm">Make in India</p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="bg-gradient-to-br from-orange-50 to-red-50 p-8 rounded-3xl">
                <h3 className="text-3xl font-bold text-adinos-navy mb-6">Building the Future</h3>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  With a state-of-the-art R&D and green manufacturing facility under the <span className="font-semibold text-orange-600">Make in India</span> 
                  initiative, Adinos stands today as more than a supplier — we are a partner in building a cleaner, smarter future.
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  <span className="text-orange-600 font-semibold">Future Ready</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission - Full Width Background Layout */}
      <section 
        id="vision"
        data-animate
        className={`py-20 relative overflow-hidden transition-all duration-1000 delay-200 transform ${
          isVisible.vision ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/af6f8ce4-bae0-40e4-9879-955e46d4b282.png"
            alt="Vision background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-adinos-navy/90 via-blue-900/80 to-adinos-navy/90"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">Our Direction</h2>
            <div className="w-24 h-1 bg-adinos-green mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Vision */}
            <div className="relative">
              <div className="absolute inset-0 bg-white/5 backdrop-blur-sm rounded-3xl"></div>
              <div className="relative p-10 text-center">
                <div className="mb-8">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Globe className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">🌍 Vision</h3>
                  <div className="w-16 h-1 bg-blue-400 mx-auto"></div>
                </div>
                <p className="text-xl text-gray-200 leading-relaxed">
                  To redefine how industries power progress — leading a new era of cleaner energy, 
                  smarter chemistry, and sustainable innovation that shapes a better world.
                </p>
              </div>
            </div>

            {/* Mission */}
            <div className="relative">
              <div className="absolute inset-0 bg-white/5 backdrop-blur-sm rounded-3xl"></div>
              <div className="relative p-10 text-center">
                <div className="mb-8">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Target className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-2">🚀 Mission</h3>
                  <div className="w-16 h-1 bg-green-400 mx-auto"></div>
                </div>
                <p className="text-xl text-gray-200 leading-relaxed">
                  To manufacture, source, and deliver next generation fuels, lubricants, and specialty chemicals 
                  with global expertise and uncompromising responsibility.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

{/* Core Values - Clean Grid Layout */}
      <section 
        id="values"
        data-animate
        className={`py-20 bg-gray-50 transition-all duration-1000 delay-300 transform ${
          isVisible.values ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-adinos-navy mb-4">🔷 Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These six principles guide how we think, act, and grow — across every molecule we move and every market we serve.
            </p>
          </div>

          {/* 6 Core Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Integrity */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-2">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-adinos-navy mb-4">🛡️ Integrity That Endures</h3>
                <p className="text-gray-600 leading-relaxed">
                  Building trust through honest, transparent, and ethical practices in every partnership and transaction.
                </p>
              </div>
            </div>

            {/* Sustainability */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-2">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Leaf className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-adinos-navy mb-4">🌱 Sustainability at the Core</h3>
                <p className="text-gray-600 leading-relaxed">
                  Environmental responsibility drives every decision, creating solutions that protect our planet for future generations.
                </p>
              </div>
            </div>

            {/* Excellence */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-2">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-violet-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Settings className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-adinos-navy mb-4">⚙️ Excellence in Execution</h3>
                <p className="text-gray-600 leading-relaxed">
                  Delivering world-class quality and precision in manufacturing, sourcing, and service across all operations.
                </p>
              </div>
            </div>

            {/* Innovation */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-2">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Lightbulb className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-adinos-navy mb-4">💡 Innovation That Matters</h3>
                <p className="text-gray-600 leading-relaxed">
                  Pioneering breakthrough technologies and processes that solve real-world challenges and drive industry progress.
                </p>
              </div>
            </div>

            {/* HSE Culture */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-2">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-adinos-navy mb-4">🧯 Uncompromising HSE Culture</h3>
                <p className="text-gray-600 leading-relaxed">
                  Health, Safety, and Environment are non-negotiable priorities embedded in every aspect of our operations.
                </p>
              </div>
            </div>

            {/* World-Class Thinking */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-2">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-adinos-navy mb-4">🌍 World-Class Thinking</h3>
                <p className="text-gray-600 leading-relaxed">
                  Global standards and expertise combined with local understanding and seamless service delivery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Clean Grid Layout */}
      <section 
        id="why"
        data-animate
        className={`py-20 bg-white transition-all duration-1000 delay-400 transform ${
          isVisible.why ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-adinos-navy mb-4">✨ Why Choose Us</h2>
            <p className="text-xl text-gray-600">Experience the Adinos advantage across every aspect of our service</p>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
              { icon: Factory, title: 'Everything Under One Roof', desc: 'From manufacturing to global sourcing and supply.' },
              { icon: Award, title: 'World Class Standards', desc: 'API, ISO, ASTM, and leading global benchmarks.' },
              { icon: Recycle, title: 'Sustainability at Heart', desc: 'Circular practices, recycling, and clean energy focus.' },
              { icon: Beaker, title: 'Technical Expertise', desc: 'Decades of know-how and on-site training support.' },
              { icon: Globe, title: 'Global Reach, Local Commitment', desc: 'Seamless supply chain with a personal touch.' },
              { icon: Lightbulb, title: 'Innovation That Delivers', desc: 'Next generation solutions designed for performance and purpose.' }
            ].map((item, index) => (
              <div key={index} className="group bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-adinos-green/20">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-r from-adinos-green to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                </div>
                <h3 className="text-xl font-bold text-adinos-navy mb-3 group-hover:text-adinos-green transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications - Compact Layout */}
      <section 
        id="certifications"
        data-animate
        className={`py-16 bg-gradient-to-r from-adinos-navy to-blue-900 transition-all duration-1000 delay-500 transform ${
          isVisible.certifications ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-2">Certified for Excellence.</h2>
            <h3 className="text-2xl font-semibold text-adinos-green">Committed to Standards.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { title: 'ISO 9001:2015', desc: 'Quality Management System', icon: Award, color: 'text-yellow-400' },
              { title: 'ISO 14001:2015', desc: 'Environmental Management System', icon: Leaf, color: 'text-green-400' },
              { title: 'ISO 45001:2018', desc: 'Occupational Health & Safety Management System', icon: Shield, color: 'text-blue-400' },
              { title: 'ISO 22000:2018', desc: 'Food Safety Management System', icon: CheckCircle, color: 'text-emerald-400' }
            ].map((cert, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 group text-center">
                <div className={`w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <cert.icon className={`w-8 h-8 ${cert.color}`} />
                </div>
                <h4 className="font-bold text-white text-lg mb-2">✔ {cert.title}</h4>
                <p className="text-gray-300 text-sm leading-relaxed">{cert.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;