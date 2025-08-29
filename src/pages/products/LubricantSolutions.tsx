import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CheckCircle, Droplets, Cog, Wrench, Shield } from 'lucide-react';

interface VisibilityState {
  automotive: boolean;
  industrial: boolean;
  metalworking: boolean;
  emission: boolean;
  rrbo: boolean;
}

const LubricantSolutions: React.FC = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    automotive: false,
    industrial: false,
    metalworking: false,
    emission: false,
    rrbo: false
  });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    handleResize();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const target = entry.target as HTMLElement;
          const id = target.id;
          if (entry.isIntersecting && id in isVisible) {
            setIsVisible(prev => ({ ...prev, [id]: true }));
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    const observeElements = () => {
      document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
    };

    setTimeout(observeElements, 100);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
    };
  }, [isVisible]);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen">
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/11a1a9dc-2f9b-4c65-b580-883981107cd1.png"
            alt="Adinos lubricant products"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="absolute top-6 left-6 z-20">
          <Button 
            onClick={() => navigate('/products')}
            variant="outline"
            className="border-white/30 text-white hover:bg-white hover:text-black backdrop-blur-md bg-white/10"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Products
          </Button>
        </div>
        
        <div className="relative h-screen flex items-center justify-center z-10">
          <div className="max-w-4xl mx-auto text-center px-4">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-2xl">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
                Lubricant Solutions
              </h1>
              <p className="text-xl md:text-2xl text-gray-600">
                Maximum Protection & Performance
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Automotive Lubricants */}
      <section 
        id="automotive"
        data-animate
        className={`py-24 bg-white transition-all duration-1000 transform ${
          isVisible.automotive ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Automotive Lubricants
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>

            <div className="space-y-20">
              {/* Heavy Duty Diesel Engine Oils */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <img 
                    src="/lovable-uploads/11a1a9dc-2f9b-4c65-b580-883981107cd1.png"
                    alt="Heavy Duty Diesel Engine"
                    className="w-full h-80 object-cover rounded-lg shadow-lg"
                  />
                </div>
                <div className="space-y-6">
                  <h3 className="text-3xl font-bold text-gray-900">💪 Heavy Duty Diesel Engine Oils (HDDO)</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Applications:</h4>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                        <span className="text-gray-700">Heavy duty diesel engines in commercial vehicles, construction, and industrial equipment.</span>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Key Benefits:</h4>
                      <div className="space-y-2">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                          <span className="text-gray-700">Superior protection against wear and deposits</span>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                          <span className="text-gray-700">Extended drain intervals for reduced maintenance costs</span>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                          <span className="text-gray-700">Enhanced fuel economy and engine performance</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Grades Available:</h4>
                      <p className="text-gray-700">CH 4, CI 4, CI 4 Plus, CK 4, CJ 4 – SAE 15W 40</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hydraulic Oils */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="lg:order-2">
                  <img 
                    src="/lovable-uploads/4fb5fe05-b8c1-447a-9af9-aac60bb32665.png"
                    alt="Hydraulic system"
                    className="w-full h-80 object-cover rounded-lg shadow-lg"
                  />
                </div>
                <div className="lg:order-1 space-y-6">
                  <h3 className="text-3xl font-bold text-gray-900">💧 Hydraulic Oils (Torquon)</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Applications:</h4>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                        <span className="text-gray-700">Hydraulic systems in construction, mining, and industrial equipment.</span>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Key Benefits:</h4>
                      <div className="space-y-2">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                          <span className="text-gray-700">Excellent anti wear protection for pumps and components</span>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                          <span className="text-gray-700">High oxidation stability to extend service intervals</span>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                          <span className="text-gray-700">Maintains viscosity and performance across temperature ranges</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Grade:</h4>
                      <p className="text-gray-700">TO 4, 10W</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* UTTO */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <img 
                    src="/lovable-uploads/22085299-ef66-49d3-a102-a003b4f7befa.png"
                    alt="Agricultural tractor"
                    className="w-full h-80 object-cover rounded-lg shadow-lg"
                  />
                </div>
                <div className="space-y-6">
                  <h3 className="text-3xl font-bold text-gray-900">🚜 UTTO – Universal Tractor Transmission Oils (Trionex)</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Applications:</h4>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                        <span className="text-gray-700">Agricultural tractors and off highway equipment with combined transmission, hydraulics, and wet brake systems.</span>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Key Benefits:</h4>
                      <div className="space-y-2">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                          <span className="text-gray-700">Versatile multi purpose performance</span>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                          <span className="text-gray-700">Reduces brake chatter and noise</span>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                          <span className="text-gray-700">Protects components from wear and rust</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Grades Available:</h4>
                      <p className="text-gray-700">GL 4, 10W 30 / 80W</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* ATF */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="lg:order-2">
                  <img 
                    src="/lovable-uploads/5549258e-19a8-454e-9480-45906047bf1d.png"
                    alt="Transmission parts"
                    className="w-full h-80 object-cover rounded-lg shadow-lg"
                  />
                </div>
                <div className="lg:order-1 space-y-6">
                  <h3 className="text-3xl font-bold text-gray-900">🔄 Automatic Transmission Fluids (Tranzion Series)</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Applications:</h4>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
                        <span className="text-gray-700">Automatic transmissions in commercial vehicles, passenger cars, and equipment.</span>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Key Benefits:</h4>
                      <div className="space-y-2">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
                          <span className="text-gray-700">Smooth shifting with excellent oxidation resistance</span>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-1" />
                          <span className="text-gray-700">Protects seals and components for longer service life</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Grades Available:</h4>
                      <div className="space-y-1">
                        <p className="text-gray-700">• DEX III – Tranzion DX III</p>
                        <p className="text-gray-700">• DEX IV – Tranzion DX IV</p>
                      </div>
                    </div>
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
        className={`py-24 bg-gray-50 transition-all duration-1000 transform ${
          isVisible.industrial ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Industrial Lubricants
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>
            
            <div className="space-y-20">
              {/* Hydraulic Oils */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <img 
                    src="/lovable-uploads/ef15d7e6-c332-4e0c-917f-08b5492a030b.png"
                    alt="Industrial hydraulic systems"
                    className="w-full h-80 object-cover rounded-lg shadow-lg"
                  />
                </div>
                <div className="space-y-6">
                  <h3 className="text-3xl font-bold text-gray-900">Hydraulic Oils (Hydrranex Series)</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Applications</h4>
                      <p className="text-gray-700">Hydraulic systems in factories, presses, injection molding, and construction equipment.</p>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Key Benefits</h4>
                      <ul className="text-gray-700 space-y-2">
                        <li>• Excellent wear protection and thermal stability</li>
                        <li>• Maintains performance under heavy loads and high temperatures</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Grades Available</h4>
                      <p className="text-gray-700">Hydrranex EPZ – HLP 46/68 | Hydrranex HVZ – HVLP 46/68</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Gear Oils */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="lg:order-2">
                  <img 
                    src="/lovable-uploads/ce85cf69-9b6f-41b9-9a41-ca8aa8bb30f2.png"
                    alt="Transparent gear transmission system"
                    className="w-full h-80 object-cover rounded-lg shadow-lg"
                  />
                </div>
                <div className="lg:order-1 space-y-6">
                  <h3 className="text-3xl font-bold text-gray-900">Gear Oils (Gearon XP Series)</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Applications</h4>
                      <p className="text-gray-700">Industrial gearboxes, enclosed gears, and circulating systems.</p>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Key Benefits</h4>
                      <ul className="text-gray-700 space-y-2">
                        <li>• High load carrying capacity and anti scuff protection</li>
                        <li>• Resists oxidation and sludge formation for extended drain intervals</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Grades Available</h4>
                      <p className="text-gray-700">Gearon XP – CLP 320 | Gearon XP – CLP 150</p>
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
        className={`py-24 bg-white transition-all duration-1000 transform ${
          isVisible.metalworking ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Metalworking Fluids
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>
            
            <div className="space-y-20">
              {/* Machinex ZM */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <img 
                    src="/lovable-uploads/1eb4904d-e675-4b69-83f5-47145de701b7.png"
                    alt="CNC machining with coolant fluid"
                    className="w-full h-80 object-cover rounded-lg shadow-lg"
                  />
                </div>
                <div className="space-y-6">
                  <h3 className="text-3xl font-bold text-gray-900">Machinex ZM – Semi Synthetic Coolant</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Applications</h4>
                      <p className="text-gray-700">CNC machining, lathe work, milling, and grinding operations.</p>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Key Benefits</h4>
                      <ul className="text-gray-700 space-y-2">
                        <li>• Delivers an optimal balance of cooling and lubrication for precision work</li>
                        <li>• Low foam formulation for uninterrupted operations and superior surface finish</li>
                        <li>• Biostable, clean, and operator friendly for long sump life</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cutnex SS */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="lg:order-2">
                  <img 
                    src="/lovable-uploads/6b49db42-d857-43ea-a05e-d7ca082537a3.png"
                    alt="Precision gear cutting with lubricant oil"
                    className="w-full h-80 object-cover rounded-lg shadow-lg"
                  />
                </div>
                <div className="lg:order-1 space-y-6">
                  <h3 className="text-3xl font-bold text-gray-900">Cutnex SS – Straight Cutting Oil</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Applications</h4>
                      <p className="text-gray-700">Tapping, drilling, broaching, gear cutting, and high speed machining.</p>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Key Benefits</h4>
                      <ul className="text-gray-700 space-y-2">
                        <li>• Neat oil with high pressure additives for tough operations</li>
                        <li>• Reduces tool wear and heat generation under heavy loads</li>
                        <li>• Ensures enhanced surface finish and longer tool life</li>
                      </ul>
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
        className={`py-24 bg-gray-50 transition-all duration-1000 transform ${
          isVisible.emission ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Emission Control Fluid
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <img 
                  src="/lovable-uploads/6fcb8d89-6dc6-4821-b59f-3203f57e9279.png"
                  alt="DEF 32 Diesel Exhaust Fluid system"
                  className="w-full h-80 object-cover rounded-lg shadow-lg"
                />
              </div>
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-gray-900">Adinex Blue – AUS 32 / AdBlue (Diesel Exhaust Fluid)</h3>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Applications</h4>
                    <p className="text-gray-700">Selective Catalytic Reduction (SCR) systems in diesel vehicles and equipment.</p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Key Benefits</h4>
                    <ul className="text-gray-700 space-y-2">
                      <li>• Significantly reduces NOx emissions to meet stringent emission standards</li>
                      <li>• ISO 22241 compliant formulation ensures system compatibility</li>
                      <li>• Maintains long term reliability of SCR and emission control systems</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Compliance</h4>
                    <p className="text-gray-700">ISO 22241 Compliant - Meeting international standards for emission control systems</p>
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
        className={`py-24 bg-white transition-all duration-1000 transform ${
          isVisible.rrbo ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Re-Refined Base Oils (RRBO)
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Sourced through advanced re-refining processes, these high purity base oils offer cost effective, sustainable alternatives for modern lubricants.
              </p>
            </div>

            {/* RRBO Process Image */}
            <div className="mb-20 text-center">
              <img 
                src="/lovable-uploads/e1d80100-3f17-45ac-bef6-73b27ff2ccbd.png"
                alt="Re-refining process - from industrial processing to refined base oil"
                className="w-full max-w-4xl mx-auto h-auto object-contain rounded-lg shadow-lg"
              />
            </div>
            
            <div className="space-y-20">
              {/* BASEtrAX - Group I */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <img 
                    src="/lovable-uploads/e7682cce-ef75-4d2a-8e7f-ca3d58b194be.png"
                    alt="Group I Base Oils laboratory testing"
                    className="w-full h-80 object-cover rounded-lg shadow-lg"
                  />
                </div>
                <div className="space-y-6">
                  <h3 className="text-3xl font-bold text-gray-900">BASEtrAX – Group I (SN 150 / SN 500)</h3>
                  
                  <div className="grid grid-cols-1 gap-8">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Applications</h4>
                      <ul className="text-gray-700 space-y-2">
                        <li>• General purpose lubricants and process oils</li>
                        <li>• Suitable for automotive, industrial, and metalworking formulations</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Key Benefits</h4>
                      <ul className="text-gray-700 space-y-2">
                        <li>• Excellent oxidative stability for extended service life</li>
                        <li>• Reliable performance across wide applications</li>
                        <li>• Significantly lower environmental impact compared to virgin base oils</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Rovonix - Group II */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="lg:order-2">
                  <img 
                    src="/lovable-uploads/cbe13211-d6a8-49b9-8585-ae6c52eb50f6.png"
                    alt="Rovonix Group II base oil laboratory testing"
                    className="w-full h-80 object-cover rounded-lg shadow-lg"
                  />
                </div>
                <div className="lg:order-1 space-y-6">
                  <h3 className="text-3xl font-bold text-gray-900">Rovonix – Group II (SN 500)</h3>
                  
                  <div className="grid grid-cols-1 gap-8">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Applications</h4>
                      <ul className="text-gray-700 space-y-2">
                        <li>• Premium lubricant blending for automotive and industrial use</li>
                        <li>• Ideal for high performance formulations demanding purity and stability</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Key Benefits</h4>
                      <ul className="text-gray-700 space-y-2">
                        <li>• Enhanced purity and color stability for consistent quality</li>
                        <li>• Lower sulphur content ensuring improved performance</li>
                        <li>• Sustainable choice supporting circular economy initiatives</li>
                      </ul>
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

export default LubricantSolutions;