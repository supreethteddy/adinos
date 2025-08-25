import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle, Truck, Cog, Droplets, Settings, Zap, Shield, Factory, Wrench, ArrowRight, FlaskConical } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';

interface VisibilityState {
  intro: boolean;
  automotive: boolean;
  industrial: boolean;
  metalworking: boolean;
  emission: boolean;
  rrbo: boolean;
}

const LubricantSolutions = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    intro: false,
    automotive: false,
    industrial: false,
    metalworking: false,
    emission: false,
    rrbo: false,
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
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/bd84488b-2911-40a0-9919-62b6e1d25703.png"
            alt="Adinos lubricant products - Pure Grit. Pure Performance."
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-adinos-navy/70 via-orange-900/65 to-amber-900/70"></div>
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
        
        <div className="relative h-screen flex items-center justify-center z-10">
          <div className="max-w-6xl mx-auto text-center text-white px-4">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-8xl font-bold mb-12 leading-tight">
              <span className="bg-gradient-to-r from-orange-400 via-yellow-400 to-amber-400 bg-clip-text text-transparent animate-fade-in">
                Lubricant Solutions
              </span>
              <br />
              <span className="text-white/90 text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
                Maximum Protection & Performance
              </span>
            </h1>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section 
        id="intro"
        data-animate
        className={`py-24 bg-gradient-to-br from-orange-50 via-yellow-50 to-amber-50 relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.intro ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-adinos-navy mb-8">
              <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                Lubricant Solutions
              </span>
            </h2>
            <p className="text-xl text-gray-700 leading-relaxed">
              Adinos offers a full spectrum of lubricant solutions designed to maximize equipment life, improve operational efficiency, and support sustainability across industries. Our products meet rigorous standards for performance and reliability.
            </p>
          </div>
        </div>
      </section>

      {/* Automotive Lubricants */}
      <section 
        id="automotive"
        data-animate
        className={`py-24 bg-white relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.automotive ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto space-y-20">
            
            {/* Engine Protection Visual */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <img 
                  src="/lovable-uploads/3e90c834-95ab-4571-823f-f17b776692b0.png"
                  alt="Constant protection for heavy-duty engines with Adinos lubricants"
                  className="w-full h-auto rounded-3xl shadow-xl hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div>
                <h2 className="text-4xl font-bold text-adinos-navy mb-6">
                  <Truck className="inline-block w-12 h-12 mr-4 text-orange-600" />
                  Constant Protection
                </h2>
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                  For Heavy-Duty Engines
                </h3>
                <p className="text-xl text-gray-700 leading-relaxed">
                  Engineered for maximum protection and performance across all automotive applications, from heavy-duty diesel engines to precision transmission systems. Our lubricants deliver reliable protection that keeps your fleet moving.
                </p>
              </div>
            </div>

            {/* HDDO - Heavy Duty Diesel Engine Oils */}
            <div className="relative overflow-hidden">
              {/* Header Card */}
              <div className="bg-white rounded-2xl shadow-2xl border border-orange-200/50 mb-6">
                <div className="bg-gradient-to-r from-orange-600 to-red-600 p-6 rounded-t-2xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                        <Truck className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-white">HDDO</h3>
                        <p className="text-white/90 text-lg">Heavy Duty Diesel Engine Oils</p>
                      </div>
                    </div>
                    <div className="hidden lg:block">
                      <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2">
                        <span className="text-white/90 text-sm font-medium">Premium Grade</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
                  {/* Content Section */}
                  <div className="lg:col-span-3 p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Applications & Benefits */}
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-xl font-bold text-adinos-navy mb-4 flex items-center gap-2">
                            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                            Applications
                          </h4>
                          <div className="space-y-3">
                            <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg border-l-4 border-orange-500">
                              <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700 text-sm">On/off road diesel engines, heavy trucks, construction equipment, agricultural machinery, and gensets</span>
                            </div>
                            <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg border-l-4 border-orange-500">
                              <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700 text-sm">Fleets operating under high loads, long drain intervals, and varying climates</span>
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="text-xl font-bold text-adinos-navy mb-4 flex items-center gap-2">
                            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                            Key Benefits
                          </h4>
                          <div className="grid grid-cols-1 gap-2">
                            {[
                              'Superior wear protection for extended engine life',
                              'High thermal and oxidation stability',
                              'Maintains engine cleanliness',
                              'Reduces emissions & improves fuel economy'
                            ].map((benefit, index) => (
                              <div key={index} className="flex items-center gap-3 p-2 hover:bg-orange-50 rounded-lg transition-colors">
                                <CheckCircle className="w-4 h-4 text-orange-600 flex-shrink-0" />
                                <span className="text-gray-700 text-sm">{benefit}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      {/* Grades Available */}
                      <div>
                        <h4 className="text-xl font-bold text-adinos-navy mb-4 flex items-center gap-2">
                          <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                          Grades Available
                        </h4>
                        <div className="bg-gradient-to-br from-gray-50 to-orange-50 rounded-xl p-6 border border-orange-100">
                          <div className="space-y-4">
                            <div className="bg-white rounded-lg p-4 shadow-sm border border-orange-100">
                              <div className="flex justify-between items-center">
                                <div>
                                  <span className="font-bold text-adinos-navy">Engenova CKX</span>
                                  <span className="text-orange-600 ml-2">/ Powerdrive</span>
                                </div>
                                <div className="text-right">
                                  <div className="text-sm text-gray-600">CK 4</div>
                                  <div className="font-semibold text-adinos-navy">10W 40</div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 shadow-sm border border-orange-100">
                              <div className="flex justify-between items-center">
                                <span className="font-bold text-adinos-navy">Engenova CKX</span>
                                <div className="text-right">
                                  <div className="text-sm text-gray-600">CK 4</div>
                                  <div className="font-semibold text-adinos-navy">15W 40</div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 shadow-sm border border-orange-100">
                              <div className="flex justify-between items-center">
                                <span className="font-bold text-adinos-navy">Engenova CIX</span>
                                <div className="text-right">
                                  <div className="text-sm text-gray-600">CI 4+</div>
                                  <div className="font-semibold text-adinos-navy">10W 40</div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 shadow-sm border border-orange-100">
                              <div className="flex justify-between items-center">
                                <span className="font-bold text-adinos-navy">Engenova CIX</span>
                                <div className="text-right">
                                  <div className="text-sm text-gray-600">CI 4+</div>
                                  <div className="font-semibold text-adinos-navy">15W 40</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Image Section - Expanded */}
                  <div className="lg:col-span-2 relative min-h-[500px] lg:min-h-full group">
                    <div className="absolute inset-0 lg:rounded-r-2xl overflow-hidden ring-1 ring-border/50 shadow-2xl">
                      <img 
                        src="/lovable-uploads/ea1efcd6-ff25-4f84-affa-2d226c965d60.png"
                        alt="Engine components with Adinos lubricant protection - pistons and gears"
                        className="w-full h-full object-contain object-center transition-transform duration-700 ease-out will-change-transform saturate-110 contrast-105 group-hover:scale-105 group-hover:saturate-125 group-hover:brightness-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-background/40 via-transparent to-transparent lg:bg-gradient-to-l lg:from-background/40 lg:via-transparent lg:to-transparent"></div>
                      <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-primary/30 to-transparent"></div>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 lg:bottom-8 lg:left-8 lg:right-8">
                      <div className="bg-background/80 backdrop-blur-md rounded-xl p-4 border border-border/60 shadow-lg">
                        <h5 className="font-bold text-adinos-navy text-sm mb-1">Engine Component Protection</h5>
                        <p className="text-xs text-muted-foreground">Advanced lubrication for pistons, gears, and critical engine parts</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Transmission & Axle Oils */}
            <div className="relative overflow-hidden">
              {/* Header Card */}
              <div className="bg-white rounded-2xl shadow-2xl border border-blue-200/50 mb-6">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 rounded-t-2xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                        <Cog className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-white">Transmission & Axle Oils</h3>
                        <p className="text-white/90 text-lg">Transcore Series</p>
                      </div>
                    </div>
                    <div className="hidden lg:block">
                      <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2">
                        <span className="text-white/90 text-sm font-medium">Heavy Duty</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                  {/* Content Section */}
                  <div className="lg:col-span-2 p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Applications & Benefits */}
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-xl font-bold text-adinos-navy mb-4 flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            Applications
                          </h4>
                          <div className="space-y-3">
                            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                              <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700 text-sm">Manual transmissions, axles, and differentials in commercial vehicles, buses, and construction machinery</span>
                            </div>
                            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                              <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700 text-sm">Designed for high pressure, heavy load environments</span>
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="text-xl font-bold text-adinos-navy mb-4 flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            Key Benefits
                          </h4>
                          <div className="grid grid-cols-1 gap-2">
                            {[
                              'Smooth gear shifting and reduced friction',
                              'Outstanding protection against scuffing and wear',
                              'Extended component life and reliable performance'
                            ].map((benefit, index) => (
                              <div key={index} className="flex items-center gap-3 p-2 hover:bg-blue-50 rounded-lg transition-colors">
                                <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />
                                <span className="text-gray-700 text-sm">{benefit}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      {/* Grades Available */}
                      <div>
                        <h4 className="text-xl font-bold text-adinos-navy mb-4 flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          Grades Available
                        </h4>
                        <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 border border-blue-100">
                          <div className="space-y-3">
                            {[
                              'GL 4, SAE 90',
                              'GL 4, SAE 140', 
                              'GL 4, 80W 90',
                              'GL 5, 85W 140',
                              'GL 5, 85W 90'
                            ].map((grade, index) => (
                              <div key={index} className="bg-white rounded-lg p-3 shadow-sm border border-blue-100">
                                <span className="font-semibold text-adinos-navy">{grade}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Image Section - Full Visibility */}
                  <div className="lg:col-span-1 relative min-h-[420px] lg:min-h-full group">
                    <div className="absolute inset-0 lg:rounded-r-2xl overflow-hidden ring-1 ring-border/50 shadow-2xl">
                      <img 
                        src="/lovable-uploads/86792002-7473-49f5-ba1e-66ef79670cfa.png"
                        alt="Transmission & Axle Oils application - heavy-duty locomotive"
                        className="w-full h-full object-cover object-right md:object-center transition-transform duration-700 ease-out will-change-transform saturate-110 contrast-105 group-hover:scale-105 group-hover:saturate-125 group-hover:brightness-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-background/40 via-transparent to-transparent lg:bg-gradient-to-l lg:from-background/40 lg:via-transparent lg:to-transparent"></div>
                      <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-primary/30 to-transparent"></div>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 lg:bottom-8 lg:left-8 lg:right-8">
                      <div className="bg-background/80 backdrop-blur-md rounded-xl p-4 border border-border/60 shadow-lg">
                        <h5 className="font-bold text-adinos-navy text-sm mb-1">Heavy Duty Performance</h5>
                        <p className="text-xs text-muted-foreground">Engineered for demanding transportation applications</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Automotive Products */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Hydraulic Oils */}
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-3xl p-8 shadow-xl border border-cyan-100">
                <div className="flex items-center gap-3 mb-6">
                  <Droplets className="w-10 h-10 text-cyan-600" />
                  <h4 className="text-2xl font-bold text-adinos-navy">Hydraulic Oils (Torquon)</h4>
                </div>
                <div className="space-y-4">
                  <div className="bg-white/80 rounded-xl p-4">
                    <p className="font-semibold text-adinos-navy mb-2">Applications:</p>
                    <p className="text-sm text-gray-700">Hydraulic systems in construction, mining, and industrial equipment. Designed for high load and high temperature environments.</p>
                  </div>
                  <div className="bg-white/80 rounded-xl p-4">
                    <p className="font-semibold text-adinos-navy mb-2">Grade:</p>
                    <p className="text-sm text-gray-700">TO 4, 10W</p>
                  </div>
                </div>
              </div>

              {/* UTTO */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 shadow-xl border border-green-100">
                <div className="flex items-center gap-3 mb-6">
                  <Settings className="w-10 h-10 text-green-600" />
                  <h4 className="text-2xl font-bold text-adinos-navy">UTTO (Trionex)</h4>
                </div>
                <div className="space-y-4">
                  <div className="bg-white/80 rounded-xl p-4">
                    <p className="font-semibold text-adinos-navy mb-2">Applications:</p>
                    <p className="text-sm text-gray-700">Agricultural tractors and off highway equipment with combined transmission, hydraulics, and wet brake systems.</p>
                  </div>
                  <div className="bg-white/80 rounded-xl p-4">
                    <p className="font-semibold text-adinos-navy mb-2">Grade:</p>
                    <p className="text-sm text-gray-700">GL 4, 10W 30 / 80W</p>
                  </div>
                </div>
              </div>

              {/* ATF */}
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-3xl p-8 shadow-xl border border-purple-100">
                <div className="flex items-center gap-3 mb-6">
                  <Zap className="w-10 h-10 text-purple-600" />
                  <h4 className="text-2xl font-bold text-adinos-navy">ATF (Tranzion Series)</h4>
                </div>
                <div className="space-y-4">
                  <div className="bg-white/80 rounded-xl p-4">
                    <p className="font-semibold text-adinos-navy mb-2">Applications:</p>
                    <p className="text-sm text-gray-700">Automatic transmissions in commercial vehicles, passenger cars, and equipment.</p>
                  </div>
                  <div className="bg-white/80 rounded-xl p-4">
                    <p className="font-semibold text-adinos-navy mb-2">Grades:</p>
                    <p className="text-sm text-gray-700">DEX III – Tranzion DX III<br />DEX IV – Tranzion DX IV</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industrial Lubricants */}
      <section 
        id="industrial"
        data-animate
        className={`py-24 bg-gradient-to-br from-gray-50 via-slate-50 to-blue-50 relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.industrial ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-adinos-navy mb-8">
                <Factory className="inline-block w-16 h-16 mr-4 text-slate-600" />
                Industrial Lubricants
              </h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Hydraulic Oils */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50">
                <div className="flex items-center gap-4 mb-6">
                  <Droplets className="w-10 h-10 text-blue-600" />
                  <h3 className="text-3xl font-bold text-adinos-navy">Hydraulic Oils (Hydrranex Series)</h3>
                </div>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xl font-bold text-adinos-navy mb-3">Applications:</h4>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-xl p-4">
                      <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">Hydraulic systems in factories, presses, injection molding, and construction equipment.</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-adinos-navy mb-3">Key Benefits:</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 bg-blue-50 rounded-xl p-3">
                        <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">Excellent wear protection and thermal stability</span>
                      </div>
                      <div className="flex items-center gap-3 bg-blue-50 rounded-xl p-3">
                        <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">Maintains performance under heavy loads and high temperatures</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-adinos-navy mb-3">Grades Available:</h4>
                    <div className="bg-blue-50 rounded-xl p-4 space-y-2">
                      <div className="text-sm">Hydrranex EPZ – HLP 46/68</div>
                      <div className="text-sm">Hydrranex HVZ – HVLP 46/68</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Gear Oils */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50 relative overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <Cog className="w-10 h-10 text-slate-600" />
                      <h3 className="text-3xl font-bold text-adinos-navy">Gear Oils (Gearon XP Series)</h3>
                    </div>
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-xl font-bold text-adinos-navy mb-3">Applications:</h4>
                        <div className="flex items-start gap-3 bg-slate-50 rounded-xl p-4">
                          <CheckCircle className="w-5 h-5 text-slate-600 flex-shrink-0 mt-1" />
                          <span className="text-gray-700">Industrial gearboxes, enclosed gears, and circulating systems.</span>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-adinos-navy mb-3">Key Benefits:</h4>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-3">
                            <CheckCircle className="w-4 h-4 text-slate-600 flex-shrink-0" />
                            <span className="text-gray-700 text-sm">High load carrying capacity and anti scuff protection</span>
                          </div>
                          <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-3">
                            <CheckCircle className="w-4 h-4 text-slate-600 flex-shrink-0" />
                            <span className="text-gray-700 text-sm">Resists oxidation and sludge formation for extended drain intervals</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-adinos-navy mb-3">Grades Available:</h4>
                        <div className="bg-slate-50 rounded-xl p-4 space-y-2">
                          <div className="text-sm">Gearon XP – CLP 320</div>
                          <div className="text-sm">Gearon XP – CLP 150</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <img 
                      src="/lovable-uploads/8e46f01e-634c-4490-be90-9c313a1e92d1.png"
                      alt="Engine components protection - piston and gears with lubrication"
                      className="w-full max-w-sm mx-auto rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-500/20 to-transparent rounded-2xl pointer-events-none"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metalworking Fluids */}
      <section 
        id="metalworking"
        data-animate
        className={`py-24 bg-white relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.metalworking ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-adinos-navy mb-8">
                <Wrench className="inline-block w-16 h-16 mr-4 text-gray-600" />
                Metalworking Fluids
              </h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Machinex ZM */}
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-8 shadow-xl border border-emerald-100">
                <h3 className="text-3xl font-bold text-adinos-navy mb-6">Machinex ZM – Semi Synthetic Coolant</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xl font-bold text-adinos-navy mb-3">Applications:</h4>
                    <div className="flex items-start gap-3 bg-white/80 rounded-xl p-4">
                      <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">CNC machining, lathe work, milling, and grinding operations.</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-adinos-navy mb-3">Key Benefits:</h4>
                    <div className="space-y-3">
                      {[
                        'Delivers an optimal balance of cooling and lubrication for precision work',
                        'Low foam formulation for uninterrupted operations and superior surface finish',
                        'Biostable, clean, and operator friendly for long sump life'
                      ].map((benefit, index) => (
                        <div key={index} className="flex items-start gap-3 bg-white/80 rounded-xl p-3">
                          <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-1" />
                          <span className="text-gray-700 text-sm">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Cutnex SS */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 shadow-xl border border-amber-100">
                <h3 className="text-3xl font-bold text-adinos-navy mb-6">Cutnex SS – Straight Cutting Oil</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xl font-bold text-adinos-navy mb-3">Applications:</h4>
                    <div className="flex items-start gap-3 bg-white/80 rounded-xl p-4">
                      <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">Tapping, drilling, broaching, gear cutting, and high speed machining.</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-adinos-navy mb-3">Key Benefits:</h4>
                    <div className="space-y-3">
                      {[
                        'Neat oil with high pressure additives for tough operations',
                        'Reduces tool wear and heat generation under heavy loads',
                        'Ensures enhanced surface finish and longer tool life'
                      ].map((benefit, index) => (
                        <div key={index} className="flex items-start gap-3 bg-white/80 rounded-xl p-3">
                          <CheckCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-1" />
                          <span className="text-gray-700 text-sm">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emission Control Fluid */}
      <section 
        id="emission"
        data-animate
        className={`py-24 bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50 relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.emission ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-adinos-navy mb-8">
                <Shield className="inline-block w-16 h-16 mr-4 text-sky-600" />
                Emission Control Fluid
              </h2>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-white/50">
              <h3 className="text-3xl font-bold text-adinos-navy mb-8">Adinex Blue – AUS 32 / AdBlue (Diesel Exhaust Fluid)</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                  <h4 className="text-2xl font-bold text-adinos-navy mb-6">Applications:</h4>
                  <div className="flex items-start gap-4 bg-sky-50 rounded-xl p-4 mb-8">
                    <CheckCircle className="w-6 h-6 text-sky-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">Selective Catalytic Reduction (SCR) systems in diesel vehicles and equipment.</span>
                  </div>
                  
                  <h4 className="text-2xl font-bold text-adinos-navy mb-6">Key Benefits:</h4>
                  <div className="space-y-4">
                    {[
                      'Significantly reduces NOx emissions to meet stringent emission standards',
                      'ISO 22241 compliant formulation ensures system compatibility',
                      'Maintains long term reliability of SCR and emission control systems'
                    ].map((benefit, index) => (
                      <div key={index} className="flex items-start gap-4 bg-sky-50 rounded-xl p-4">
                        <CheckCircle className="w-6 h-6 text-sky-600 flex-shrink-0 mt-1" />
                        <span className="text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-center">
                  <div className="bg-sky-100 rounded-3xl p-8 text-center">
                    <Shield className="w-24 h-24 text-sky-600 mx-auto mb-4" />
                    <h4 className="text-2xl font-bold text-adinos-navy mb-4">ISO 22241 Compliant</h4>
                    <p className="text-gray-700">Meeting international standards for emission control systems</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Re-Refined Base Oils (RRBO) */}
      <section 
        id="rrbo"
        data-animate
        className={`py-24 bg-white relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.rrbo ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-adinos-navy mb-8">
                <FlaskConical className="inline-block w-16 h-16 mr-4 text-green-600" />
                Re-Refined Base Oils (RRBO)
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
                Sourced through advanced re-refining processes, these high purity base oils offer cost effective, sustainable alternatives for modern lubricants.
              </p>
            </div>

            {/* RRBO Comparison Image */}
            <div className="mb-16">
              <img 
                src="/lovable-uploads/6cc9a5df-9184-4073-ac75-2157afffcf51.png"
                alt="Comparison between used oil and RRBO"
                className="w-full max-w-4xl mx-auto rounded-3xl shadow-xl"
              />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* BASEtrAX - Group I */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 shadow-xl border border-green-100">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                  <h3 className="text-3xl font-bold text-adinos-navy">BASEtrAX – Group I (SN 150 / SN 500)</h3>
                </div>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xl font-bold text-adinos-navy mb-3">Applications:</h4>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3 bg-white/80 rounded-xl p-4">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                        <span className="text-gray-700">General purpose lubricants and process oils.</span>
                      </div>
                      <div className="flex items-start gap-3 bg-white/80 rounded-xl p-4">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                        <span className="text-gray-700">Suitable for automotive, industrial, and metalworking formulations.</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-adinos-navy mb-3">Key Benefits:</h4>
                    <div className="space-y-3">
                      {[
                        'Excellent oxidative stability for extended service life',
                        'Reliable performance across wide applications',
                        'Significantly lower environmental impact compared to virgin base oils'
                      ].map((benefit, index) => (
                        <div key={index} className="flex items-start gap-3 bg-white/80 rounded-xl p-3">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-1" />
                          <span className="text-gray-700 text-sm">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Rovonix - Group II */}
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-8 shadow-xl border border-emerald-100">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-4 h-4 bg-emerald-500 rounded-full"></div>
                  <h3 className="text-3xl font-bold text-adinos-navy">Rovonix – Group II (SN 500)</h3>
                </div>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xl font-bold text-adinos-navy mb-3">Applications:</h4>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3 bg-white/80 rounded-xl p-4">
                        <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-1" />
                        <span className="text-gray-700">Premium lubricant blending for automotive and industrial use.</span>
                      </div>
                      <div className="flex items-start gap-3 bg-white/80 rounded-xl p-4">
                        <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-1" />
                        <span className="text-gray-700">Ideal for high performance formulations demanding purity and stability.</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-adinos-navy mb-3">Key Benefits:</h4>
                    <div className="space-y-3">
                      {[
                        'Enhanced purity and color stability for consistent quality',
                        'Lower sulphur content ensuring improved performance',
                        'Sustainable choice supporting circular economy initiatives'
                      ].map((benefit, index) => (
                        <div key={index} className="flex items-start gap-3 bg-white/80 rounded-xl p-3">
                          <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-1" />
                          <span className="text-gray-700 text-sm">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-br from-adinos-navy via-blue-900 to-orange-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4xIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2EpIi8+PC9zdmc+')] opacity-30"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Maximize Equipment Life
              </span>
              <br />
              <span className="text-white">
                with Adinos Lubricants
              </span>
            </h2>
            
            <p className="text-xl text-gray-300 leading-relaxed mb-12">
              Partner with Adinos for comprehensive lubricant solutions that deliver superior protection, enhanced performance, and sustainable operations. Contact our experts to find the right products for your applications.
            </p>
            
            <Button 
              size="lg" 
              onClick={() => navigate('/contact')}
              className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-amber-600 hover:to-orange-600 text-white px-12 py-4 rounded-full text-lg font-semibold transform hover:scale-105 transition-all duration-300 shadow-xl"
            >
              Get Expert Consultation
              <ArrowRight className="ml-3 w-6 h-6" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LubricantSolutions;