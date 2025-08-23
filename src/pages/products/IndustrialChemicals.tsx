import React, { useEffect, useState } from 'react';
import { Beaker, ArrowLeft, TestTube, Shield, Zap, ChevronRight, Globe, Droplets, Factory, Recycle, Award, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';

interface VisibilityState {
  applications: boolean;
  products: boolean;
  research: boolean;
  manufacturing: boolean;
  sustainability: boolean;
  recycling: boolean;
}

const IndustrialChemicals = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    applications: false,
    products: false,
    research: false,
    manufacturing: false,
    sustainability: false,
    recycling: false,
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
      title: 'Blending & Formulation',
      description: 'Engine oils, hydraulic fluids, and industrial lubricants',
      gradient: 'from-blue-600 to-indigo-600'
    },
    {
      icon: Zap,
      title: 'Fuel Enhancement',
      description: 'Additive packages for fuels to enhance stability, detergency, and wear protection',
      gradient: 'from-green-600 to-emerald-600'
    },
    {
      icon: Shield,
      title: 'OEM & Industrial',
      description: 'Specialty inputs for OEMs and high performance industrial operations',
      gradient: 'from-purple-600 to-violet-600'
    }
  ];

  const products = [
    {
      name: 'Viscora',
      type: 'VI Improver (OCP-based)',
      benefits: 'Optimizes viscosity–temperature behavior; maintains stable lubrication in a wide range of operating conditions.',
      category: 'Viscosity Index Improvers'
    },
    {
      name: 'Viscotec',
      type: 'VI Improver (PMA-based)',
      benefits: 'Exceptional shear stability; enhances cold start flow and maintains performance under severe stress.',
      category: 'Viscosity Index Improvers'
    },
    {
      name: 'LABSA',
      type: 'Detergent/Surfactant',
      benefits: 'Delivers superior detergency and emulsification; maintains engine cleanliness and system efficiency.',
      category: 'Detergents & Surfactants'
    },
    {
      name: 'Antioxidants Series',
      type: 'Fuel & Lube Stabilizers',
      benefits: 'Prevents oxidation and sludge formation; extends fluid service life.',
      category: 'Stabilizers'
    },
    {
      name: 'Corrosion Inhibitors',
      type: 'System Protection',
      benefits: 'Shields components from rust, corrosion, and foam related failures.',
      category: 'Protection Additives'
    },
    {
      name: 'Defoamers',
      type: 'System Protection',
      benefits: 'Prevents foam formation and maintains system efficiency.',
      category: 'Protection Additives'
    }
  ];

  const reasons = [
    {
      icon: '✅',
      title: 'Proven Formulations',
      description: 'Aligned with API, ASTM, and ISO standards'
    },
    {
      icon: '🔬',
      title: 'Technical Expertise',
      description: 'Custom blending and product selection support'
    },
    {
      icon: '🌱',
      title: 'Sustainability Focus',
      description: 'Designed for efficiency and long-term reliability'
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
                Industrial & Specialty Chemicals
              </span>
            </h1>
            
            <p className="text-xl text-purple-100 leading-relaxed max-w-4xl mx-auto mb-12">
              Advanced specialty chemicals and additives engineered for performance, reliability, and precision. Meeting the most stringent global standards across diverse industries.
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

      {/* Research & Development Section */}
      <section 
        id="research"
        data-animate
        className={`py-20 bg-white transition-all duration-1000 transform ${
          isVisible.research ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-3 mb-6">
                <TestTube className="w-8 h-8 text-blue-500" />
                <span className="text-lg font-semibold text-adinos-green uppercase tracking-wide">Research & Development</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-adinos-navy mb-8 leading-tight">
                Cutting-Edge 
                <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent"> Chemical Innovation</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our state-of-the-art research laboratory is equipped with advanced analytical instruments and staffed by experienced chemists dedicated to developing next-generation specialty chemicals and additives.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <Award className="w-6 h-6 text-adinos-green" />
                  <span className="font-semibold text-adinos-navy">ISO Certified</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-6 h-6 text-adinos-green" />
                  <span className="font-semibold text-adinos-navy">Premium Quality</span>
                </div>
                <div className="flex items-center gap-3">
                  <TestTube className="w-6 h-6 text-adinos-green" />
                  <span className="font-semibold text-adinos-navy">Advanced Testing</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-6 h-6 text-adinos-green" />
                  <span className="font-semibold text-adinos-navy">Global Standards</span>
                </div>
              </div>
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

      {/* Manufacturing Excellence Section */}
      <section 
        id="manufacturing"
        data-animate
        className={`py-20 bg-gradient-to-br from-gray-50 to-blue-50 transition-all duration-1000 delay-300 transform ${
          isVisible.manufacturing ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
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
              <div className="flex items-center gap-3 mb-6">
                <Factory className="w-8 h-8 text-indigo-500" />
                <span className="text-lg font-semibold text-adinos-green uppercase tracking-wide">Manufacturing Excellence</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-adinos-navy mb-8 leading-tight">
                World-Class 
                <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent"> Production Facilities</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our modern manufacturing facility combines advanced technology with stringent quality control to produce specialty chemicals that meet the highest international standards.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                  <div className="w-3 h-3 bg-indigo-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-adinos-navy mb-1">Advanced Processing</h4>
                    <p className="text-gray-600">State-of-the-art equipment for precise chemical formulation</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                  <div className="w-3 h-3 bg-purple-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-adinos-navy mb-1">Quality Assurance</h4>
                    <p className="text-gray-600">Rigorous testing protocols ensuring consistent excellence</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-adinos-navy mb-1">Global Standards</h4>
                    <p className="text-gray-600">ISO certified processes and environmental compliance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section 
        id="sustainability"
        data-animate
        className={`py-20 bg-white transition-all duration-1000 delay-500 transform ${
          isVisible.sustainability ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-3 mb-6">
                <Globe className="w-8 h-8 text-green-500" />
                <span className="text-lg font-semibold text-adinos-green uppercase tracking-wide">Environmental Stewardship</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-adinos-navy mb-8 leading-tight">
                Committed to a 
                <span className="bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent"> Sustainable Future</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our dedicated team is committed to developing environmentally responsible chemical solutions that support a sustainable future while maintaining the highest performance standards.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <Globe className="w-6 h-6 text-adinos-green" />
                  <span className="font-semibold text-adinos-navy">Global Impact</span>
                </div>
                <div className="flex items-center gap-3">
                  <Recycle className="w-6 h-6 text-adinos-green" />
                  <span className="font-semibold text-adinos-navy">Circular Economy</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-6 h-6 text-adinos-green" />
                  <span className="font-semibold text-adinos-navy">Eco-Friendly</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-6 h-6 text-adinos-green" />
                  <span className="font-semibold text-adinos-navy">Innovation</span>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <img 
                  src="/lovable-uploads/41c647f1-4334-458d-9dcd-1d67a8c8e9f8.png"
                  alt="Adinos Team Environmental Commitment"
                  className="w-full h-auto rounded-3xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-r from-green-400 to-blue-500 rounded-full opacity-20 blur-xl"></div>
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-r from-blue-400 to-green-500 rounded-full opacity-20 blur-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Oil Recycling Innovation Section */}
      <section 
        id="recycling"
        data-animate
        className={`py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 relative overflow-hidden transition-all duration-1000 delay-700 transform ${
          isVisible.recycling ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 via-blue-900/95 to-indigo-900/90"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              From Used Oil to Premium RRBO
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Transforming waste into valuable resources through our advanced Re-Refined Base Oil (RRBO) technology.
            </p>
          </div>
          
          <div className="mb-16">
            <img 
              src="/lovable-uploads/2b393686-d807-4d97-8247-885768558b73.png"
              alt="Used Oil to RRBO Transformation Process"
              className="w-3/4 mx-auto h-auto rounded-3xl shadow-2xl"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-red-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Droplets className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Used Oil Collection</h3>
              <p className="text-gray-300">Efficient collection and processing of waste lubricants from various sources</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Recycle className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Advanced Processing</h3>
              <p className="text-gray-300">State-of-the-art re-refining technology to produce high-quality base oils</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Premium RRBO</h3>
              <p className="text-gray-300">Superior quality re-refined base oils meeting virgin oil specifications</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section 
        id="products"
        data-animate
        className={`py-20 bg-gray-50 transition-all duration-1000 delay-200 transform ${
          isVisible.products ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-adinos-navy mb-6">Key Products & Applications</h2>
            <div className="w-24 h-1 bg-adinos-green mx-auto mb-6"></div>
          </div>

          {/* Applications Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {applications.map((app, index) => (
              <div key={index} className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className={`w-16 h-16 bg-gradient-to-r ${app.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <app.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-adinos-navy mb-4">{app.title}</h3>
                <p className="text-gray-600 leading-relaxed">{app.description}</p>
              </div>
            ))}
          </div>

          {/* Products Table */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg mb-16">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-adinos-navy to-blue-800 text-white">
                  <tr>
                    <th className="text-left p-6 font-semibold">Product</th>
                    <th className="text-left p-6 font-semibold">Type</th>
                    <th className="text-left p-6 font-semibold">Benefits</th>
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

          {/* Why Choose Section */}
          <div className="bg-gradient-to-br from-purple-50 to-violet-100 rounded-3xl p-8">
            <h3 className="text-3xl font-bold text-adinos-navy mb-8 text-center">Why Adinos Specialty Chemicals</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {reasons.map((reason, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl mb-4">{reason.icon}</div>
                  <h4 className="text-xl font-bold text-adinos-navy mb-3">{reason.title}</h4>
                  <p className="text-gray-700">{reason.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IndustrialChemicals;