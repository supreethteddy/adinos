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
      <section 
        id="intro"
        data-animate
        className={`py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.intro ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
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
                  Our comprehensive range of additives addresses every aspect of fuel quality from storage to combustion, ensuring your fuel performs at its peak under all conditions.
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
        className={`py-24 bg-white relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.products ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto space-y-20">
            
            {/* Performance & Efficiency Enhancers */}
            <div className="border-l-4 border-orange-500 pl-8 py-8">
              <div className="flex items-center gap-4 mb-8">
                <Zap className="w-12 h-12 text-orange-600" />
                <h3 className="text-2xl md:text-3xl font-bold text-adinos-navy">Performance & Efficiency Enhancers</h3>
              </div>
              
              <div className="space-y-6">
                {/* Boostane-X */}
                <div className="border-b border-gray-200 pb-6">
                  <h4 className="text-2xl font-bold text-adinos-navy mb-3 flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-orange-600" />
                    Boostane-X – Cetane Improver (Diesel)
                  </h4>
                  <p className="text-gray-700 leading-relaxed ml-9">
                    Enhances ignition quality and combustion efficiency, helping reduce emissions and improve fuel economy.
                  </p>
                </div>

                {/* BOOSTRON */}
                <div className="border-b border-gray-200 pb-6">
                  <h4 className="text-2xl font-bold text-adinos-navy mb-3 flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-orange-600" />
                    BOOSTRON – Octane Booster (Gasoline)
                  </h4>
                  <p className="text-gray-700 leading-relaxed ml-9">
                    Increases octane number to prevent knocking and improve power output in high-performance engines.
                  </p>
                </div>

                {/* Dynafuel M */}
                <div>
                  <h4 className="text-2xl font-bold text-adinos-navy mb-3 flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-orange-600" />
                    Dynafuel M – Multi-functional Biodegradable Additive
                  </h4>
                  <p className="text-gray-700 leading-relaxed ml-9">
                    A green, all-in-one additive that boosts lubricity, improves combustion, and extends storage life.
                  </p>
                </div>
              </div>
            </div>

            {/* Cold Flow & Stability Solutions */}
            <div className="bg-gradient-to-br from-blue-50 via-cyan-50 to-white rounded-3xl p-12 shadow-xl border border-blue-100">
              <div className="flex items-center gap-4 mb-8">
                <Snowflake className="w-12 h-12 text-blue-600" />
                <h3 className="text-2xl md:text-3xl font-bold text-adinos-navy">Cold Flow & Stability Solutions</h3>
              </div>
              
              <div className="space-y-8">
                {/* Zyfrost - Featured Product */}
                <div className="bg-white/80 rounded-2xl p-8 border border-blue-200 relative overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div>
                      <h4 className="text-2xl font-bold text-adinos-navy mb-4 flex items-center gap-3">
                        <CheckCircle className="w-6 h-6 text-blue-600" />
                        Zyfrost – CFPP Improver
                      </h4>
                      <p className="text-gray-700 leading-relaxed mb-4">
                        Prevents gelling in diesel and biodiesel at low temperatures, ensuring smooth flow and reliable cold starts.
                      </p>
                      <div className="bg-blue-50 rounded-xl p-4">
                        <p className="text-sm font-semibold text-blue-800 mb-2">Key Features:</p>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• Built to flow through ice</li>
                          <li>• Optimal cold weather performance</li>
                          <li>• Prevents fuel system blockages</li>
                        </ul>
                      </div>
                    </div>
                    <div className="relative">
                      <img 
                        src="/lovable-uploads/7636fd68-3d48-40d2-93f0-3ef1dd56568f.png"
                        alt="Adinos Zyfrost - Built to flow through ice"
                        className="w-full max-w-md mx-auto rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </div>
                </div>

                {/* Oxiguard Series */}
                <div className="bg-white/80 rounded-2xl p-8 border border-blue-200">
                  <h4 className="text-2xl font-bold text-adinos-navy mb-4 flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-blue-600" />
                    Oxiguard Series – Antioxidants for Fuel Stability
                  </h4>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Protects diesel, biodiesel, and gasoline from oxidation, sludge formation, and degradation during storage.
                  </p>
                  <div className="bg-blue-50 rounded-xl p-4">
                    <p className="text-sm text-gray-600">
                      <strong>Variants:</strong> Oxiguard D (Diesel), Oxiguard B (Biodiesel), Oxiguard G (Gasoline)
                    </p>
                  </div>
                </div>

                {/* PourPoint-X */}
                <div className="bg-white/80 rounded-2xl p-8 border border-blue-200">
                  <h4 className="text-2xl font-bold text-adinos-navy mb-4 flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-blue-600" />
                    PourPoint-X – Pour Point Depressant (PPD)
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    Lowers the pour point of fuels to prevent wax crystallization and solidification, ensuring fluidity and operability in extremely cold climates.
                  </p>
                </div>
              </div>
            </div>

            {/* Protection & System Integrity */}
            <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-white rounded-3xl p-12 shadow-xl border border-green-100">
              <div className="flex items-center gap-4 mb-8">
                <Shield className="w-12 h-12 text-emerald-600" />
                <h3 className="text-2xl md:text-3xl font-bold text-adinos-navy">Protection & System Integrity</h3>
              </div>
              
              {/* Featured Triboost Product */}
              <div className="bg-white/80 rounded-2xl p-8 border border-green-200 mb-8 relative overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <h4 className="text-2xl font-bold text-adinos-navy mb-4 flex items-center gap-3">
                      <CheckCircle className="w-6 h-6 text-emerald-600" />
                      Triboost – Lubricity Additive
                    </h4>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Enhances fuel lubricity to protect injectors and fuel system components, especially in ULSD environments.
                    </p>
                    <div className="bg-green-50 rounded-xl p-4">
                      <p className="text-sm font-semibold text-green-800 mb-2">Available in Bulk Storage:</p>
                      <ul className="text-sm text-green-700 space-y-1">
                        <li>• Industrial-grade containers</li>
                        <li>• Easy handling and transfer</li>
                        <li>• Cost-effective bulk solutions</li>
                      </ul>
                    </div>
                  </div>
                  <div className="relative">
                    <img 
                      src="/lovable-uploads/38c60cd4-fe67-4dc0-ab4f-a3ef20bffb71.png"
                      alt="Adinos Triboost bulk storage containers"
                      className="w-full max-w-md mx-auto rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>
              </div>
              
              {/* First row - 3 items */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                {/* CorroShield */}
                <div className="bg-white/80 rounded-2xl p-6 border border-green-200">
                  <h4 className="text-xl font-bold text-adinos-navy mb-3 flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600" />
                    CorroShield – Corrosion Inhibitor
                  </h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Prevents rust and corrosion in storage tanks and pipelines, ensuring long-term system integrity (Gasoline & Diesel compatible).
                  </p>
                </div>

                {/* Demulsol */}
                <div className="bg-white/80 rounded-2xl p-6 border border-green-200">
                  <h4 className="text-xl font-bold text-adinos-navy mb-3 flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600" />
                    Demulsol – Demulsifier
                  </h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Quickly separates water from fuel to prevent microbial growth and corrosion — critical for fuel purity in humid conditions.
                  </p>
                </div>

                {/* Condistat */}
                <div className="bg-white/80 rounded-2xl p-6 border border-green-200">
                  <h4 className="text-xl font-bold text-adinos-navy mb-3 flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600" />
                    Condistat – Conductivity Improver
                  </h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Restores electrical conductivity in ultra-low sulfur fuels to prevent static discharge during fuel transfer and storage.
                  </p>
                </div>
              </div>

              {/* Second row - 2 items centered */}
              <div className="flex flex-wrap justify-center gap-6">
                {/* Bioguard */}
                <div className="bg-white/80 rounded-2xl p-6 border border-green-200 w-full md:w-80 lg:w-96">
                  <h4 className="text-xl font-bold text-adinos-navy mb-3 flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600" />
                    Bioguard – Fuel Microbicide
                  </h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Effectively controls microbial contamination in fuel tanks and pipelines, preventing fouling, corrosion, and filter blockages for reliable system operation.
                  </p>
                </div>

                {/* CleanFuel */}
                <div className="bg-white/80 rounded-2xl p-6 border border-green-200 w-full md:w-80 lg:w-96">
                  <h4 className="text-xl font-bold text-adinos-navy mb-3 flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600" />
                    CleanFuel – Deposit Control Additive
                  </h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Keeps injectors and combustion chambers clean by minimizing deposit buildup, ensuring optimal combustion, improved fuel efficiency, and reduced emissions.
                  </p>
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
        className={`py-16 bg-gradient-to-br from-green-50 via-emerald-50 to-cyan-50 relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.benefits ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-adinos-navy mb-6">
                <Award className="inline-block w-10 h-10 mr-3 text-adinos-green" />
                Why Choose Adinos Fuel Additives
              </h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
              <div className="text-center group">
                <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  <Zap className="w-16 h-16 text-emerald-600 mx-auto mb-4" />
                </div>
                <h4 className="text-xl lg:text-2xl font-bold text-adinos-navy mb-4">Enhanced Performance</h4>
                <p className="text-base text-gray-700 leading-relaxed">Improved power, efficiency, and reliability across all operational conditions</p>
              </div>
              
              <div className="text-center group">
                <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  <Shield className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                </div>
                <h4 className="text-xl lg:text-2xl font-bold text-adinos-navy mb-4">Equipment Protection</h4>
                <p className="text-base text-gray-700 leading-relaxed">Extended engine life and reduced maintenance with superior system protection</p>
              </div>
              
              <div className="text-center group">
                <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  <Cog className="w-16 h-16 text-purple-600 mx-auto mb-4" />
                </div>
                <h4 className="text-xl lg:text-2xl font-bold text-adinos-navy mb-4">Cost Savings</h4>
                <p className="text-base text-gray-700 leading-relaxed">Lower fuel consumption and maintenance costs for optimal operational efficiency</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-adinos-navy via-blue-900 to-purple-900 relative overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4xIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2EpIi8+PC9zdmc+')] opacity-30"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8">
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