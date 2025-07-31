import React, { useEffect, useState } from 'react';
import { Beaker, ArrowLeft, TestTube, Shield, Zap, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';

interface VisibilityState {
  applications: boolean;
  products: boolean;
}

const IndustrialChemicals = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    applications: false,
    products: false,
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
      {/* Hero Section with Enhanced Design */}
      <section className="relative min-h-screen">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Industrial chemical laboratory"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 via-indigo-800/75 to-blue-900/80"></div>
        </div>
        
        {/* Animated Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-16 w-24 h-24 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-lg animate-float"></div>
          <div className="absolute bottom-32 right-20 w-40 h-40 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 rounded-full blur-xl animate-float" style={{ animationDelay: '1.5s' }}></div>
          <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-gradient-to-r from-emerald-400/20 to-teal-400/20 rounded-full blur-md animate-float" style={{ animationDelay: '3s' }}></div>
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
              <Beaker className="w-7 h-7 text-purple-300" />
              <span className="text-xl font-medium">Industrial & Specialty Chemicals</span>
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent">
                Chemical
              </span>
              <br />
              <span className="bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                Innovation
              </span>
            </h1>
            
            <p className="text-xl lg:text-2xl mb-12 text-purple-100 leading-relaxed max-w-4xl mx-auto">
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

      {/* Applications Section */}
      <section 
        id="applications"
        data-animate
        className={`py-20 bg-white transition-all duration-1000 transform ${
          isVisible.applications ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-adinos-navy mb-6">Applications</h2>
            <div className="w-24 h-1 bg-adinos-green mx-auto mb-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
            <h2 className="text-5xl font-bold text-adinos-navy mb-6">Key Products</h2>
            <div className="w-24 h-1 bg-adinos-green mx-auto mb-6"></div>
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-adinos-navy via-blue-900 to-purple-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Elevate Your Formulations
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Explore our specialty additives and discover how we can enhance your products' performance and reliability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => navigate('/contact')}
                className="bg-adinos-green hover:bg-emerald-600 text-white px-8 py-4 rounded-full"
              >
                Explore Specialty Additives
                <ChevronRight className="ml-3 w-6 h-6" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-adinos-navy px-8 py-4 rounded-full"
              >
                Technical Specifications
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IndustrialChemicals;