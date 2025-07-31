import React, { useEffect, useState } from 'react';
import { Droplets, ArrowLeft, Globe, Truck, Factory, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';

interface VisibilityState {
  applications: boolean;
  products: boolean;
}

const PetroleumProducts = () => {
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
      icon: Factory,
      title: 'Base Stock Supply',
      description: 'For lubricant blending operations',
      gradient: 'from-orange-600 to-red-600'
    },
    {
      icon: Truck,
      title: 'Intermediate Feedstocks',
      description: 'For specialty chemical production',
      gradient: 'from-blue-600 to-indigo-600'
    },
    {
      icon: Globe,
      title: 'Blending Components',
      description: 'For industrial and commercial fuels',
      gradient: 'from-green-600 to-emerald-600'
    }
  ];

  const products = [
    {
      name: 'Base Oils (Group I & II)',
      type: 'SN 150 / SN 500',
      benefits: 'High purity, oxidative stability, ideal for a broad range of lubricants; available in re-refined options to support circular economy goals.',
      category: 'Base Oils'
    },
    {
      name: 'Fuel Oil Components',
      type: 'Blending Stocks',
      benefits: 'Enhance diesel and industrial fuel performance; backed by rigorous testing and certification.',
      category: 'Fuel Components'
    },
    {
      name: 'Performance Intermediates',
      type: 'Specialty Hydrocarbons',
      benefits: 'Custom solutions for additive manufacturing and advanced processing needs.',
      category: 'Specialty Products'
    }
  ];

  const reasons = [
    {
      icon: '🏭',
      title: 'Quality Sourcing',
      description: 'Sourced from leading refineries with traceable quality'
    },
    {
      icon: '🔧',
      title: 'Technical Support',
      description: 'Expert guidance for selection and application'
    },
    {
      icon: '🌍',
      title: 'Global Logistics',
      description: 'On-time, specification-compliant deliveries worldwide'
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section with Enhanced Design */}
      <section className="relative min-h-screen">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Petroleum products and refinery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-orange-900/80 via-red-800/75 to-purple-900/80"></div>
        </div>
        
        {/* Animated Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-32 left-20 w-28 h-28 bg-gradient-to-r from-orange-400/20 to-red-400/20 rounded-full blur-lg animate-float"></div>
          <div className="absolute bottom-40 right-16 w-36 h-36 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/4 w-20 h-20 bg-gradient-to-r from-red-400/20 to-pink-400/20 rounded-full blur-md animate-float" style={{ animationDelay: '1s' }}></div>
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
              <Droplets className="w-7 h-7 text-orange-300" />
              <span className="text-xl font-medium">Petroleum Products</span>
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-orange-300 via-red-300 to-yellow-300 bg-clip-text text-transparent">
                Premium
              </span>
              <br />
              <span className="bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">
                Petroleum
              </span>
            </h1>
            
            <p className="text-xl lg:text-2xl mb-12 text-orange-100 leading-relaxed max-w-4xl mx-auto">
              High-quality petroleum components sourced globally, forming the backbone of superior fuels and lubricants. Ensuring reliability, performance, and consistency across all applications.
            </p>

            {/* Global Network Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <Globe className="w-10 h-10 text-blue-300 mx-auto mb-2" />
                <div className="text-2xl font-bold text-yellow-300 mb-1">Global</div>
                <div className="text-orange-100 text-sm">Supply Network</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <Factory className="w-10 h-10 text-emerald-300 mx-auto mb-2" />
                <div className="text-2xl font-bold text-cyan-300 mb-1">Premium</div>
                <div className="text-orange-100 text-sm">Quality Standards</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <Truck className="w-10 h-10 text-purple-300 mx-auto mb-2" />
                <div className="text-2xl font-bold text-pink-300 mb-1">Reliable</div>
                <div className="text-orange-100 text-sm">Logistics</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-2">✓</div>
                <div className="text-2xl font-bold text-orange-300 mb-1">Certified</div>
                <div className="text-orange-100 text-sm">Quality Assurance</div>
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
                <thead className="bg-gradient-to-r from-orange-600 to-red-600 text-white">
                  <tr>
                    <th className="text-left p-6 font-semibold">Product</th>
                    <th className="text-left p-6 font-semibold">Type</th>
                    <th className="text-left p-6 font-semibold">Benefits</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product, index) => (
                    <tr key={index} className={`border-b border-gray-100 hover:bg-orange-50 transition-colors duration-200 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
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
          <div className="bg-gradient-to-br from-orange-50 to-red-100 rounded-3xl p-8">
            <h3 className="text-3xl font-bold text-adinos-navy mb-8 text-center">Why Adinos Petroleum Products</h3>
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
              Source Premium Components
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Partner with us for reliable, high-quality petroleum products that meet your exact specifications.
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
                Quality Certificates
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PetroleumProducts;