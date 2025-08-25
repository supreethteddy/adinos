import React, { useEffect, useState } from 'react';
import { Beaker, ArrowLeft, TestTube, Shield, Zap, ChevronRight, Globe, Droplets, Factory, Recycle, Award, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';

interface VisibilityState {
  applications: boolean;
  products: boolean;
  sustainability: boolean;
}

const IndustrialChemicals = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    applications: false,
    products: false,
    sustainability: false,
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

  const applications = [
    {
      icon: TestTube,
      title: 'Formulation of Lubricants',
      description: 'Engine oils, hydraulic fluids, greases, and transmission oils',
      gradient: 'from-blue-600 to-indigo-600'
    },
    {
      icon: Zap,
      title: 'Fuel Optimization',
      description: 'Additives for stability, detergency, cold flow, and corrosion protection',
      gradient: 'from-green-600 to-emerald-600'
    },
    {
      icon: Shield,
      title: 'Process Fluids',
      description: 'Inputs for metalworking, manufacturing, and high-performance operations',
      gradient: 'from-purple-600 to-violet-600'
    },
    {
      icon: Factory,
      title: 'OEM & Industrial Systems',
      description: 'Tailored solutions for demanding operational environments',
      gradient: 'from-orange-600 to-red-600'
    }
  ];

  const products = [
    {
      name: 'Viscora',
      type: 'VI Improver (OCP-based)',
      benefits: 'Enhances viscosity-temperature performance for multi-grade lubricants',
      category: 'Viscosity Index Improvers'
    },
    {
      name: 'Viscotec',
      type: 'VI Improver (PMA-based)',
      benefits: 'Offers shear stability and cold flow performance under extreme conditions',
      category: 'Viscosity Index Improvers'
    },
    {
      name: 'LABSA',
      type: 'Detergent / Surfactant',
      benefits: 'Maintains system cleanliness and improves emulsification in formulations',
      category: 'Detergents & Surfactants'
    },
    {
      name: 'Antioxidant Series',
      type: 'Fuel & Lube Stabilizers',
      benefits: 'Prevents oxidation, extends fluid life, and resists sludge formation',
      category: 'Stabilizers'
    },
    {
      name: 'PourFlow',
      type: 'Pour Point Depressant (PPD)',
      benefits: 'Enables smooth flow at low temperatures; critical for winter-grade formulations',
      category: 'Flow Improvers'
    },
    {
      name: 'TBNmax',
      type: 'TBN Booster',
      benefits: 'Reinforces base number in engine oils; prolongs oil drain intervals',
      category: 'Performance Boosters'
    },
    {
      name: 'CorroShield',
      type: 'Corrosion Inhibitor',
      benefits: 'Protects metal components in fuel, oil, and storage systems',
      category: 'Protection Additives'
    },
    {
      name: 'Foam-X',
      type: 'Defoamer',
      benefits: 'Eliminates foam in lubricants and hydraulics; ensures consistent performance',
      category: 'Performance Additives'
    },
    {
      name: 'MetalBlock',
      type: 'Metal Deactivator',
      benefits: 'Inhibits catalytic oxidation by neutralizing reactive metals',
      category: 'Protection Additives'
    },
    {
      name: 'FricShield',
      type: 'Anti-wear Additive',
      benefits: 'Minimizes friction and wear; extends component life under high load',
      category: 'Protection Additives'
    },
    {
      name: 'DetroClean',
      type: 'Deposit Control Agent',
      benefits: 'Prevents deposit and varnish formation in high-performance diesel applications',
      category: 'Cleaning Agents'
    },
    {
      name: 'SealSaver',
      type: 'Seal Conditioner',
      benefits: 'Maintains elasticity and longevity of seals and gaskets in mechanical systems',
      category: 'System Protection'
    }
  ];

  const reasons = [
    {
      icon: '✔',
      title: 'Proven Formulations',
      description: 'Aligned with API, ASTM, and ISO standards'
    },
    {
      icon: '✔',
      title: 'Technical Expertise',
      description: 'For custom blending and solution design'
    },
    {
      icon: '✔',
      title: 'Multi-sector Applicability',
      description: 'Across automotive, industrial, energy, and manufacturing'
    },
    {
      icon: '✔',
      title: 'Sustainably Developed',
      description: 'To support performance, protection, and operational longevity'
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section with Banner Image */}
      <section className="relative min-h-screen">
        {/* Banner Image Background */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/52b9cacc-7cd0-42de-96b1-7ee0cdd70c69.png"
            alt="Industrial & Specialty Chemicals Banner"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-adinos-navy/90 via-blue-900/85 to-purple-900/90"></div>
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
              className="mb-8 border-white/30 text-black hover:bg-white/10 hover:text-gray-800 backdrop-blur-sm transition-all duration-300"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Products
            </Button>
            
            <h1 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent">
                Advanced Additives for Performance & Reliability
              </span>
            </h1>
            
            <p className="text-xl text-purple-100 leading-relaxed max-w-4xl mx-auto mb-12">
              Engineered and supplied high-performance specialty additives that deliver tangible benefits across fuels, lubricants, and industrial fluids. Meeting and exceeding international standards for enhanced efficiency, protection, and sustainability.
            </p>

            {/* Feature Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <TestTube className="w-12 h-12 text-cyan-300 mx-auto mb-3" />
                <div className="text-lg font-semibold text-white mb-2">R&D Excellence</div>
                <div className="text-purple-100 text-sm">Cutting-edge research facility</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <Shield className="w-12 h-12 text-emerald-300 mx-auto mb-3" />
                <div className="text-lg font-semibold text-white mb-2">Global Standards</div>
                <div className="text-purple-100 text-sm">ISO certified quality systems</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <Zap className="w-12 h-12 text-yellow-300 mx-auto mb-3" />
                <div className="text-lg font-semibold text-white mb-2">Performance</div>
                <div className="text-purple-100 text-sm">Enhanced efficiency solutions</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Section 1 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-4xl lg:text-5xl font-bold text-adinos-navy mb-8 leading-tight">
                <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">🌟 Elevating Performance</span>
                <br />Through Advanced Chemistry
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                At Adinos, we engineer and supply high-performance specialty additives that deliver tangible benefits across fuels, lubricants, and industrial fluids. Our solutions are developed to meet and exceed international standards — ensuring enhanced efficiency, protection, and sustainability for your systems and formulations.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Whether you're blending engine oils, stabilizing fuels, or optimizing process fluids, Adinos delivers cutting-edge chemistry you can trust.
              </p>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <img 
                  src="/lovable-uploads/d986bf28-5397-4cb4-8a16-2142d19589cf.png"
                  alt="Research scientist working in laboratory"
                  className="w-full h-auto rounded-3xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20 blur-xl"></div>
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-20 blur-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Section 2 */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="relative">
                <img 
                  src="/lovable-uploads/99004063-64a6-43bf-8a29-004881bc3e76.png"
                  alt="Chemical manufacturing process with white powder production"
                  className="w-full h-auto rounded-3xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 w-28 h-28 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full opacity-30 blur-xl"></div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-adinos-navy mb-6 leading-tight">
                World-Class Production & Quality
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our modern facilities combine advanced technology with stringent quality control to produce specialty chemicals that meet the highest international standards for performance and reliability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section 
        id="applications"
        data-animate
        className={`py-20 bg-gradient-to-br from-gray-50 to-blue-50 transition-all duration-1000 delay-300 transform ${
          isVisible.applications ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Beaker className="w-8 h-8 text-purple-500" />
              <span className="text-lg font-semibold text-adinos-green uppercase tracking-wide">Applications</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-adinos-navy mb-6">
              <span className="bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">🔬 Applications</span>
            </h2>
            <div className="w-24 h-1 bg-adinos-green mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {applications.map((app, index) => (
              <div key={index} className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className={`w-16 h-16 bg-gradient-to-r ${app.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <app.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-adinos-navy mb-4">{app.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{app.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Product Portfolio Section */}
      <section 
        id="products"
        data-animate
        className={`py-20 bg-gray-50 transition-all duration-1000 delay-200 transform ${
          isVisible.products ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Beaker className="w-8 h-8 text-indigo-500" />
              <span className="text-lg font-semibold text-adinos-green uppercase tracking-wide">Product Portfolio</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-adinos-navy mb-6">
              <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">🧪 Key Product Portfolio</span>
            </h2>
            <div className="w-24 h-1 bg-adinos-green mx-auto"></div>
          </div>

          {/* Products Table */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg mb-16">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-adinos-navy to-blue-800 text-white">
                  <tr>
                    <th className="text-left p-6 font-semibold">Product</th>
                    <th className="text-left p-6 font-semibold">Type</th>
                    <th className="text-left p-6 font-semibold">Key Benefits</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product, index) => (
                    <tr key={index} className={`border-b border-gray-100 hover:bg-blue-50 transition-colors duration-200 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                      <td className="p-6">
                        <div className="font-semibold text-adinos-navy">{product.name}</div>
                        <div className="text-sm text-gray-500">{product.category}</div>
                      </td>
                      <td className="p-6 text-gray-700">{product.type}</td>
                      <td className="p-6 text-gray-600 leading-relaxed">{product.benefits}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Adinos Specialty Additives Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/95 via-indigo-900/95 to-purple-900/95"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Award className="w-8 h-8 text-yellow-400" />
              <span className="text-lg font-semibold text-cyan-300 uppercase tracking-wide">Why Choose Adinos</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">✅ Why Choose Adinos</span>
              <br />Specialty Additives
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {reasons.map((reason, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 text-center">
                <div className="text-4xl mb-4 text-green-400">{reason.icon}</div>
                <h4 className="text-xl font-bold text-white mb-3">{reason.title}</h4>
                <p className="text-gray-300 leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default IndustrialChemicals;