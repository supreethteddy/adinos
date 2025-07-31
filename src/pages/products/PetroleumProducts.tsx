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
      {/* Hero Section */}
      <section className="relative min-h-screen">
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/6d7f4c96-4250-409c-ade1-47e0941ead7a.png"
            alt="Petroleum products"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        <div className="relative h-screen flex items-center justify-center z-10">
          <div className="max-w-4xl mx-auto text-center text-white px-4">
            <Button 
              onClick={() => navigate('/products')}
              variant="outline"
              className="mb-8 border-white text-white hover:bg-white hover:text-adinos-navy"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Products
            </Button>
            
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 mb-8">
              <Droplets className="w-6 h-6 text-adinos-green" />
              <span className="text-lg font-medium">Petroleum Products</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent">
                Global Sourcing
              </span>
              <br />
              <span className="bg-gradient-to-r from-adinos-green via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                for Excellence
              </span>
            </h1>
            
            <p className="text-xl lg:text-2xl mb-8 text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Adinos brings you a curated portfolio of petroleum components that form the backbone of premium fuels and lubricants. Leveraging our international network and technical oversight, we ensure every shipment meets the highest quality benchmarks.
            </p>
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