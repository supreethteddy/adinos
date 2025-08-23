import React, { useEffect, useState } from 'react';
import { Fuel, ArrowLeft, Leaf, Snowflake, Shield, Zap, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';

interface VisibilityState {
  renewable: boolean;
  additives: boolean;
}

const FuelSolutions = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    renewable: false,
    additives: false,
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

  const renewableFuels = [
    {
      icon: '🌱',
      name: 'NeoFuel — B100 Biodiesel',
      description: 'A clean-burning, renewable fuel that significantly reduces harmful emissions and supports carbon-conscious operations across industrial and commercial sectors.',
      benefits: [
        'Helps lower carbon footprint',
        'Reduces NOx, CO₂, and particulate matter',
        'Ideal for transport, mining & power generation'
      ]
    },
    {
      icon: '❄️',
      name: 'NeuDiesel — Distilled Premium Biodiesel',
      description: 'A high-purity, low-moisture biodiesel formulated for cleaner combustion and low-emission performance, even in colder climates or demanding environments.',
      benefits: [
        'Reduced emissions, cleaner burn',
        'Excellent cold flow & storage stability',
        'Suitable for high-performance applications'
      ]
    }
  ];

  const additiveCategories = [
    {
      icon: Zap,
      title: 'Performance & Efficiency Enhancers',
      products: [
        {
          name: 'Boostane-X – Cetane Improver (Diesel)',
          description: 'Enhances ignition quality and combustion efficiency, helping reduce emissions and improve fuel economy.'
        },
        {
          name: 'BOOSTRON – Octane Booster (Gasoline)',
          description: 'Increases octane number to prevent knocking and improve power output in high-performance engines.'
        },
        {
          name: 'Dynafuel M – Multi-functional Biodegradable Additive',
          description: 'A green, all-in-one additive that boosts lubricity, improves combustion, and extends storage life.'
        }
      ]
    },
    {
      icon: Snowflake,
      title: 'Cold Flow & Stability Solutions',
      products: [
        {
          name: 'Zyfrost – CFPP Improver',
          description: 'Prevents gelling in diesel and biodiesel fuels at low temperatures, ensuring smooth flow and cold-start performance.'
        },
        {
          name: 'Oxiguard Series – Antioxidants for Fuel Stability',
          description: 'Protects diesel, biodiesel, and gasoline from oxidation, sludge formation, and degradation during storage. Variants: Oxiguard D (Diesel), Oxiguard B (Biodiesel), Oxiguard G (Gasoline)'
        }
      ]
    },
    {
      icon: Shield,
      title: 'Protection & System Integrity',
      products: [
        {
          name: 'Triboost – Lubricity Additive',
          description: 'Enhances fuel lubricity to protect injectors and fuel system components, especially in ULSD environments.'
        },
        {
          name: 'CorroShield-Corrosion Inhibitor',
          description: 'Prevents rust and corrosion in storage tanks and pipelines, ensuring long-term system integrity (Gasoline & Diesel compatible).'
        },
        {
          name: 'Demulsol – Demulsifier',
          description: 'Quickly separates water from fuel to prevent microbial growth and corrosion — critical for fuel purity in humid conditions.'
        },
        {
          name: 'Condistat – Conductivity Improver',
          description: 'Restores electrical conductivity in ultra-low sulfur fuels to prevent static discharge during fuel transfer and storage.'
        }
      ]
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section with Background Image */}
      <section className="relative min-h-screen">
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/3b5dfd05-6ff9-4c94-9cbf-4740f730d8cc.png"
            alt="Adinos eco-friendly fuel station"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-transparent"></div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-20 h-20 bg-adinos-green/20 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute top-40 right-20 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-emerald-400/30 rounded-full blur-lg animate-pulse delay-2000"></div>
        </div>
        
        <div className="relative h-screen flex items-center justify-center z-10">
          <div className="max-w-6xl mx-auto text-center text-white px-4">
            <Button 
              onClick={() => navigate('/products')}
              variant="outline"
              className="mb-8 border-white/30 text-blue-400 hover:bg-white hover:text-adinos-navy backdrop-blur-sm bg-white/10 transition-all duration-300"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Products
            </Button>
            
            
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-8xl font-bold mb-12 leading-tight">
              <span className="bg-gradient-to-r from-adinos-green via-emerald-400 to-cyan-400 bg-clip-text text-transparent animate-fade-in">
                Renewable Fuels
              </span>
              <br />
              <span className="text-white/90 text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
                for a Sustainable Future
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl lg:text-2xl mb-12 text-gray-300 leading-relaxed max-w-4xl mx-auto">
              At Adinos, we craft biofuels that serve more than energy — they serve the planet. Designed to lower emissions and reduce carbon footprint, our fuels help industries move forward sustainably, without compromising performance.
            </p>

          </div>
        </div>
      </section>

      {/* Environmental Impact Section */}
      <section className="py-32 bg-gradient-to-br from-green-50 via-emerald-50 to-cyan-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDYwIDAgTCAwIDAgMCA2MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-adinos-green/20 to-emerald-400/20 rounded-3xl blur-2xl"></div>
                <img 
                  src="/lovable-uploads/92e8f1b4-bdde-4b75-bf05-d1526e4d0eb6.png"
                  alt="Adinos sustainable fuel droplet in nature"
                  className="relative w-full h-auto rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              <div className="space-y-8">
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-adinos-navy mb-8">
                  <span className="bg-gradient-to-r from-adinos-green to-emerald-600 bg-clip-text text-transparent">
                    Nature's Power
                  </span>
                  <br />
                  Refined for Tomorrow
                </h2>
                
                <p className="text-xl text-gray-700 leading-relaxed">
                  Our commitment to environmental stewardship drives every innovation. Through advanced biofuel technology, we're transforming how industries power their operations while protecting our planet for future generations.
                </p>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/40 hover:bg-white/90 transition-all duration-300">
                    <div className="text-3xl font-bold text-adinos-green mb-2">85%</div>
                    <div className="text-gray-600">Emission Reduction</div>
                  </div>
                  <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/40 hover:bg-white/90 transition-all duration-300">
                    <div className="text-3xl font-bold text-adinos-green mb-2">100%</div>
                    <div className="text-gray-600">Renewable Source</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Renewable Fuels Section */}
      <section 
        id="renewable"
        data-animate
        className={`py-32 bg-white relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.renewable ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-green-50/50"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-adinos-navy mb-8">
              <span className="bg-gradient-to-r from-adinos-navy to-blue-600 bg-clip-text text-transparent">
                Renewable Fuel Products
              </span>
            </h2>
            <div className="w-32 h-2 bg-gradient-to-r from-adinos-green to-emerald-400 mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Revolutionary biofuel solutions engineered for maximum performance and minimal environmental impact
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {renewableFuels.map((fuel, index) => (
              <div key={index} className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-adinos-green to-emerald-400 rounded-3xl blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative bg-gradient-to-br from-green-50 via-emerald-50 to-white rounded-3xl p-10 hover:shadow-2xl transition-all duration-500 border border-white/50">
                  <div className="text-8xl mb-8 text-center filter drop-shadow-lg">{fuel.icon}</div>
                  <h3 className="text-3xl font-bold text-adinos-navy mb-6">{fuel.name}</h3>
                  <p className="text-gray-700 mb-8 leading-relaxed text-lg">{fuel.description}</p>
                  <div className="space-y-4">
                    {fuel.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center gap-4 bg-white/80 rounded-xl p-4 backdrop-blur-sm">
                        <div className="w-3 h-3 bg-gradient-to-r from-adinos-green to-emerald-400 rounded-full flex-shrink-0"></div>
                        <span className="text-gray-700 font-medium">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fuel Additives Section */}
      <section 
        id="additives"
        data-animate
        className={`py-32 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 relative overflow-hidden transition-all duration-1000 delay-200 transform ${
          isVisible.additives ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iIzAwMDAiIG9wYWNpdHk9IjAuMDUiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjYSkiLz48L3N2Zz4=')] opacity-60"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-adinos-navy mb-8">
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Advanced Fuel Additives
              </span>
            </h2>
            <div className="w-32 h-2 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Our fuel additives are engineered to enhance performance, extend fuel life, and support cleaner combustion. Whether you're operating in extreme climates, managing large fleets, or storing fuels long term, our solutions are built for reliability, safety, and sustainability.
            </p>
          </div>

          {/* Flagship Products Showcase */}
          <div className="mb-24">
            <div className="text-center mb-16">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-adinos-navy mb-4">
                <span className="bg-gradient-to-r from-adinos-green to-emerald-600 bg-clip-text text-transparent">
                  Flagship Products
                </span>
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Industry-leading solutions designed for extreme performance and reliability
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
              {/* TRIBOOST Product */}
              <div className="group relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-600/30 to-indigo-600/30 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                <div className="relative bg-gradient-to-br from-white via-blue-50/50 to-indigo-50/30 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/60">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src="/lovable-uploads/fdddf96c-dc50-4b98-9163-b5e90f82a6dc.png"
                      alt="ADINOS TRIBOOST - Advanced Lubricity Additive"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-8 bg-gradient-to-br from-white/95 to-blue-50/95 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-3 h-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full"></div>
                      <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">Lubricity Enhancement</span>
                    </div>
                    <h4 className="text-2xl font-bold text-adinos-navy mb-4">TRIBOOST</h4>
                    <p className="text-gray-700 leading-relaxed mb-6">
                      Premium lubricity additive engineered to protect fuel system components and enhance performance in ultra-low sulfur diesel environments. Trusted by industry leaders worldwide.
                    </p>
                    <div className="flex items-center gap-2 text-blue-600 font-medium">
                      <Shield className="w-5 h-5" />
                      <span>System Protection Technology</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ZYFROST Product */}
              <div className="group relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-cyan-600/30 to-blue-600/30 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                <div className="relative bg-gradient-to-br from-white via-cyan-50/50 to-blue-50/30 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/60">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src="/lovable-uploads/8fc6a379-b95a-43b0-bcc0-8a057e5e7b56.png"
                      alt="ADINOS ZYFROST - Built to Flow Through Ice"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-8 bg-gradient-to-br from-white/95 to-cyan-50/95 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-3 h-3 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-full"></div>
                      <span className="text-sm font-semibold text-cyan-600 uppercase tracking-wider">Cold Flow Solutions</span>
                    </div>
                    <h4 className="text-2xl font-bold text-adinos-navy mb-4">ZYFROST</h4>
                    <p className="text-gray-700 leading-relaxed mb-6">
                      Revolutionary CFPP improver designed to prevent fuel gelling at extreme temperatures. Built to flow through ice, ensuring reliable cold-start performance when it matters most.
                    </p>
                    <div className="flex items-center gap-2 text-cyan-600 font-medium">
                      <Snowflake className="w-5 h-5" />
                      <span>Extreme Cold Performance</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-20">
            {additiveCategories.map((category, categoryIndex) => (
              <div key={categoryIndex} className="group">
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-500">
                  <div className="flex items-center gap-6 mb-12">
                    <div className="relative">
                      <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-30"></div>
                      <div className="relative w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center">
                        <category.icon className="w-10 h-10 text-white" />
                      </div>
                    </div>
                    <h3 className="text-4xl font-bold text-adinos-navy">{category.title}</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {category.products.map((product, productIndex) => (
                      <Card key={productIndex} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/90 backdrop-blur-sm overflow-hidden group">
                        <CardContent className="p-8">
                          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
                          <h4 className="font-bold text-adinos-navy mb-4 leading-tight text-lg">{product.name}</h4>
                          <p className="text-gray-600 leading-relaxed">{product.description}</p>
                          <div className="mt-4 w-full h-1 bg-gradient-to-r from-transparent via-blue-200 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team & CTA Section */}
      <section className="py-32 bg-gradient-to-br from-adinos-navy via-blue-900 to-purple-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4xIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2EpIi8+PC9zdmc+')] opacity-30"></div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-adinos-green/10 rounded-full blur-2xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-blue-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-adinos-green/30 to-blue-400/30 rounded-3xl blur-2xl"></div>
                <img 
                  src="/lovable-uploads/b1d68c4a-74db-4d72-9452-a55e7482f928.png"
                  alt="Adinos team working together for sustainable fuel solutions"
                  className="relative w-full rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              <div className="text-white space-y-8">
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
                  <span className="bg-gradient-to-r from-adinos-green to-emerald-400 bg-clip-text text-transparent">
                    Transform Your
                  </span>
                  <br />
                  <span className="text-white">
                    Fuel Strategy
                  </span>
                </h2>
                
                <p className="text-xl text-gray-300 leading-relaxed">
                  Partner with our expert team to discover how our renewable fuels and advanced additives can optimize your operations while reducing environmental impact. Join industry leaders who trust Adinos for their sustainable energy solutions.
                </p>
                
                <div className="grid grid-cols-2 gap-6 my-12">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                    <div className="text-3xl font-bold text-adinos-green mb-2">500+</div>
                    <div className="text-gray-300">Happy Clients</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                    <div className="text-3xl font-bold text-adinos-green mb-2">15+</div>
                    <div className="text-gray-300">Years Experience</div>
                  </div>
                </div>
                
                <div className="flex justify-center">
                  <Button 
                    size="lg" 
                    onClick={() => navigate('/contact')}
                    className="bg-gradient-to-r from-adinos-green to-emerald-600 hover:from-emerald-600 hover:to-adinos-green text-white px-12 py-4 rounded-full text-lg font-semibold transform hover:scale-105 transition-all duration-300 shadow-xl"
                  >
                    Request Quote
                    <ChevronRight className="ml-3 w-6 h-6" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FuelSolutions;