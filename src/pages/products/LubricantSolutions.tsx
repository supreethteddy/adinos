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
                  <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 bg-clip-text text-transparent">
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
              <div className="bg-white rounded-2xl shadow-2xl border border-orange-200/50">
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
                
                <div className="p-8">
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
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Hydraulic Oils */}
              <Card className="overflow-hidden bg-white shadow-2xl border-0 hover:shadow-3xl transition-all duration-300">
                <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 p-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-2">
                      <Droplets className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white">Hydraulic Oils</h4>
                      <p className="text-white/90 text-sm">Torquon Series</p>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-0">
                  <div className="aspect-video relative overflow-hidden">
                    <img 
                      src="/lovable-uploads/55f8e421-fc06-4377-91ff-2e78278e2ec9.png"
                      alt="Construction equipment using hydraulic oils"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-cyan-600/20 via-transparent to-transparent"></div>
                    <div className="absolute bottom-3 left-3">
                      <div className="bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1">
                        <span className="text-cyan-700 font-semibold text-xs">TO 4, 10W</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6 space-y-4">
                    {/* Applications */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                        <h5 className="font-semibold text-gray-900 text-sm">Applications</h5>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-cyan-600 flex-shrink-0 mt-0.5" />
                          <p className="text-xs text-gray-600">Construction, mining & industrial equipment</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-cyan-600 flex-shrink-0 mt-0.5" />
                          <p className="text-xs text-gray-600">High load & temperature environments</p>
                        </div>
                      </div>
                    </div>
                    
                     {/* Key Benefits */}
                     <div>
                       <div className="flex items-center gap-2 mb-3">
                         <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                         <h5 className="font-semibold text-gray-900 text-sm">Key Benefits</h5>
                       </div>
                       <div className="space-y-2">
                         {[
                           'Excellent anti-wear protection',
                           'High oxidation stability',
                           'Maintains viscosity across temperatures'
                         ].map((benefit, index) => (
                           <div key={index} className="flex items-start gap-2">
                             <Shield className="w-4 h-4 text-cyan-600 flex-shrink-0 mt-0.5" />
                             <p className="text-xs text-gray-600">{benefit}</p>
                           </div>
                         ))}
                       </div>
                     </div>
                     
                     {/* Available Grades */}
                     <div>
                       <div className="flex items-center gap-2 mb-2">
                         <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                         <h5 className="font-semibold text-gray-900 text-sm">Available Grades</h5>
                       </div>
                       <div className="space-y-1">
                         <p className="text-xs text-gray-600">• TO 4, 10W - Torquon HT</p>
                         <p className="text-xs text-gray-600">• AW 46 - Torquon AW</p>
                         <p className="text-xs text-gray-600">• AW 68 - Torquon AW</p>
                       </div>
                     </div>
                  </div>
                </CardContent>
              </Card>

              {/* UTTO */}
              <Card className="overflow-hidden bg-white shadow-2xl border-0 hover:shadow-3xl transition-all duration-300">
                <div className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 p-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-2">
                      <Settings className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white">UTTO</h4>
                      <p className="text-white/90 text-sm">Trionex Series</p>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-0">
                  <div className="aspect-video relative overflow-hidden">
                    <img 
                      src="/lovable-uploads/db70bc2d-1d84-460a-8e23-f90da9cf964c.png"
                      alt="Agricultural tractor for UTTO applications"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-green-600/20 via-transparent to-transparent"></div>
                    <div className="absolute bottom-3 left-3">
                      <div className="bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1">
                        <span className="text-green-700 font-semibold text-xs">GL 4, 10W 30 / 80W</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6 space-y-4">
                    {/* Applications */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <h5 className="font-semibold text-gray-900 text-sm">Applications</h5>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-gray-600">Agricultural tractors with combined transmission, hydraulics & wet brake systems</p>
                      </div>
                    </div>
                    
                     {/* Key Benefits */}
                     <div>
                       <div className="flex items-center gap-2 mb-3">
                         <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                         <h5 className="font-semibold text-gray-900 text-sm">Key Benefits</h5>
                       </div>
                       <div className="space-y-2">
                         {[
                           'Versatile multi-purpose performance',
                           'Reduces brake chatter and noise',
                           'Protects components from wear & rust'
                         ].map((benefit, index) => (
                           <div key={index} className="flex items-start gap-2">
                             <Shield className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                             <p className="text-xs text-gray-600">{benefit}</p>
                           </div>
                         ))}
                       </div>
                     </div>
                     
                     {/* Available Grades */}
                     <div>
                       <div className="flex items-center gap-2 mb-2">
                         <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                         <h5 className="font-semibold text-gray-900 text-sm">Available Grades</h5>
                       </div>
                       <div className="space-y-1">
                         <p className="text-xs text-gray-600">• GL 4, 10W 30 - Trionex</p>
                         <p className="text-xs text-gray-600">• GL 4, 80W - Trionex</p>
                         <p className="text-xs text-gray-600">• Trionex S</p>
                       </div>
                     </div>
                  </div>
                </CardContent>
              </Card>

              {/* ATF */}
              <Card className="overflow-hidden bg-white shadow-2xl border-0 hover:shadow-3xl transition-all duration-300">
                <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-violet-600 p-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-2">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white">ATF</h4>
                      <p className="text-white/90 text-sm">Tranzion Series</p>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-0">
                  <div className="aspect-video relative overflow-hidden">
                    <img 
                      src="/lovable-uploads/5549258e-19a8-454e-9480-45906047bf1d.png"
                      alt="Transmission parts and automotive components"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 via-transparent to-transparent"></div>
                    <div className="absolute bottom-3 left-3">
                      <div className="bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1">
                        <span className="text-purple-700 font-semibold text-xs">DEX III / DEX IV</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6 space-y-4">
                    {/* Applications */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <h5 className="font-semibold text-gray-900 text-sm">Applications</h5>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-gray-600">Automatic transmissions in commercial vehicles, passenger cars & equipment</p>
                      </div>
                    </div>
                    
                    {/* Key Benefits */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <h5 className="font-semibold text-gray-900 text-sm">Key Benefits</h5>
                      </div>
                      <div className="space-y-2">
                        {[
                          'Smooth shifting with oxidation resistance',
                          'Protects seals & components',
                          'Extended service life performance'
                        ].map((benefit, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <Shield className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                            <p className="text-xs text-gray-600">{benefit}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Grades */}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <h5 className="font-semibold text-gray-900 text-sm">Available Grades</h5>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-gray-600">• Tranzion DX III (DEX III)</p>
                        <p className="text-xs text-gray-600">• Tranzion DX IV (DEX IV)</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Industrial Lubricants */}
      <section 
        id="industrial"
        data-animate
        className={`py-16 bg-white relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.industrial ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-adinos-navy mb-2">
                Industrial Lubricants
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>
            
            {/* Hydraulic Oils Section */}
            <div className="mb-16">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-1">
                  <div className="relative group">
                    <img 
                      src="/lovable-uploads/ef15d7e6-c332-4e0c-917f-08b5492a030b.png"
                      alt="Industrial hydraulic systems"
                      className="w-full h-64 object-cover rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-xl"></div>
                  </div>
                </div>
                
                <div className="lg:col-span-2 space-y-6">
                  <div className="border-l-4 border-blue-500 pl-6">
                    <h3 className="text-2xl font-bold text-adinos-navy mb-4">Hydraulic Oils (Hydrranex Series)</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-adinos-navy mb-2">Applications</h4>
                        <p className="text-gray-700">Hydraulic systems in factories, presses, injection molding, and construction equipment.</p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-adinos-navy mb-2">Key Benefits</h4>
                        <ul className="text-gray-700 space-y-1">
                          <li>• Excellent wear protection and thermal stability</li>
                          <li>• Maintains performance under heavy loads and high temperatures</li>
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-adinos-navy mb-2">Grades Available</h4>
                        <p className="text-gray-700">Hydrranex EPZ – HLP 46/68 | Hydrranex HVZ – HVLP 46/68</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Gear Oils Section */}
            <div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2 space-y-6 order-2 lg:order-1">
                  <div className="border-l-4 border-slate-500 pl-6">
                    <h3 className="text-2xl font-bold text-adinos-navy mb-4">Gear Oils (Gearon XP Series)</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-adinos-navy mb-2">Applications</h4>
                        <p className="text-gray-700">Industrial gearboxes, enclosed gears, and circulating systems.</p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-adinos-navy mb-2">Key Benefits</h4>
                        <ul className="text-gray-700 space-y-1">
                          <li>• High load carrying capacity and anti scuff protection</li>
                          <li>• Resists oxidation and sludge formation for extended drain intervals</li>
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-adinos-navy mb-2">Grades Available</h4>
                        <p className="text-gray-700">Gearon XP – CLP 320 | Gearon XP – CLP 150</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="lg:col-span-1 order-1 lg:order-2">
                  <div className="relative group">
                    <img 
                      src="/lovable-uploads/ce85cf69-9b6f-41b9-9a41-ca8aa8bb30f2.png"
                      alt="Transparent gear transmission system"
                      className="w-full h-64 object-cover rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-xl"></div>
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
        className={`py-16 bg-gray-50 relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.metalworking ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-adinos-navy mb-2">
                Metalworking Fluids
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>
            
            {/* Machinex ZM Section */}
            <div className="mb-16">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-1">
                  <div className="relative group">
                    <img 
                      src="/lovable-uploads/1eb4904d-e675-4b69-83f5-47145de701b7.png"
                      alt="CNC machining with coolant fluid"
                      className="w-full h-64 object-cover rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-xl"></div>
                  </div>
                </div>
                
                <div className="lg:col-span-2 space-y-6">
                  <div className="border-l-4 border-emerald-500 pl-6">
                    <h3 className="text-2xl font-bold text-adinos-navy mb-4">Machinex ZM – Semi Synthetic Coolant</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-adinos-navy mb-2">Applications</h4>
                        <p className="text-gray-700">CNC machining, lathe work, milling, and grinding operations.</p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-adinos-navy mb-2">Key Benefits</h4>
                        <ul className="text-gray-700 space-y-1">
                          <li>• Delivers an optimal balance of cooling and lubrication for precision work</li>
                          <li>• Low foam formulation for uninterrupted operations and superior surface finish</li>
                          <li>• Biostable, clean, and operator friendly for long sump life</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Cutnex SS Section */}
            <div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2 space-y-6 order-2 lg:order-1">
                  <div className="border-l-4 border-amber-500 pl-6">
                    <h3 className="text-2xl font-bold text-adinos-navy mb-4">Cutnex SS – Straight Cutting Oil</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-adinos-navy mb-2">Applications</h4>
                        <p className="text-gray-700">Tapping, drilling, broaching, gear cutting, and high speed machining.</p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-adinos-navy mb-2">Key Benefits</h4>
                        <ul className="text-gray-700 space-y-1">
                          <li>• Neat oil with high pressure additives for tough operations</li>
                          <li>• Reduces tool wear and heat generation under heavy loads</li>
                          <li>• Ensures enhanced surface finish and longer tool life</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="lg:col-span-1 order-1 lg:order-2">
                  <div className="relative group">
                    <img 
                      src="/lovable-uploads/6b49db42-d857-43ea-a05e-d7ca082537a3.png"
                      alt="Precision gear cutting with lubricant oil"
                      className="w-full h-64 object-cover rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-xl"></div>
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
        className={`py-16 bg-white relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.emission ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-adinos-navy mb-2">
                Emission Control Fluid
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              <div className="lg:col-span-1">
                <div className="relative group">
                  <img 
                    src="/lovable-uploads/6fcb8d89-6dc6-4821-b59f-3203f57e9279.png"
                    alt="DEF 32 Diesel Exhaust Fluid system"
                    className="w-full h-64 object-cover rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-xl"></div>
                </div>
              </div>
              
              <div className="lg:col-span-2 space-y-6">
                <div className="border-l-4 border-sky-500 pl-6">
                  <h3 className="text-2xl font-bold text-adinos-navy mb-4">Adinex Blue – AUS 32 / AdBlue (Diesel Exhaust Fluid)</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-adinos-navy mb-2">Applications</h4>
                      <p className="text-gray-700">Selective Catalytic Reduction (SCR) systems in diesel vehicles and equipment.</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-adinos-navy mb-2">Key Benefits</h4>
                      <ul className="text-gray-700 space-y-1">
                        <li>• Significantly reduces NOx emissions to meet stringent emission standards</li>
                        <li>• ISO 22241 compliant formulation ensures system compatibility</li>
                        <li>• Maintains long term reliability of SCR and emission control systems</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-adinos-navy mb-2">Compliance</h4>
                      <p className="text-gray-700">ISO 22241 Compliant - Meeting international standards for emission control systems</p>
                    </div>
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
        className={`py-16 bg-gray-50 relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.rrbo ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-adinos-navy mb-2">
                Re-Refined Base Oils (RRBO)
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto mb-4"></div>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                Sourced through advanced re-refining processes, these high purity base oils offer cost effective, sustainable alternatives for modern lubricants.
              </p>
            </div>

            {/* RRBO Process Image */}
            <div className="mb-16 text-center">
              <div className="relative inline-block">
                <img 
                  src="/lovable-uploads/e1d80100-3f17-45ac-bef6-73b27ff2ccbd.png"
                  alt="Re-refining process - from industrial processing to refined base oil"
                  className="w-full max-w-4xl mx-auto h-auto object-contain rounded-xl shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent rounded-xl"></div>
              </div>
            </div>
            
            {/* BASEtrAX - Group I */}
            <div className="mb-20">
              <Card className="overflow-hidden bg-white shadow-2xl border-0 hover:shadow-3xl transition-all duration-300">
                <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                        <FlaskConical className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-white">BASEtrAX</h3>
                        <p className="text-white/90 text-lg">Group I Base Oils (SN 150 / SN 500)</p>
                      </div>
                    </div>
                    <div className="hidden lg:flex items-center gap-3">
                      <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2">
                        <span className="text-white/90 text-sm font-medium">Re-Refined Excellence</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
                    {/* Image Section */}
                    <div className="lg:col-span-2 relative">
                      <div className="aspect-[4/3] lg:aspect-auto lg:h-full relative overflow-hidden">
                        <img 
                          src="/lovable-uploads/e7682cce-ef75-4d2a-8e7f-ca3d58b194be.png"
                          alt="Group I Base Oils laboratory testing - Excellent Oxidative Stability"
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-emerald-600/20 via-transparent to-transparent"></div>
                        <div className="absolute bottom-4 left-4">
                          <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
                            <span className="text-emerald-700 font-semibold text-sm">Laboratory Tested</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Content Section */}
                    <div className="lg:col-span-3 p-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
                        {/* Applications */}
                        <div className="space-y-4">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                            <h4 className="text-xl font-bold text-gray-900">Applications</h4>
                          </div>
                          <div className="space-y-3">
                            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                              <div className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                                <div>
                                  <p className="font-medium text-gray-900 mb-1">General Purpose Lubricants</p>
                                  <p className="text-sm text-gray-600">Process oils and industrial applications</p>
                                </div>
                              </div>
                            </div>
                            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                              <div className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                                <div>
                                  <p className="font-medium text-gray-900 mb-1">Multi-Industry Formulations</p>
                                  <p className="text-sm text-gray-600">Automotive, industrial, and metalworking</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Key Benefits */}
                        <div className="space-y-4">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                            <h4 className="text-xl font-bold text-gray-900">Key Benefits</h4>
                          </div>
                          <div className="space-y-3">
                            {[
                              { title: 'Oxidative Stability', desc: 'Extended service life performance' },
                              { title: 'Wide Application Range', desc: 'Reliable across diverse uses' },
                              { title: 'Environmental Impact', desc: 'Significantly lower than virgin oils' }
                            ].map((benefit, index) => (
                              <div key={index} className="flex items-start gap-3 p-3 hover:bg-emerald-50 rounded-lg transition-colors">
                                <Shield className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                                <div>
                                  <p className="font-medium text-gray-900 text-sm">{benefit.title}</p>
                                  <p className="text-xs text-gray-600">{benefit.desc}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Rovonix - Group II */}
            <div>
              <Card className="overflow-hidden bg-white shadow-2xl border-0 hover:shadow-3xl transition-all duration-300">
                <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                        <Zap className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-white">Rovonix</h3>
                        <p className="text-white/90 text-lg">Group II Base Oils (SN 500)</p>
                      </div>
                    </div>
                    <div className="hidden lg:flex items-center gap-3">
                      <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2">
                        <span className="text-white/90 text-sm font-medium">Premium Quality</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
                    {/* Content Section */}
                    <div className="lg:col-span-3 p-8 order-2 lg:order-1">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
                        {/* Applications */}
                        <div className="space-y-4">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                            <h4 className="text-xl font-bold text-gray-900">Applications</h4>
                          </div>
                          <div className="space-y-3">
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                              <div className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                <div>
                                  <p className="font-medium text-gray-900 mb-1">Premium Lubricant Blending</p>
                                  <p className="text-sm text-gray-600">Automotive and industrial applications</p>
                                </div>
                              </div>
                            </div>
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                              <div className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                <div>
                                  <p className="font-medium text-gray-900 mb-1">High Performance Formulations</p>
                                  <p className="text-sm text-gray-600">Demanding purity and stability requirements</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Key Benefits */}
                        <div className="space-y-4">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                            <h4 className="text-xl font-bold text-gray-900">Key Benefits</h4>
                          </div>
                          <div className="space-y-3">
                            {[
                              { title: 'Enhanced Purity', desc: 'Superior color stability and consistency' },
                              { title: 'Lower Sulfur Content', desc: 'Improved performance characteristics' },
                              { title: 'Sustainable Choice', desc: 'Supporting circular economy initiatives' }
                            ].map((benefit, index) => (
                              <div key={index} className="flex items-start gap-3 p-3 hover:bg-blue-50 rounded-lg transition-colors">
                                <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                <div>
                                  <p className="font-medium text-gray-900 text-sm">{benefit.title}</p>
                                  <p className="text-xs text-gray-600">{benefit.desc}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Image Section */}
                    <div className="lg:col-span-2 relative order-1 lg:order-2">
                      <div className="aspect-[4/3] lg:aspect-auto lg:h-full relative overflow-hidden">
                        <img 
                          src="/lovable-uploads/cbe13211-d6a8-49b9-8585-ae6c52eb50f6.png"
                          alt="Rovonix Group II base oil laboratory testing and quality control"
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 via-transparent to-transparent"></div>
                        <div className="absolute bottom-4 right-4">
                          <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
                            <span className="text-blue-700 font-semibold text-sm">Quality Control</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default LubricantSolutions;