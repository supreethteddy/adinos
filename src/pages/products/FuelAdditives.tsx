import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle, Zap, Shield, Cog, Fuel, Wrench, ArrowRight, FlaskConical, Award, Factory, Snowflake } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';

interface VisibilityState {
  intro: boolean;
  products: boolean;
  benefits: boolean;
}

const FuelAdditives = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    intro: false,
    products: false,
    benefits: false,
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
      {/* Hero Section with Banner Image */}
      <section className="relative min-h-screen">
        {/* Banner Image Background */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/0f9088a4-1af4-4f61-b815-2e8c7d446c0b.png"
            alt="Pure fuel additives - Clean droplet representing advanced fuel enhancement"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Back to Products Button */}
        <div className="absolute top-6 left-6 z-20">
          <Button 
            onClick={() => navigate('/products')}
            variant="outline"
            className="border-white/30 text-white hover:bg-white hover:text-adinos-navy backdrop-blur-lg bg-white/10 transition-all duration-500 font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Products
          </Button>
        </div>
        
        {/* Enhanced Floating Animation Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-10 w-40 h-40 bg-gradient-to-r from-blue-400/30 to-purple-400/30 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-gradient-to-r from-purple-400/25 to-cyan-400/25 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/3 w-28 h-28 bg-gradient-to-r from-cyan-400/25 to-blue-400/25 rounded-full blur-2xl animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/3 right-1/4 w-20 h-20 bg-gradient-to-r from-purple-400/20 to-indigo-400/20 rounded-full blur-xl animate-float" style={{ animationDelay: '3s' }}></div>
        </div>
        
        <div className="relative h-screen flex items-center justify-center z-10">
          <div className="max-w-4xl mx-auto text-center px-4">
            <div className="animate-fade-in">
              {/* Card Container */}
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-white/20">
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8 leading-tight">
                  <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
                    Fuel Additives
                  </span>
                </h1>
                
                <h2 className="text-xl md:text-3xl lg:text-4xl font-semibold text-adinos-navy">
                  Performance Enhancement Solutions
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
          <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-2xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-r from-purple-400/20 to-cyan-400/20 rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gradient-to-r from-cyan-400/15 to-blue-400/15 rounded-full blur-xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            {/* Decorative top element */}
            <div className="flex justify-center items-center gap-3 mb-8">
              <div className="w-12 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"></div>
              <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full animate-pulse"></div>
              <div className="w-12 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"></div>
            </div>
            
            {/* Enhanced text container */}
            <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl border border-gray-200/50 group hover:shadow-2xl transition-all duration-700">
              {/* Inner decorative elements */}
              <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-blue-100/50 to-purple-100/50 rounded-full -translate-x-10 -translate-y-10 group-hover:scale-125 transition-transform duration-700"></div>
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-100/50 to-cyan-100/50 rounded-full translate-x-12 translate-y-12 group-hover:scale-110 transition-transform duration-700"></div>
              
              <div className="relative z-10">
                <p className="text-lg md:text-xl lg:text-2xl text-gray-700 leading-relaxed font-medium mb-6">
                  At <span className="text-adinos-navy font-bold">Adinos</span>, our fuel additives are precision-engineered solutions that enhance fuel performance, protect engines, and optimize operational efficiency.
                </p>
                
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  From cetane and octane boosters to cold flow improvers and system protection additives, our products ensure your fuel performs at its peak under all conditions.
                </p>
              </div>
            </div>
            
            {/* Decorative bottom element */}
            <div className="flex justify-center items-center gap-3 mt-8">
              <div className="w-8 h-0.5 bg-gradient-to-r from-purple-400 to-cyan-500 rounded-full"></div>
              <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-cyan-500 rounded-full"></div>
              <div className="w-8 h-0.5 bg-gradient-to-r from-purple-400 to-cyan-500 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section 
        id="products"
        data-animate
        className={`py-24 bg-gradient-to-br from-slate-50 via-white to-gray-100 transition-all duration-1000 transform ${
          isVisible.products ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-semibold text-adinos-green uppercase tracking-wider">Product Categories</span>
              <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full animate-pulse"></div>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-adinos-navy mb-6 leading-tight">
              Fuel Additive Solutions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Comprehensive range of performance enhancers and protection additives
            </p>
          </div>

          <div className="max-w-7xl mx-auto space-y-20">
            
            {/* Performance & Efficiency Enhancers */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
              {/* Left Column - Content */}
              <div>
                <div className="inline-flex items-center gap-3 mb-6">
                  <div className="w-2 h-2 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-full animate-pulse"></div>
                  <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider">Performance</span>
                  <div className="w-2 h-2 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-full animate-pulse"></div>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-adinos-navy mb-8 leading-tight">
                  Performance & Efficiency Enhancers
                </h3>
                
                <div className="space-y-4">
                  <div className="group relative bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 border border-gray-100 overflow-hidden flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-md flex-shrink-0">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-adinos-navy mb-1">Boostane-X – Cetane Improver</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">Enhances ignition quality and combustion efficiency for diesel engines</p>
                    </div>
                  </div>

                  <div className="group relative bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 border border-gray-100 overflow-hidden flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-md flex-shrink-0">
                      <Factory className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-adinos-navy mb-1">BOOSTRON – Octane Booster</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">Increases octane number to prevent knocking in gasoline engines</p>
                    </div>
                  </div>

                  <div className="group relative bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 border border-gray-100 overflow-hidden flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-md flex-shrink-0">
                      <Fuel className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-adinos-navy mb-1">Dynafuel M – Multi-functional</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">Biodegradable additive that boosts lubricity and extends storage life</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Image */}
              <div className="relative group order-first lg:order-last flex items-center">
                <div className="relative w-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 to-yellow-600/20 rounded-2xl transform rotate-2 group-hover:-rotate-1 transition-transform duration-700"></div>
                  <img 
                    src="/lovable-uploads/7636fd68-3d48-40d2-93f0-3ef1dd56568f.png"
                    alt="Adinos Zyfrost - Built to flow through ice"
                    className="relative w-full h-56 md:h-64 lg:h-full object-cover rounded-2xl shadow-2xl group-hover:shadow-3xl transition-all duration-700 transform group-hover:scale-105"
                  />
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-full opacity-20 blur-2xl group-hover:opacity-35 transition-opacity duration-700"></div>
                  
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1 shadow-xl transform group-hover:scale-110 transition-transform duration-300">
                    <span className="text-xs font-bold text-adinos-navy">Zyfrost CFPP</span>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-blue-500/90 backdrop-blur-sm rounded-full px-3 py-1 shadow-xl transform group-hover:scale-110 transition-transform duration-300">
                    <span className="text-xs font-bold text-white">Cold Flow</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Cold Flow & Stability Solutions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
              {/* Left Column - Image */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-cyan-600/20 rounded-2xl transform rotate-1 group-hover:-rotate-1 transition-transform duration-700"></div>
                <img 
                  src="/lovable-uploads/38c60cd4-fe67-4dc0-ab4f-a3ef20bffb71.png"
                  alt="Adinos Triboost bulk storage containers"
                  className="relative w-full h-56 md:h-64 lg:h-full object-cover rounded-2xl shadow-2xl group-hover:shadow-3xl transition-all duration-700 transform group-hover:scale-105"
                />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full opacity-25 blur-2xl group-hover:opacity-40 transition-opacity duration-700"></div>
                
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1 shadow-xl transform group-hover:scale-110 transition-transform duration-300">
                  <span className="text-xs font-bold text-adinos-navy">Triboost</span>
                </div>
                <div className="absolute bottom-4 right-4 bg-green-500/90 backdrop-blur-sm rounded-full px-3 py-1 shadow-xl transform group-hover:scale-110 transition-transform duration-300">
                  <span className="text-xs font-bold text-white">Bulk Storage</span>
                </div>
              </div>

              {/* Right Column - Content */}
              <div>
                <div className="inline-flex items-center gap-3 mb-6">
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full animate-pulse"></div>
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Cold Flow & Stability</span>
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full animate-pulse"></div>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-adinos-navy mb-8 leading-tight">
                  Cold Flow & Stability Solutions
                </h3>
                
                <div className="space-y-4">
                  <div className="group relative bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 border border-gray-100 overflow-hidden flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-md flex-shrink-0">
                      <Snowflake className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-adinos-navy mb-1">Zyfrost – CFPP Improver</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">Prevents gelling in diesel and biodiesel at low temperatures</p>
                    </div>
                  </div>

                  <div className="group relative bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 border border-gray-100 overflow-hidden flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-md flex-shrink-0">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-adinos-navy mb-1">Oxiguard Series – Antioxidants</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">Protects fuels from oxidation and degradation during storage</p>
                    </div>
                  </div>

                  <div className="group relative bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 border border-gray-100 overflow-hidden flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-md flex-shrink-0">
                      <FlaskConical className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-adinos-navy mb-1">PourPoint-X – Pour Point Depressant</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">Prevents wax crystallization in extremely cold climates</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Protection & System Integrity */}
            <div>
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-3 mb-6">
                  <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">Protection & System Integrity</span>
                  <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse"></div>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-adinos-navy mb-6 leading-tight">
                  Protection & System Integrity
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="group relative bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 border border-gray-100 overflow-hidden">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-md mb-4">
                    <Wrench className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-adinos-navy mb-2">Triboost – Lubricity Additive</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">Enhances fuel lubricity to protect injectors and fuel system components</p>
                </div>

                <div className="group relative bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 border border-gray-100 overflow-hidden">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-md mb-4">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-adinos-navy mb-2">CorroShield – Corrosion Inhibitor</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">Prevents rust and corrosion in storage tanks and pipelines</p>
                </div>

                <div className="group relative bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 border border-gray-100 overflow-hidden">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-md mb-4">
                    <FlaskConical className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-adinos-navy mb-2">Demulsol – Demulsifier</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">Quickly separates water from fuel to prevent microbial growth</p>
                </div>

                <div className="group relative bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 border border-gray-100 overflow-hidden">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-md mb-4">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-adinos-navy mb-2">Condistat – Conductivity Improver</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">Restores electrical conductivity in ultra-low sulfur fuels</p>
                </div>

                <div className="group relative bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 border border-gray-100 overflow-hidden">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-md mb-4">
                    <Fuel className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-adinos-navy mb-2">Bioguard – Fuel Microbicide</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">Controls microbial contamination in fuel tanks and pipelines</p>
                </div>

                <div className="group relative bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 border border-gray-100 overflow-hidden">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-md mb-4">
                    <Cog className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-adinos-navy mb-2">CleanFuel – Deposit Control</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">Keeps injectors clean by minimizing deposit buildup</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Summary */}
      <section 
        id="benefits"
        data-animate
        className={`py-24 bg-gradient-to-br from-green-50 via-emerald-50 to-cyan-50 relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.benefits ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-adinos-navy mb-8">
                <Award className="inline-block w-12 h-12 mr-4 text-adinos-green" />
                Why Choose Adinos Fuel Additives
              </h2>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-white/50">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-8 text-center">
                  <Zap className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                  <h4 className="font-bold text-adinos-navy text-xl mb-4">Enhanced Performance</h4>
                  <p className="text-gray-700">Improved power, efficiency, and reliability</p>
                </div>
                
                <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-8 text-center">
                  <Shield className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h4 className="font-bold text-adinos-navy text-xl mb-4">Equipment Protection</h4>
                  <p className="text-gray-700">Extended engine life and reduced maintenance</p>
                </div>
                
                <div className="bg-gradient-to-br from-purple-100 to-indigo-100 rounded-2xl p-8 text-center">
                  <Cog className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                  <h4 className="font-bold text-adinos-navy text-xl mb-4">Cost Savings</h4>
                  <p className="text-gray-700">Lower fuel consumption and maintenance costs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-br from-adinos-navy via-blue-900 to-purple-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4xIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2EpIi8+PC9zdmc+')] opacity-30"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Optimize Your Fuel
              </span>
              <br />
              <span className="text-white">
                Performance Today
              </span>
            </h2>
            
            <p className="text-xl text-gray-300 leading-relaxed mb-12">
              Partner with Adinos to enhance your fuel quality and engine performance. 
              Contact our technical experts to find the right additives for your specific needs.
            </p>
            
            <Button 
              size="lg" 
              onClick={() => navigate('/contact')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-purple-600 hover:to-blue-600 text-white px-12 py-4 rounded-full text-lg font-semibold transform hover:scale-105 transition-all duration-300 shadow-xl"
            >
              Get Started Today
              <ArrowRight className="ml-3 w-6 h-6" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FuelAdditives;