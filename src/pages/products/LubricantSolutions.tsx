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
        {/* Banner Image Background */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/11a1a9dc-2f9b-4c65-b580-883981107cd1.png"
            alt="Adinos lubricant products - Pure Grit. Pure Performance."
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
          <div className="absolute top-1/4 left-10 w-40 h-40 bg-gradient-to-r from-orange-400/30 to-amber-400/30 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-gradient-to-r from-yellow-400/25 to-orange-400/25 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/3 w-28 h-28 bg-gradient-to-r from-amber-400/25 to-yellow-400/25 rounded-full blur-2xl animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/3 right-1/4 w-20 h-20 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 rounded-full blur-xl animate-float" style={{ animationDelay: '3s' }}></div>
        </div>
        
        <div className="relative h-screen flex items-center justify-center z-10">
          <div className="max-w-4xl mx-auto text-center px-4">
            <div className="animate-fade-in">
              {/* Card Container */}
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-white/20">
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8 leading-tight">
                  <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
                    Lubricant Solutions
                  </span>
                </h1>
                
                <h2 className="text-xl md:text-3xl lg:text-4xl font-semibold text-adinos-navy">
                  Maximum Protection & Performance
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
          <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-orange-400/20 to-amber-400/20 rounded-full blur-2xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gradient-to-r from-amber-400/15 to-yellow-400/15 rounded-full blur-xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            {/* Decorative top element */}
            <div className="flex justify-center items-center gap-3 mb-8">
              <div className="w-12 h-0.5 bg-gradient-to-r from-orange-400 to-amber-500 rounded-full"></div>
              <div className="w-3 h-3 bg-gradient-to-r from-orange-400 to-amber-500 rounded-full animate-pulse"></div>
              <div className="w-12 h-0.5 bg-gradient-to-r from-orange-400 to-amber-500 rounded-full"></div>
            </div>
            
            {/* Enhanced text container */}
            <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl border border-gray-200/50 group hover:shadow-2xl transition-all duration-700">
              {/* Inner decorative elements */}
              <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-orange-100/50 to-amber-100/50 rounded-full -translate-x-10 -translate-y-10 group-hover:scale-125 transition-transform duration-700"></div>
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br from-yellow-100/50 to-orange-100/50 rounded-full translate-x-12 translate-y-12 group-hover:scale-110 transition-transform duration-700"></div>
              
              <div className="relative z-10">
                <p className="text-lg md:text-xl lg:text-2xl text-gray-700 leading-relaxed font-medium">
                  Adinos offers a full spectrum of lubricant solutions designed to maximize equipment life, improve operational efficiency, and support sustainability across industries. Our products meet rigorous standards for performance and reliability.
                </p>
              </div>
            </div>
            
            {/* Decorative bottom element */}
            <div className="flex justify-center items-center gap-3 mt-8">
              <div className="w-8 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full"></div>
              <div className="w-2 h-2 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full"></div>
              <div className="w-8 h-0.5 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full"></div>
            </div>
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
                        <h3 className="text-3xl font-bold text-white">HDDO – Heavy Duty Diesel Engine Oils</h3>
                        <p className="text-white/90 text-lg">Premium Protection Series</p>
                      </div>
                    </div>
                    <div className="hidden lg:block">
                      <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2">
                        <span className="text-white/90 text-sm font-medium">Premium Grade</span>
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
                            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                            Applications
                          </h4>
                          <div className="space-y-3">
                            <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg border-l-4 border-orange-500">
                              <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700 text-sm">Designed for on road and off road diesel engines, heavy trucks, construction equipment, agricultural machinery, and gensets</span>
                            </div>
                            <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg border-l-4 border-orange-500">
                              <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700 text-sm">Suitable for fleets operating under high loads, long drain intervals, and varying climates</span>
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
                              'High thermal and oxidation stability for longer oil life',
                              'Maintains engine cleanliness and reduces deposits',
                              'Helps reduce emissions and improves fuel economy'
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
                          <div className="space-y-3">
                            <div className="bg-white rounded-lg p-3 shadow-sm border border-orange-100">
                              <div className="flex justify-between items-center">
                                <span className="font-bold text-adinos-navy">Engenova CKX / Powerdrive</span>
                                <span className="text-orange-600 font-medium">CK 4, 10W 40</span>
                              </div>
                            </div>
                            <div className="bg-white rounded-lg p-3 shadow-sm border border-orange-100">
                              <div className="flex justify-between items-center">
                                <span className="font-bold text-adinos-navy">Engenova CKX</span>
                                <span className="text-orange-600 font-medium">CK 4, 15W 40</span>
                              </div>
                            </div>
                            <div className="bg-white rounded-lg p-3 shadow-sm border border-orange-100">
                              <div className="flex justify-between items-center">
                                <span className="font-bold text-adinos-navy">Engenova CIX</span>
                                <span className="text-orange-600 font-medium">CI 4+, 10W 40</span>
                              </div>
                            </div>
                            <div className="bg-white rounded-lg p-3 shadow-sm border border-orange-100">
                              <div className="flex justify-between items-center">
                                <span className="font-bold text-adinos-navy">Engenova CIX</span>
                                <span className="text-orange-600 font-medium">CI 4+, 15W 40</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Image Section - Full Visibility */}
                  <div className="lg:col-span-1 relative min-h-[420px] lg:min-h-full group">
                    <div className="absolute inset-0 lg:rounded-r-2xl overflow-hidden ring-1 ring-border/50 shadow-2xl">
                      <img 
                        src="/lovable-uploads/296f6e02-75c0-41cd-a502-fa2e1718035c.png"
                        alt="Constant protection for heavy-duty engines with ADINOS lubricants"
                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out will-change-transform saturate-110 contrast-105 group-hover:scale-105 group-hover:saturate-125 group-hover:brightness-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-background/40 via-transparent to-transparent lg:bg-gradient-to-l lg:from-background/40 lg:via-transparent lg:to-transparent"></div>
                      <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-primary/30 to-transparent"></div>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 lg:bottom-8 lg:left-8 lg:right-8">
                      <div className="bg-background/80 backdrop-blur-md rounded-xl p-4 border border-border/60 shadow-lg">
                        <h5 className="font-bold text-adinos-navy text-sm mb-1">Heavy Duty Performance</h5>
                        <p className="text-xs text-muted-foreground">Engineered for demanding diesel applications</p>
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
                  <h4 className="text-2xl font-bold text-adinos-navy">Hydraulic Oils (Hydrranex Series)</h4>
                </div>
                
                <div className="mb-6">
                  <img 
                    src="/lovable-uploads/b33a7642-327f-4dd3-af35-736f50aed380.png"
                    alt="Industrial hydraulic equipment and systems"
                    className="w-full h-40 object-cover rounded-xl"
                  />
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white/80 rounded-xl p-4">
                    <p className="font-semibold text-adinos-navy mb-2">Applications:</p>
                    <p className="text-sm text-gray-700">Hydraulic systems in factories, presses, injection molding, and construction equipment.</p>
                  </div>
                  <div className="bg-white/80 rounded-xl p-4">
                    <p className="font-semibold text-adinos-navy mb-2">Grades:</p>
                    <p className="text-sm text-gray-700">Hydrranex EPZ – HLP 46/68<br />Hydrranex HVZ – HVLP 46/68</p>
                  </div>
                </div>
              </div>

              {/* Gear Oils */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 shadow-xl border border-green-100">
                <div className="flex items-center gap-3 mb-6">
                  <Cog className="w-10 h-10 text-green-600" />
                  <h4 className="text-2xl font-bold text-adinos-navy">Gear Oils (Gearon XP Series)</h4>
                </div>
                
                <div className="mb-6">
                  <img 
                    src="/lovable-uploads/dd1c05dc-3c8b-41c2-ac40-c4fd5cc79e38.png"
                    alt="Precision gear assembly and transmission components"
                    className="w-full h-40 object-cover rounded-xl"
                  />
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white/80 rounded-xl p-4">
                    <p className="font-semibold text-adinos-navy mb-2">Applications:</p>
                    <p className="text-sm text-gray-700">Industrial gearboxes, enclosed gears, and circulating systems.</p>
                  </div>
                  <div className="bg-white/80 rounded-xl p-4">
                    <p className="font-semibold text-adinos-navy mb-2">Grades:</p>
                    <p className="text-sm text-gray-700">Gearon XP – CLP 320<br />Gearon XP – CLP 150</p>
                  </div>
                </div>
              </div>

              {/* ATF */}
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-3xl p-8 shadow-xl border border-purple-100">
                <div className="flex items-center gap-3 mb-6">
                  <Zap className="w-10 h-10 text-purple-600" />
                  <h4 className="text-2xl font-bold text-adinos-navy">ATF (Tranzion Series)</h4>
                </div>
                
                <div className="mb-6">
                  <img 
                    src="/lovable-uploads/5549258e-19a8-454e-9480-45906047bf1d.png"
                    alt="Transmission parts and automotive components"
                    className="w-full h-40 object-cover rounded-xl"
                  />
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
        className={`py-32 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.industrial ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-gradient-to-r from-cyan-400/15 to-blue-400/15 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            
            {/* Enhanced Section Header */}
            <div className="text-center mb-20">
              <div className="flex justify-center items-center gap-4 mb-8">
                <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-cyan-400 rounded-full"></div>
                <div className="bg-gradient-to-r from-cyan-400 to-blue-400 p-4 rounded-2xl shadow-2xl">
                  <Factory className="w-12 h-12 text-white" />
                </div>
                <div className="w-16 h-0.5 bg-gradient-to-l from-transparent to-cyan-400 rounded-full"></div>
              </div>
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
                Industrial Lubricants
              </h2>
              <div className="max-w-3xl mx-auto">
                <p className="text-xl md:text-2xl text-blue-100 leading-relaxed font-light">
                  Advanced formulations engineered for the most demanding industrial applications, 
                  delivering unmatched performance and reliability.
                </p>
              </div>
            </div>

            {/* Product Cards Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
              
              {/* Hydraulic Oils Card */}
              <div className="group relative">
                <div className="bg-gradient-to-br from-white/95 to-white/90 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden transition-all duration-700 hover:shadow-cyan-500/25 hover:scale-[1.02] hover:border-cyan-300/30">
                  
                  {/* Card Header with Image */}
                  <div className="relative h-80 overflow-hidden">
                    <img 
                      src="/lovable-uploads/d84231fc-2aa6-437f-ab93-ff74c9668a98.png"
                      alt="Industrial hydraulic equipment and systems"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                    
                    {/* Floating Icon */}
                    <div className="absolute top-6 left-6">
                      <div className="bg-cyan-500/90 backdrop-blur-lg p-3 rounded-2xl shadow-xl">
                        <Droplets className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    
                    {/* Title Overlay */}
                    <div className="absolute bottom-6 left-6 right-6">
                      <h3 className="text-3xl lg:text-4xl font-bold text-white mb-2 leading-tight">
                        Hydraulic Oils
                      </h3>
                      <p className="text-cyan-100 text-lg font-medium">Hydrranex Series</p>
                    </div>
                  </div>
                  
                  {/* Card Content */}
                  <div className="p-8 space-y-8">
                    
                    {/* Applications */}
                    <div className="space-y-4">
                      <h4 className="text-2xl font-bold text-adinos-navy flex items-center gap-3">
                        <div className="w-2 h-8 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full"></div>
                        Applications
                      </h4>
                      <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-6 border border-cyan-200/50">
                        <div className="flex items-start gap-4">
                          <div className="bg-cyan-500 p-2 rounded-full flex-shrink-0 mt-1">
                            <CheckCircle className="w-5 h-5 text-white" />
                          </div>
                          <p className="text-gray-700 leading-relaxed">
                            Hydraulic systems in factories, presses, injection molding, and construction equipment.
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Key Benefits */}
                    <div className="space-y-4">
                      <h4 className="text-2xl font-bold text-adinos-navy flex items-center gap-3">
                        <div className="w-2 h-8 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full"></div>
                        Key Benefits
                      </h4>
                      <div className="space-y-3">
                        {[
                          'Excellent wear protection and thermal stability',
                          'Maintains performance under heavy loads and high temperatures'
                        ].map((benefit, index) => (
                          <div key={index} className="flex items-start gap-4 bg-gradient-to-r from-cyan-50/70 to-blue-50/70 rounded-xl p-4 border border-cyan-100/50 hover:border-cyan-200 transition-colors">
                            <div className="bg-cyan-500 p-1.5 rounded-full flex-shrink-0 mt-0.5">
                              <CheckCircle className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-gray-700 leading-relaxed">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Grades */}
                    <div className="space-y-4">
                      <h4 className="text-2xl font-bold text-adinos-navy flex items-center gap-3">
                        <div className="w-2 h-8 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full"></div>
                        Grades Available
                      </h4>
                      <div className="bg-gradient-to-br from-cyan-50 to-blue-100 rounded-2xl p-6 border border-cyan-200/50">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center bg-white/80 rounded-lg p-3 shadow-sm">
                            <span className="font-semibold text-adinos-navy">Hydrranex EPZ</span>
                            <span className="text-cyan-600 font-medium">HLP 46/68</span>
                          </div>
                          <div className="flex justify-between items-center bg-white/80 rounded-lg p-3 shadow-sm">
                            <span className="font-semibold text-adinos-navy">Hydrranex HVZ</span>
                            <span className="text-cyan-600 font-medium">HVLP 46/68</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Gear Oils Card */}
              <div className="group relative">
                <div className="bg-gradient-to-br from-white/95 to-white/90 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden transition-all duration-700 hover:shadow-orange-500/25 hover:scale-[1.02] hover:border-orange-300/30">
                  
                  {/* Card Header with Image */}
                  <div className="relative h-80 overflow-hidden">
                    <img 
                      src="/lovable-uploads/e9e3f5bf-9597-4e10-be53-96fe5ea1eb75.png"
                      alt="Precision gear assembly and transmission components"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                    
                    {/* Floating Icon */}
                    <div className="absolute top-6 left-6">
                      <div className="bg-orange-500/90 backdrop-blur-lg p-3 rounded-2xl shadow-xl">
                        <Cog className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    
                    {/* Title Overlay */}
                    <div className="absolute bottom-6 left-6 right-6">
                      <h3 className="text-3xl lg:text-4xl font-bold text-white mb-2 leading-tight">
                        Gear Oils
                      </h3>
                      <p className="text-orange-100 text-lg font-medium">Gearon XP Series</p>
                    </div>
                  </div>
                  
                  {/* Card Content */}
                  <div className="p-8 space-y-8">
                    
                    {/* Applications */}
                    <div className="space-y-4">
                      <h4 className="text-2xl font-bold text-adinos-navy flex items-center gap-3">
                        <div className="w-2 h-8 bg-gradient-to-b from-orange-400 to-red-500 rounded-full"></div>
                        Applications
                      </h4>
                      <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-6 border border-orange-200/50">
                        <div className="flex items-start gap-4">
                          <div className="bg-orange-500 p-2 rounded-full flex-shrink-0 mt-1">
                            <CheckCircle className="w-5 h-5 text-white" />
                          </div>
                          <p className="text-gray-700 leading-relaxed">
                            Industrial gearboxes, enclosed gears, and circulating systems.
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Key Benefits */}
                    <div className="space-y-4">
                      <h4 className="text-2xl font-bold text-adinos-navy flex items-center gap-3">
                        <div className="w-2 h-8 bg-gradient-to-b from-orange-400 to-red-500 rounded-full"></div>
                        Key Benefits
                      </h4>
                      <div className="space-y-3">
                        {[
                          'High load carrying capacity and anti scuff protection',
                          'Resists oxidation and sludge formation for extended drain intervals'
                        ].map((benefit, index) => (
                          <div key={index} className="flex items-start gap-4 bg-gradient-to-r from-orange-50/70 to-red-50/70 rounded-xl p-4 border border-orange-100/50 hover:border-orange-200 transition-colors">
                            <div className="bg-orange-500 p-1.5 rounded-full flex-shrink-0 mt-0.5">
                              <CheckCircle className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-gray-700 leading-relaxed">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Grades */}
                    <div className="space-y-4">
                      <h4 className="text-2xl font-bold text-adinos-navy flex items-center gap-3">
                        <div className="w-2 h-8 bg-gradient-to-b from-orange-400 to-red-500 rounded-full"></div>
                        Grades Available
                      </h4>
                      <div className="bg-gradient-to-br from-orange-50 to-red-100 rounded-2xl p-6 border border-orange-200/50">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center bg-white/80 rounded-lg p-3 shadow-sm">
                            <span className="font-semibold text-adinos-navy">Gearon XP</span>
                            <span className="text-orange-600 font-medium">CLP 320</span>
                          </div>
                          <div className="flex justify-between items-center bg-white/80 rounded-lg p-3 shadow-sm">
                            <span className="font-semibold text-adinos-navy">Gearon XP</span>
                            <span className="text-orange-600 font-medium">CLP 150</span>
                          </div>
                        </div>
                      </div>
                    </div>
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
                
                <div className="mb-6">
                  <img 
                    src="/lovable-uploads/a1349930-f0b6-49b2-9fbd-235c262e68fc.png"
                    alt="CNC machining operation with semi-synthetic coolant"
                    className="w-full h-48 object-cover rounded-xl"
                  />
                </div>
                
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
                
                <div className="mb-6">
                  <img 
                    src="/lovable-uploads/1a031b7e-02d4-456f-a643-f04f7eabc5d1.png"
                    alt="Precision gear cutting with straight cutting oil"
                    className="w-full h-48 object-cover rounded-xl"
                  />
                </div>
                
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