import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle, Zap, Shield, Cog, Fuel, Wrench, ArrowRight, FlaskConical, Award, Factory, Snowflake } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';

interface VisibilityState {
  intro: boolean;
  products: boolean;
  technical: boolean;
  certifications: boolean;
  applications: boolean;
  benefits: boolean;
}

const FuelAdditives = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    intro: false,
    products: false,
    technical: false,
    certifications: false,
    applications: false,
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
      {/* Hero Section with Background Image */}
      <section className="relative min-h-screen">
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/0f9088a4-1af4-4f61-b815-2e8c7d446c0b.png"
            alt="Pure fuel additives - Clean droplet representing advanced fuel enhancement"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-adinos-navy/70 via-purple-900/65 to-blue-900/70"></div>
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
        
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute top-40 right-20 w-32 h-32 bg-adinos-green/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-purple-400/30 rounded-full blur-lg animate-pulse delay-2000"></div>
        </div>
        
        <div className="relative h-screen flex items-center justify-center z-10">
          <div className="max-w-6xl mx-auto text-center text-white px-4">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-8xl font-bold mb-12 leading-tight">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-fade-in">
                Fuel Additives
              </span>
              <br />
              <span className="text-white/90 text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
                Performance Enhancement Solutions
              </span>
            </h1>
          </div>
        </div>
      </section>

      {/* Fuel Additives Introduction */}
      <section 
        id="intro"
        data-animate
        className={`py-24 bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.intro ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-adinos-navy mb-8">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Fuel Additives
                </span>
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed">
                At Adinos, our fuel additives are precision-engineered solutions that enhance fuel performance, protect engines, and optimize operational efficiency. Our comprehensive range of additives addresses every aspect of fuel quality from storage to combustion.
              </p>
              <p className="text-lg text-gray-600 mt-6">
                From cetane and octane boosters to cold flow improvers and system protection additives, our products ensure your fuel performs at its peak under all conditions.
              </p>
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
            <div className="bg-gradient-to-br from-orange-50 via-yellow-50 to-white rounded-3xl p-12 shadow-xl border border-orange-100">
              <div className="flex items-center gap-4 mb-8">
                <Zap className="w-12 h-12 text-orange-600" />
                <h3 className="text-4xl font-bold text-adinos-navy">Performance & Efficiency Enhancers</h3>
              </div>
              
              <div className="space-y-8">
                {/* Boostane-X */}
                <div className="bg-white/80 rounded-2xl p-8 border border-orange-200">
                  <h4 className="text-2xl font-bold text-adinos-navy mb-4 flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-orange-600" />
                    Boostane-X – Cetane Improver (Diesel)
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    Enhances ignition quality and combustion efficiency, helping reduce emissions and improve fuel economy.
                  </p>
                </div>

                {/* BOOSTRON */}
                <div className="bg-white/80 rounded-2xl p-8 border border-orange-200">
                  <h4 className="text-2xl font-bold text-adinos-navy mb-4 flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-orange-600" />
                    BOOSTRON – Octane Booster (Gasoline)
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    Increases octane number to prevent knocking and improve power output in high-performance engines.
                  </p>
                </div>

                {/* Dynafuel M */}
                <div className="bg-white/80 rounded-2xl p-8 border border-orange-200">
                  <h4 className="text-2xl font-bold text-adinos-navy mb-4 flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-orange-600" />
                    Dynafuel M – Multi-functional Biodegradable Additive
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    A green, all-in-one additive that boosts lubricity, improves combustion, and extends storage life.
                  </p>
                </div>
              </div>
            </div>

            {/* Cold Flow & Stability Solutions */}
            <div className="bg-gradient-to-br from-blue-50 via-cyan-50 to-white rounded-3xl p-12 shadow-xl border border-blue-100">
              <div className="flex items-center gap-4 mb-8">
                <Snowflake className="w-12 h-12 text-blue-600" />
                <h3 className="text-4xl font-bold text-adinos-navy">Cold Flow & Stability Solutions</h3>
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
                <h3 className="text-4xl font-bold text-adinos-navy">Protection & System Integrity</h3>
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
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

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

                {/* Bioguard */}
                <div className="bg-white/80 rounded-2xl p-6 border border-green-200">
                  <h4 className="text-xl font-bold text-adinos-navy mb-3 flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600" />
                    Bioguard – Fuel Microbicide
                  </h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Effectively controls microbial contamination in fuel tanks and pipelines, preventing fouling, corrosion, and filter blockages for reliable system operation.
                  </p>
                </div>

                {/* CleanFuel */}
                <div className="bg-white/80 rounded-2xl p-6 border border-green-200">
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

      {/* Technical Specifications */}
      <section 
        id="technical"
        data-animate
        className={`py-24 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.technical ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-adinos-navy mb-8">
                <FlaskConical className="inline-block w-16 h-16 mr-4 text-blue-600" />
                Technical Specifications
              </h2>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-white/50">
              <p className="text-xl text-gray-700 mb-12 leading-relaxed text-center">
                Our fuel additives are formulated using advanced chemistry and rigorous testing:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 text-center">
                  <Zap className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h4 className="font-bold text-adinos-navy text-xl mb-4">High Efficiency</h4>
                  <p className="text-gray-700">Low treat rates for maximum cost-effectiveness</p>
                </div>
                
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 text-center">
                  <Shield className="w-12 h-12 text-adinos-green mx-auto mb-4" />
                  <h4 className="font-bold text-adinos-navy text-xl mb-4">Proven Stability</h4>
                  <p className="text-gray-700">Tested under extreme conditions for reliability</p>
                </div>
                
                <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-8 text-center">
                  <Cog className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                  <h4 className="font-bold text-adinos-navy text-xl mb-4">Compatibility</h4>
                  <p className="text-gray-700">Compatible with all fuel types and engine systems</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Applications */}
      <section 
        id="applications"
        data-animate
        className={`py-24 bg-white relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.applications ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-adinos-navy mb-8">
                <Factory className="inline-block w-16 h-16 mr-4 text-blue-600" />
                Industry Applications
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: Fuel,
                  title: 'Transportation',
                  description: 'Fleet optimization, fuel economy improvement, emission reduction',
                  color: 'from-blue-500 to-cyan-500'
                },
                {
                  icon: Cog,
                  title: 'Industrial',
                  description: 'Manufacturing equipment, backup power systems, material handling',
                  color: 'from-purple-500 to-indigo-500'
                },
                {
                  icon: Wrench,
                  title: 'Marine',
                  description: 'Ship engines, offshore platforms, port equipment',
                  color: 'from-green-500 to-emerald-500'
                },
                {
                  icon: Zap,
                  title: 'Aviation',
                  description: 'Aircraft fuel systems, ground support equipment, fuel handling',
                  color: 'from-orange-500 to-red-500'
                }
              ].map((application, index) => (
                <div key={index} className="group relative h-full">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-300"></div>
                  <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${application.color} flex items-center justify-center flex-shrink-0`}>
                        <application.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-grow">
                        <CheckCircle className="w-6 h-6 text-adinos-green mb-2" />
                        <h4 className="font-bold text-adinos-navy text-xl">{application.title}</h4>
                      </div>
                    </div>
                    <p className="text-gray-700 leading-relaxed flex-grow">{application.description}</p>
                  </div>
                </div>
              ))}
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
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-adinos-navy mb-8">
                <Award className="inline-block w-16 h-16 mr-4 text-adinos-green" />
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
              Get Technical Support
              <ArrowRight className="ml-3 w-6 h-6" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FuelAdditives;