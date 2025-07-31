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
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative h-screen flex items-center justify-center z-10">
          <div className="max-w-4xl mx-auto text-center text-white px-4">
            <Button 
              onClick={() => navigate('/products')}
              variant="outline"
              className="mb-8 border-white text-blue-400 hover:bg-white hover:text-adinos-navy"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Products
            </Button>
            
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 mb-8">
              <Fuel className="w-6 h-6 text-adinos-green" />
              <span className="text-lg font-medium">Fuel Solutions</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-adinos-green via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Renewable Fuels
              </span>
            </h1>
            
            <p className="text-xl lg:text-2xl mb-8 text-gray-300 leading-relaxed max-w-3xl mx-auto">
              At Adinos, we craft biofuels that serve more than energy — they serve the planet. Designed to lower emissions and reduce carbon footprint, our fuels help industries move forward sustainably, without compromising performance.
            </p>
          </div>
        </div>
      </section>

      {/* Renewable Fuels Section */}
      <section 
        id="renewable"
        data-animate
        className={`py-20 bg-white transition-all duration-1000 transform ${
          isVisible.renewable ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-adinos-navy mb-6">Renewable Fuel Products</h2>
            <div className="w-24 h-1 bg-adinos-green mx-auto mb-6"></div>
            
            {/* Environmental Impact Image */}
            <div className="relative max-w-md mx-auto mb-8">
              <img 
                src="/lovable-uploads/92e8f1b4-bdde-4b75-bf05-d1526e4d0eb6.png"
                alt="Adinos sustainable fuel droplet in nature"
                className="w-full h-auto rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {renewableFuels.map((fuel, index) => (
              <div key={index} className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
                <div className="text-6xl mb-6 text-center">{fuel.icon}</div>
                <h3 className="text-2xl font-bold text-adinos-navy mb-4">{fuel.name}</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">{fuel.description}</p>
                <div className="space-y-3">
                  {fuel.benefits.map((benefit, benefitIndex) => (
                    <div key={benefitIndex} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-adinos-green rounded-full"></div>
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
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
        className={`py-20 bg-gray-50 transition-all duration-1000 delay-200 transform ${
          isVisible.additives ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-adinos-navy mb-6">Fuel Additives</h2>
            <div className="w-24 h-1 bg-adinos-green mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our fuel additives are engineered to enhance performance, extend fuel life, and support cleaner combustion. Whether you're operating in extreme climates, managing large fleets, or storing fuels long term, our solutions are built for reliability, safety, and sustainability.
            </p>
          </div>

          <div className="space-y-16">
            {additiveCategories.map((category, categoryIndex) => (
              <div key={categoryIndex} className="bg-white rounded-3xl p-8 shadow-lg">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center">
                    <category.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-adinos-navy">{category.title}</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.products.map((product, productIndex) => (
                    <Card key={productIndex} className="border-0 shadow-md hover:shadow-lg transition-shadow duration-300">
                      <CardContent className="p-6">
                        <h4 className="font-semibold text-adinos-navy mb-3 leading-tight">{product.name}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-adinos-navy via-blue-900 to-purple-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            {/* Team Image */}
            <div className="mb-12">
              <img 
                src="/lovable-uploads/b1d68c4a-74db-4d72-9452-a55e7482f928.png"
                alt="Adinos team working together for sustainable fuel solutions"
                className="w-full max-w-2xl mx-auto rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Transform Your Fuel Strategy
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Discover how our renewable fuels and advanced additives can optimize your operations while reducing environmental impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => navigate('/contact')}
                className="bg-adinos-green hover:bg-emerald-600 text-white px-8 py-4 rounded-full"
              >
                Request Quote
                <ChevronRight className="ml-3 w-6 h-6" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-adinos-navy px-8 py-4 rounded-full"
              >
                Technical Datasheet
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FuelSolutions;