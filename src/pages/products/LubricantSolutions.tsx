import React, { useEffect, useState } from 'react';
import { Wrench, ArrowLeft, Truck, Cog, Droplets, Tractor, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';

interface VisibilityState {
  automotive: boolean;
  industrial: boolean;
}

const LubricantSolutions = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    automotive: false,
    industrial: false,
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

  const lubricantCategories = [
    {
      icon: Truck,
      title: 'HDDO – Heavy Duty Diesel Engine Oils',
      description: 'Designed for on road and off road diesel engines, heavy trucks, construction equipment, agricultural machinery, and gensets.',
      benefits: [
        'Superior wear protection for extended engine life',
        'High thermal and oxidation stability for longer oil life',
        'Maintains engine cleanliness and reduces deposits',
        'Helps reduce emissions and improves fuel economy'
      ],
      grades: [
        'Engenova CKX / Powerdrive – CK 4, 10W 40',
        'Engenova CKX – CK 4, 15W 40',
        'Engenova CIX – CI 4+, 10W 40',
        'Engenova CIX – CI 4+, 15W 40'
      ]
    },
    {
      icon: Cog,
      title: 'Transmission & Axle Oils (Transcore Series)',
      description: 'Manual transmissions, axles, and differentials in commercial vehicles, buses, and construction machinery.',
      benefits: [
        'Smooth gear shifting and reduced friction',
        'Outstanding protection against scuffing and wear',
        'Extended component life and reliable performance'
      ],
      grades: [
        'GL 4, SAE 90',
        'GL 4, SAE 140',
        'GL 4, 80W 90',
        'GL 5, 85W 140',
        'GL 5, 85W 90'
      ]
    },
    {
      icon: Droplets,
      title: 'Hydraulic Oils (Torquon)',
      description: 'Hydraulic systems in construction, mining, and industrial equipment designed for high load and high temperature environments.',
      benefits: [
        'Excellent anti wear protection for pumps and components',
        'High oxidation stability to extend service intervals',
        'Maintains viscosity and performance across temperature ranges'
      ],
      grades: ['TO 4, 10W']
    },
    {
      icon: Tractor,
      title: 'UTTO – Universal Tractor Transmission Oils (Trionex)',
      description: 'Agricultural tractors and off highway equipment with combined transmission, hydraulics, and wet brake systems.',
      benefits: [
        'Versatile multi purpose performance',
        'Reduces brake chatter and noise',
        'Protects components from wear and rust'
      ],
      grades: ['GL 4, 10W 30 / 80W']
    }
  ];

  const industrialProducts = [
    {
      category: 'Automatic Transmission Fluids (Tranzion Series)',
      description: 'Automatic transmissions in commercial vehicles, passenger cars, and equipment.',
      benefits: [
        'Smooth shifting with excellent oxidation resistance',
        'Protects seals and components for longer service life'
      ],
      products: ['DEX III – Tranzion DX III', 'DEX IV – Tranzion DX IV']
    },
    {
      category: 'Diesel Exhaust Fluid',
      description: 'Selective Catalytic Reduction (SCR) systems in diesel vehicles to reduce NOx emissions.',
      benefits: [
        'High purity formulation meeting ISO 22241 standards',
        'Optimizes emission control and compliance'
      ],
      products: ['Adinex Blue – DEF (AdBlue)']
    },
    {
      category: 'Hydraulic Oils (Hydrranex Series)',
      description: 'Hydraulic systems in factories, presses, injection molding, and construction equipment.',
      benefits: [
        'Excellent wear protection and thermal stability',
        'Maintains performance under heavy loads and high temperatures'
      ],
      products: ['Hydrranex EPZ – HLP 46/68', 'Hydrranex HVZ – HVLP 46/68']
    },
    {
      category: 'Gear Oils (Gearon XP Series)',
      description: 'Industrial gearboxes, enclosed gears, and circulating systems.',
      benefits: [
        'High load carrying capacity and anti scuff protection',
        'Resists oxidation and sludge formation for extended drain intervals'
      ],
      products: ['Gearon XP – CLP 320', 'Gearon XP – CLP 150']
    }
  ];

  const specialtyProducts = [
    {
      name: 'Machinex ZM – Semi Synthetic Coolant',
      application: 'CNC machining, lathe work, milling, and grinding operations',
      benefits: [
        'Optimal balance of cooling and lubrication for precision work',
        'Low foam formulation for uninterrupted operations',
        'Biostable, clean, and operator friendly for long sump life'
      ]
    },
    {
      name: 'Cutnex SS – Straight Cutting Oil',
      application: 'Tapping, drilling, broaching, gear cutting, and high speed machining',
      benefits: [
        'Neat oil with high pressure additives for tough operations',
        'Reduces tool wear and heat generation under heavy loads',
        'Enhanced surface finish and longer tool life'
      ]
    },
    {
      name: 'BASEtrAX – Group I (SN 150 / SN 500)',
      application: 'General purpose lubricants and process oils',
      benefits: [
        'Excellent oxidative stability for extended service life',
        'Reliable performance across wide applications',
        'Lower environmental impact compared to virgin base oils'
      ]
    },
    {
      name: 'Rovonix – Group II (SN 500)',
      application: 'Premium lubricant blending for automotive and industrial use',
      benefits: [
        'Enhanced purity and color stability for consistent quality',
        'Lower sulphur content ensuring improved performance',
        'Sustainable choice supporting circular economy initiatives'
      ]
    }
  ];

  return (
    <div className="overflow-hidden">
       {/* Hero Section with Enhanced Design */}
       <section className="relative min-h-screen">
         {/* Background Image */}
         <div className="absolute inset-0">
           <img 
             src="https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
             alt="Advanced lubricant technology"
             className="w-full h-full object-cover"
           />
           <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-indigo-800/70 to-purple-900/80"></div>
         </div>
         
         {/* Floating Animation Elements */}
         <div className="absolute inset-0 overflow-hidden">
           <div className="absolute top-1/4 left-10 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-xl animate-float"></div>
           <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
           <div className="absolute top-1/2 left-1/3 w-20 h-20 bg-gradient-to-r from-emerald-400/20 to-blue-400/20 rounded-full blur-lg animate-float" style={{ animationDelay: '1s' }}></div>
         </div>
         
         <div className="relative h-screen flex items-center justify-center z-10">
           <div className="max-w-6xl mx-auto text-center text-white px-4">
             <Button 
               onClick={() => navigate('/products')}
               variant="outline"
               className="mb-8 border-white/30 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm transition-all duration-300"
             >
               <ArrowLeft className="mr-2 w-4 h-4" />
               Back to Products
             </Button>
             
             <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm px-8 py-4 rounded-full border border-white/20 mb-10 hover:bg-white/20 transition-all duration-300">
               <Wrench className="w-7 h-7 text-blue-300" />
               <span className="text-xl font-medium">Lubricant Solutions</span>
             </div>
             
             <h1 className="text-6xl lg:text-8xl font-bold mb-8 leading-tight">
               <span className="bg-gradient-to-r from-blue-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                 Advanced
               </span>
               <br />
               <span className="bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                 Lubrication
               </span>
             </h1>
             
             <p className="text-xl lg:text-2xl mb-12 text-blue-100 leading-relaxed max-w-4xl mx-auto">
               Engineered for excellence. Our high-performance lubricants deliver superior protection, enhanced efficiency, and extended equipment life across automotive and industrial applications.
             </p>

             {/* Stats Cards */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
               <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                 <div className="text-3xl font-bold text-cyan-300 mb-2">50+</div>
                 <div className="text-blue-100">Product Variants</div>
               </div>
               <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                 <div className="text-3xl font-bold text-emerald-300 mb-2">99.9%</div>
                 <div className="text-blue-100">Purity Standards</div>
               </div>
               <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                 <div className="text-3xl font-bold text-purple-300 mb-2">24/7</div>
                 <div className="text-blue-100">Technical Support</div>
               </div>
             </div>
           </div>
          </div>
        </section>

      {/* Automotive Lubricants */}
      <section 
        id="automotive"
        data-animate
        className={`py-20 bg-white transition-all duration-1000 transform ${
          isVisible.automotive ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-adinos-navy mb-6">Automotive & Heavy Duty Solutions</h2>
            <div className="w-24 h-1 bg-adinos-green mx-auto mb-6"></div>
          </div>

          <div className="space-y-12">
            {lubricantCategories.map((category, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center">
                    <category.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-adinos-navy">{category.title}</h3>
                    <p className="text-gray-600">{category.description}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold text-adinos-navy mb-4">Key Benefits:</h4>
                    <div className="space-y-2">
                      {category.benefits.map((benefit, benefitIndex) => (
                        <div key={benefitIndex} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-adinos-green rounded-full mt-2"></div>
                          <span className="text-gray-700">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-adinos-navy mb-4">Available Grades:</h4>
                    <div className="space-y-2">
                      {category.grades.map((grade, gradeIndex) => (
                        <div key={gradeIndex} className="bg-white/70 rounded-lg p-3">
                          <span className="text-gray-700 font-medium">{grade}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industrial Lubricants */}
      <section 
        id="industrial"
        data-animate
        className={`py-20 bg-gray-50 transition-all duration-1000 delay-200 transform ${
          isVisible.industrial ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-adinos-navy mb-6">Industrial Lubricants & Specialties</h2>
            <div className="w-24 h-1 bg-adinos-green mx-auto mb-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {industrialProducts.map((product, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-adinos-navy mb-3">{product.category}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-adinos-navy mb-2">Benefits:</h4>
                    <div className="space-y-1">
                      {product.benefits.map((benefit, benefitIndex) => (
                        <div key={benefitIndex} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-adinos-green rounded-full mt-2"></div>
                          <span className="text-sm text-gray-700">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-adinos-navy mb-2">Products:</h4>
                    {product.products.map((prod, prodIndex) => (
                      <div key={prodIndex} className="bg-blue-50 rounded-lg p-2 mb-1">
                        <span className="text-sm text-gray-700">{prod}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Specialty Products */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h3 className="text-3xl font-bold text-adinos-navy mb-8 text-center">Metalworking Fluids & Re-Refined Base Oils</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {specialtyProducts.map((product, index) => (
                <div key={index} className="border-l-4 border-adinos-green pl-6">
                  <h4 className="text-lg font-bold text-adinos-navy mb-2">{product.name}</h4>
                  <p className="text-gray-600 mb-3 italic">{product.application}</p>
                  <div className="space-y-1">
                    {product.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-adinos-green rounded-full mt-2"></div>
                        <span className="text-sm text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-adinos-navy via-blue-900 to-purple-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Optimize Your Operations
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Partner with us for lubricants that deliver superior protection, performance, and sustainability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => navigate('/contact')}
                className="bg-adinos-green hover:bg-emerald-600 text-white px-8 py-4 rounded-full"
              >
                Get Technical Support
                <ChevronRight className="ml-3 w-6 h-6" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-adinos-navy px-8 py-4 rounded-full"
              >
                Product Catalog
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LubricantSolutions;