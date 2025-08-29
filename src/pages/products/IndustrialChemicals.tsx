import React, { useEffect, useState } from 'react';
import { Beaker, ArrowLeft, TestTube, Shield, Zap, ChevronRight, Globe, Droplets, Factory, Recycle, Award, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';

interface VisibilityState {
  applications: boolean;
  products: boolean;
  sustainability: boolean;
}

const IndustrialChemicals = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    applications: false,
    products: false,
    sustainability: false,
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

  const applications = [
    {
      image: '/lovable-uploads/1cba356f-dbbc-4ba1-bf40-daf6989d160c.png',
      title: 'Formulation of Lubricants',
      description: 'Engine oils, hydraulic fluids, greases, and transmission oils',
      gradient: 'from-blue-600 to-indigo-600'
    },
    {
      image: '/lovable-uploads/91641a62-da20-4344-804b-8eefd93c2d87.png',
      title: 'Fuel Optimization', 
      description: 'Additives for stability, detergency, cold flow, and corrosion protection',
      gradient: 'from-green-600 to-emerald-600'
    },
    {
      image: '/lovable-uploads/46e23b2c-d182-4d3e-a990-98a8a18b7d87.png',
      title: 'Process Fluids',
      description: 'Inputs for metalworking, manufacturing, and high-performance operations',
      gradient: 'from-purple-600 to-violet-600'
    },
    {
      image: '/lovable-uploads/1bdcf0f9-403f-40bb-a070-b2d32def1d9e.png',
      title: 'OEM & Industrial Systems',
      description: 'Tailored solutions for demanding operational environments',
      gradient: 'from-orange-600 to-red-600'
    }
  ];

  const products = [
    {
      name: 'Viscora',
      type: 'VI Improver (OCP-based)',
      benefits: 'Enhances viscosity-temperature performance for multi-grade lubricants',
      category: 'Viscosity Index Improvers'
    },
    {
      name: 'Viscotec',
      type: 'VI Improver (PMA-based)',
      benefits: 'Offers shear stability and cold flow performance under extreme conditions',
      category: 'Viscosity Index Improvers'
    },
    {
      name: 'LABSA',
      type: 'Detergent / Surfactant',
      benefits: 'Maintains system cleanliness and improves emulsification in formulations',
      category: 'Detergents & Surfactants'
    },
    {
      name: 'Antioxidant Series',
      type: 'Fuel & Lube Stabilizers',
      benefits: 'Prevents oxidation, extends fluid life, and resists sludge formation',
      category: 'Stabilizers'
    },
    {
      name: 'PourFlow',
      type: 'Pour Point Depressant (PPD)',
      benefits: 'Enables smooth flow at low temperatures; critical for winter-grade formulations',
      category: 'Flow Improvers'
    },
    {
      name: 'TBNmax',
      type: 'TBN Booster',
      benefits: 'Reinforces base number in engine oils; prolongs oil drain intervals',
      category: 'Performance Boosters'
    },
    {
      name: 'CorroShield',
      type: 'Corrosion Inhibitor',
      benefits: 'Protects metal components in fuel, oil, and storage systems',
      category: 'Protection Additives'
    },
    {
      name: 'Foam-X',
      type: 'Defoamer',
      benefits: 'Eliminates foam in lubricants and hydraulics; ensures consistent performance',
      category: 'Performance Additives'
    },
    {
      name: 'MetalBlock',
      type: 'Metal Deactivator',
      benefits: 'Inhibits catalytic oxidation by neutralizing reactive metals',
      category: 'Protection Additives'
    },
    {
      name: 'FricShield',
      type: 'Anti-wear Additive',
      benefits: 'Minimizes friction and wear; extends component life under high load',
      category: 'Protection Additives'
    },
    {
      name: 'DetroClean',
      type: 'Deposit Control Agent',
      benefits: 'Prevents deposit and varnish formation in high-performance diesel applications',
      category: 'Cleaning Agents'
    },
    {
      name: 'SealSaver',
      type: 'Seal Conditioner',
      benefits: 'Maintains elasticity and longevity of seals and gaskets in mechanical systems',
      category: 'System Protection'
    }
  ];

  const reasons = [
    {
      icon: '🏆',
      title: 'International Standards',
      description: 'API, ASTM, and ISO certified formulations with proven performance across global markets'
    },
    {
      icon: '🔬',
      title: 'Technical Excellence',
      description: 'Advanced chemistry expertise with custom blending and solution design capabilities'
    },
    {
      icon: '🌱',
      title: 'Sustainable Innovation',
      description: 'Environmentally responsible additives supporting performance and operational longevity'
    }
  ];

  const featuredProducts = [
    {
      name: 'Viscora Series',
      type: 'Viscosity Index Improvers',
      description: 'OCP-based VI improvers enhancing viscosity-temperature performance for multi-grade lubricants',
      icon: '⚙️',
      benefits: ['Enhanced Performance', 'Temperature Stability', 'Multi-Grade Compatibility']
    },
    {
      name: 'Antioxidant Suite',
      type: 'Fuel & Lube Stabilizers',
      description: 'Advanced oxidation prevention systems extending fluid life and resisting sludge formation',
      icon: '🛡️',
      benefits: ['Extended Life', 'Oxidation Resistance', 'Sludge Prevention']
    },
    {
      name: 'CorroShield Pro',
      type: 'Protection Additives',
      description: 'Comprehensive corrosion inhibition for fuel, oil, and storage systems with metal protection',
      icon: '🔒',
      benefits: ['Corrosion Protection', 'Metal Safety', 'System Integrity']
    },
    {
      name: 'FricShield Advanced',
      type: 'Anti-wear Technology',
      description: 'Next-generation friction modifiers minimizing wear and extending component life under extreme loads',
      icon: '⚡',
      benefits: ['Wear Reduction', 'Extended Life', 'High Load Performance']
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section with Banner Image */}
      <section className="relative min-h-screen">
        {/* Banner Image Background */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/52b9cacc-7cd0-42de-96b1-7ee0cdd70c69.png"
            alt="Industrial & Specialty Chemicals Banner"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Back to Products Button - Top Left of Banner */}
        <div className="absolute top-6 left-6 z-20">
          <Button 
            onClick={() => navigate('/products')}
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-black backdrop-blur-md bg-black/50 transition-all duration-300 font-semibold shadow-lg"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Products
          </Button>
        </div>
        
        {/* Floating Animation Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-10 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-xl animate-float"></div>
          <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/3 w-20 h-20 bg-gradient-to-r from-emerald-400/20 to-blue-400/20 rounded-full blur-lg animate-float" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="relative h-screen flex items-center justify-center z-10">
          <div className="max-w-4xl mx-auto text-center px-4">
            <div className="animate-fade-in">
              {/* Card Container */}
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-white/20">
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8 leading-tight">
                  <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 bg-clip-text text-transparent">
                    Industrial Chemicals
                  </span>
                </h1>
                
                <h2 className="text-xl md:text-3xl lg:text-4xl font-semibold text-adinos-navy">
                  Advanced Additives for Performance & Reliability
                </h2>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Description Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-gray-100 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-2xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gradient-to-r from-green-400/15 to-emerald-400/15 rounded-full blur-xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            {/* Decorative top element */}
            <div className="flex justify-center items-center gap-3 mb-8">
              <div className="w-12 h-0.5 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full"></div>
              <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full animate-pulse"></div>
              <div className="w-12 h-0.5 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full"></div>
            </div>
            
            {/* Enhanced text container */}
            <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl border border-gray-200/50 group hover:shadow-2xl transition-all duration-700">
              {/* Inner decorative elements */}
              <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-purple-100/50 to-pink-100/50 rounded-full -translate-x-10 -translate-y-10 group-hover:scale-125 transition-transform duration-700"></div>
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-100/50 to-cyan-100/50 rounded-full translate-x-12 translate-y-12 group-hover:scale-110 transition-transform duration-700"></div>
              
              <div className="relative z-10">
                <p className="text-lg md:text-xl lg:text-2xl text-gray-700 leading-relaxed font-medium mb-6">
                  Engineered and supplied high-performance specialty additives that deliver tangible benefits across fuels, lubricants, and industrial fluids.
                </p>
                
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  Meeting and exceeding international standards for enhanced efficiency, protection, and sustainability. Whether you're blending engine oils, stabilizing fuels, or optimizing process fluids, <span className="text-adinos-navy font-bold">Adinos</span> delivers cutting-edge chemistry you can trust.
                </p>
              </div>
            </div>
            
            {/* Decorative bottom element */}
            <div className="flex justify-center items-center gap-3 mt-8">
              <div className="w-8 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full"></div>
              <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full"></div>
              <div className="w-8 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Section 1 */}
      <section className="py-20 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-64 h-64 border border-blue-300 rounded-full"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 border border-purple-300 rounded-full"></div>
          <div className="absolute top-1/2 left-1/2 w-32 h-32 border border-cyan-300 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-20 w-20 h-20 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-xl animate-float"></div>
          <div className="absolute bottom-1/3 right-20 w-32 h-32 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-gradient-to-r from-emerald-400/20 to-blue-400/20 rounded-full blur-lg animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 border border-white/40 shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-lg font-semibold text-adinos-green uppercase tracking-wide">Advanced Chemistry</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-bold text-adinos-navy mb-8 leading-tight">
                  <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">🌟 Elevating Performance</span>
                  <br />Through Advanced Chemistry
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  At Adinos, we engineer and supply high-performance specialty additives that deliver tangible benefits across fuels, lubricants, and industrial fluids.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  Whether you're blending engine oils, stabilizing fuels, or optimizing process fluids, Adinos delivers cutting-edge chemistry you can trust.
                </p>
                
                {/* Feature Pills */}
                <div className="flex flex-wrap gap-3">
                  <div className="bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
                    International Standards
                  </div>
                  <div className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium">
                    Enhanced Efficiency
                  </div>
                  <div className="bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium">
                    Sustainability
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative group">
                <img 
                  src="/lovable-uploads/d986bf28-5397-4cb4-8a16-2142d19589cf.png"
                  alt="Research scientist working in laboratory"
                  className="w-full h-auto rounded-3xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-30 blur-xl group-hover:opacity-50 transition-opacity duration-500"></div>
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-30 blur-xl group-hover:opacity-50 transition-opacity duration-500"></div>
                
                {/* Floating Stats */}
                <div className="absolute top-8 -left-4 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/50 animate-float">
                  <div className="text-2xl font-bold text-blue-600">99.9%</div>
                  <div className="text-sm text-gray-600">Purity</div>
                </div>
                
                <div className="absolute bottom-8 -right-4 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/50 animate-float" style={{ animationDelay: '1s' }}>
                  <div className="text-2xl font-bold text-purple-600">ISO</div>
                  <div className="text-sm text-gray-600">Certified</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Section 2 */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 relative overflow-hidden">
        {/* Animated Background Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-ping" style={{ animationDelay: '0s' }}></div>
            <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-purple-400 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
            <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-cyan-400 rounded-full animate-ping" style={{ animationDelay: '2s' }}></div>
            <div className="absolute bottom-1/3 right-1/4 w-1.5 h-1.5 bg-indigo-400 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
          </div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
              <img 
                src="/lovable-uploads/99004063-64a6-43bf-8a29-004881bc3e76.png"
                alt="Chemical manufacturing process with white powder production"
                className="relative w-full h-auto rounded-3xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
              />
              
              {/* Production Stats Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                <div className="p-8 text-white">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold">24/7</div>
                      <div className="text-sm opacity-90">Production</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">100+</div>
                      <div className="text-sm opacity-90">Products</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 border border-white/50 shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                    <Factory className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-lg font-semibold text-adinos-green uppercase tracking-wide">Production Excellence</span>
                </div>
                <h3 className="text-3xl lg:text-4xl font-bold text-adinos-navy mb-6 leading-tight">
                  <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">World-Class</span>
                  <br />Production & Quality
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Our modern facilities combine advanced technology with stringent quality control to produce specialty chemicals that meet the highest international standards.
                </p>
                
                {/* Quality Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-indigo-50 rounded-2xl p-4 border border-indigo-100">
                    <div className="flex items-center gap-2 mb-2">
                      <Award className="w-5 h-5 text-indigo-600" />
                      <span className="text-indigo-900 font-semibold">Quality</span>
                    </div>
                    <div className="text-sm text-indigo-700">ISO 9001:2015</div>
                  </div>
                  <div className="bg-purple-50 rounded-2xl p-4 border border-purple-100">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="w-5 h-5 text-purple-600" />
                      <span className="text-purple-900 font-semibold">Safety</span>
                    </div>
                    <div className="text-sm text-purple-700">Zero Incidents</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section 
        id="applications"
        data-animate
        className={`py-20 bg-gradient-to-br from-white via-purple-50/30 to-blue-50/30 relative overflow-hidden transition-all duration-1000 delay-300 transform ${
          isVisible.applications ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        {/* Animated Background Grid */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(99, 102, 241, 0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        {/* Floating Molecular Structures */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-20 w-4 h-4 bg-blue-400/30 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="absolute top-40 right-32 w-3 h-3 bg-purple-400/30 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute bottom-32 left-40 w-5 h-5 bg-cyan-400/30 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-20 right-20 w-2 h-2 bg-indigo-400/30 rounded-full animate-bounce" style={{ animationDelay: '1.5s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-adinos-navy mb-6">
              <span className="bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">🔬 Applications</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto animate-pulse"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {applications.map((app, index) => (
              <div key={index} className="group bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/40 hover:border-white/60 hover:-translate-y-2 relative overflow-hidden">
                {/* Background Gradient Animation */}
                <div className={`absolute inset-0 bg-gradient-to-r ${app.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`}></div>
                
                <div className="w-full h-48 mb-6 rounded-2xl overflow-hidden relative group-hover:scale-105 transition-all duration-500">
                  <img 
                    src={app.image} 
                    alt={app.title}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${app.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-500`}></div>
                </div>
                
                <h3 className="text-xl font-bold text-adinos-navy mb-4 relative z-10 group-hover:text-purple-700 transition-colors duration-300">{app.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm relative z-10 group-hover:text-gray-700 transition-colors duration-300">{app.description}</p>
                
                {/* Hover Effect Arrow */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                  <ChevronRight className="w-5 h-5 text-purple-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Product Portfolio Section */}
      <section 
        id="products"
        data-animate
        className={`py-20 bg-gradient-to-br from-gray-50 via-white to-indigo-50/30 relative overflow-hidden transition-all duration-1000 delay-200 transform ${
          isVisible.products ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-indigo-100/50 to-transparent rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-purple-100/50 to-transparent rounded-full transform -translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-adinos-navy mb-6">
              <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">Key Product Portfolio</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto animate-pulse"></div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-indigo-100">
                    <th className="text-left py-4 px-6 text-lg font-bold text-adinos-navy">Product</th>
                    <th className="text-left py-4 px-6 text-lg font-bold text-adinos-navy">Type</th>
                    <th className="text-left py-4 px-6 text-lg font-bold text-adinos-navy">Key Benefits</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100 hover:bg-indigo-50/50 transition-colors duration-300">
                    <td className="py-4 px-6 font-semibold text-adinos-navy">Viscora</td>
                    <td className="py-4 px-6 text-gray-700">VI Improver (OCP-based)</td>
                    <td className="py-4 px-6 text-gray-600">Enhances viscosity-temperature performance for multi-grade lubricants</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-indigo-50/50 transition-colors duration-300">
                    <td className="py-4 px-6 font-semibold text-adinos-navy">Viscotec</td>
                    <td className="py-4 px-6 text-gray-700">VI Improver (PMA-based)</td>
                    <td className="py-4 px-6 text-gray-600">Offers shear stability and cold flow performance under extreme conditions</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-indigo-50/50 transition-colors duration-300">
                    <td className="py-4 px-6 font-semibold text-adinos-navy">LABSA</td>
                    <td className="py-4 px-6 text-gray-700">Detergent / Surfactant</td>
                    <td className="py-4 px-6 text-gray-600">Maintains system cleanliness and improves emulsification in formulations</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-indigo-50/50 transition-colors duration-300">
                    <td className="py-4 px-6 font-semibold text-adinos-navy">Antioxidant Series</td>
                    <td className="py-4 px-6 text-gray-700">Fuel & Lube Stabilizers</td>
                    <td className="py-4 px-6 text-gray-600">Prevents oxidation, extends fluid life, and resists sludge formation</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-indigo-50/50 transition-colors duration-300">
                    <td className="py-4 px-6 font-semibold text-adinos-navy">PourFlow</td>
                    <td className="py-4 px-6 text-gray-700">Pour Point Depressant (PPD)</td>
                    <td className="py-4 px-6 text-gray-600">Enables smooth flow at low temperatures; critical for winter-grade formulations</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-indigo-50/50 transition-colors duration-300">
                    <td className="py-4 px-6 font-semibold text-adinos-navy">TBNmax</td>
                    <td className="py-4 px-6 text-gray-700">TBN Booster</td>
                    <td className="py-4 px-6 text-gray-600">Reinforces base number in engine oils; prolongs oil drain intervals</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-indigo-50/50 transition-colors duration-300">
                    <td className="py-4 px-6 font-semibold text-adinos-navy">CorroShield</td>
                    <td className="py-4 px-6 text-gray-700">Corrosion Inhibitor</td>
                    <td className="py-4 px-6 text-gray-600">Protects metal components in fuel, oil, and storage systems</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-indigo-50/50 transition-colors duration-300">
                    <td className="py-4 px-6 font-semibold text-adinos-navy">Foam-X</td>
                    <td className="py-4 px-6 text-gray-700">Defoamer</td>
                    <td className="py-4 px-6 text-gray-600">Eliminates foam in lubricants and hydraulics; ensures consistent performance</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-indigo-50/50 transition-colors duration-300">
                    <td className="py-4 px-6 font-semibold text-adinos-navy">MetalBlock</td>
                    <td className="py-4 px-6 text-gray-700">Metal Deactivator</td>
                    <td className="py-4 px-6 text-gray-600">Inhibits catalytic oxidation by neutralizing reactive metals</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-indigo-50/50 transition-colors duration-300">
                    <td className="py-4 px-6 font-semibold text-adinos-navy">FricShield</td>
                    <td className="py-4 px-6 text-gray-700">Anti-wear Additive</td>
                    <td className="py-4 px-6 text-gray-600">Minimizes friction and wear; extends component life under high load</td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-indigo-50/50 transition-colors duration-300">
                    <td className="py-4 px-6 font-semibold text-adinos-navy">DetroClean</td>
                    <td className="py-4 px-6 text-gray-700">Deposit Control Agent</td>
                    <td className="py-4 px-6 text-gray-600">Prevents deposit and varnish formation in high-performance diesel applications</td>
                  </tr>
                  <tr className="hover:bg-indigo-50/50 transition-colors duration-300">
                    <td className="py-4 px-6 font-semibold text-adinos-navy">SealSaver</td>
                    <td className="py-4 px-6 text-gray-700">Seal Conditioner</td>
                    <td className="py-4 px-6 text-gray-600">Maintains elasticity and longevity of seals and gaskets in mechanical systems</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Adinos Specialty Additives Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-gray-100 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-blue-400/10 to-cyan-400/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gradient-to-r from-green-400/10 to-emerald-400/10 rounded-full blur-xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="flex justify-center items-center gap-3 mb-6">
              <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
              <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
              <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-adinos-navy mb-4">
              Why Choose 
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Adinos</span>
            </h2>
            <h3 className="text-2xl lg:text-3xl font-semibold text-gray-600">
              Specialty Additives
            </h3>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            
            {/* Feature 1 - International Standards */}
            <div className="group bg-white rounded-3xl p-8 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-4 group-hover:scale-110 transition-transform duration-300">
                      <img 
                        src="/lovable-uploads/267ba85f-3e4b-49c9-9a91-4a4926faf977.png" 
                        alt="International Standards" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-adinos-navy mb-3 group-hover:text-blue-600 transition-colors duration-300">
                      Proven Formulations
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-lg mb-4">
                      Proven formulations aligned with API, ASTM, and ISO standards
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">API Certified</span>
                      <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">ASTM Standards</span>
                      <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">ISO Compliant</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 2 - Technical Expertise */}
            <div className="group bg-white rounded-3xl p-8 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/50 to-blue-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-2xl p-4 group-hover:scale-110 transition-transform duration-300">
                      <img 
                        src="/lovable-uploads/3a4df97e-3758-4b33-82a3-005e640520d4.png" 
                        alt="Technical Expertise" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-adinos-navy mb-3 group-hover:text-cyan-600 transition-colors duration-300">
                      Technical Excellence
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-lg mb-4">
                      Technical expertise for custom blending and solution design
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-sm font-medium">Custom Blending</span>
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">Solution Design</span>
                      <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm font-medium">R&D Innovation</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 3 - Multi-Sector Reach */}
            <div className="group bg-white rounded-3xl p-8 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-pink-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-4 group-hover:scale-110 transition-transform duration-300">
                      <img 
                        src="/lovable-uploads/375ae607-9b03-4607-8f5f-777c6f236f9c.png" 
                        alt="Multi-Sector Reach" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-adinos-navy mb-3 group-hover:text-purple-600 transition-colors duration-300">
                      Multi-Sector Applicability
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-lg mb-4">
                      Multi-sector applicability across automotive, industrial, energy, and manufacturing
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">Automotive</span>
                      <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm font-medium">Industrial</span>
                      <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">Energy</span>
                      <span className="bg-violet-100 text-violet-700 px-3 py-1 rounded-full text-sm font-medium">Manufacturing</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 4 - Sustainable Innovation */}
            <div className="group bg-white rounded-3xl p-8 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 to-emerald-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-4 group-hover:scale-110 transition-transform duration-300">
                      <img 
                        src="/lovable-uploads/da19d9d5-f0bf-4591-874c-5ea03ff7264d.png" 
                        alt="Sustainable Innovation" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-adinos-navy mb-3 group-hover:text-green-600 transition-colors duration-300">
                      Sustainable Development
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-lg mb-4">
                      Sustainably developed to support performance, protection, and operational longevity
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">Eco-Friendly</span>
                      <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium">Performance</span>
                      <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm font-medium">Longevity</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default IndustrialChemicals;