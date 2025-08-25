import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Shield, Globe, CheckCircle, Beaker, Truck, Leaf } from 'lucide-react';

interface VisibilityState {
  [key: string]: boolean;
}

const PetroleumProducts = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState<VisibilityState>({});

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-animate') || entry.target.id;
            if (id) {
              setIsVisible(prev => ({ ...prev, [id]: true }));
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('[data-animate]');
    elements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const coreApplications = [
    {
      icon: Beaker,
      title: 'Base Stock Supply',
      description: 'Advanced lubricant formulations with superior performance characteristics',
      gradient: 'from-blue-600 to-cyan-600'
    },
    {
      icon: Truck,
      title: 'Intermediate Feedstocks',
      description: 'Critical components for specialty chemical production processes',
      gradient: 'from-purple-600 to-violet-600'
    },
    {
      icon: Shield,
      title: 'Blending Components',
      description: 'High-grade materials for industrial and commercial fuel applications',
      gradient: 'from-orange-600 to-red-600'
    }
  ];

  const products = [
    {
      name: 'Base Oils (Group I & II)',
      type: 'SN 150 / SN 500',
      benefits: 'High purity and oxidative stability; ideal for broad lubricant use; also available as sustainable re-refined options supporting circular economy goals.'
    },
    {
      name: 'Fuel Oil Components',
      type: 'Blending Stocks',
      benefits: 'Enhance diesel and industrial fuel performance; backed by rigorous testing and certification.'
    },
    {
      name: 'Performance Intermediates',
      type: 'Specialty Hydrocarbons',
      benefits: 'Custom solutions for additive manufacturing and advanced processing needs.'
    }
  ];

  const commitments = [
    {
      icon: CheckCircle,
      title: 'Stringent Quality Assurance',
      description: 'Every batch undergoes rigorous testing to meet global standards, ensuring consistent, reliable performance.',
      gradient: 'from-green-600 to-emerald-600'
    },
    {
      icon: Leaf,
      title: 'Sustainability Focus',
      description: 'Offering re-refined base oils and eco-conscious products that align with global circular economy initiatives.',
      gradient: 'from-emerald-600 to-teal-600'
    },
    {
      icon: Globe,
      title: 'Global Supply Chain Excellence',
      description: 'Leveraging our international network to provide timely deliveries that meet your specifications exactly.',
      gradient: 'from-blue-600 to-indigo-600'
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section with Banner Image */}
      <section className="relative min-h-screen">
        {/* Banner Image Background */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/6d4afe2c-1111-4eb0-a025-60fb84a03e65.png"
            alt="Industrial facility with digital network - The Foundation Behind Every High-Performance Fuel & Lubricant"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-adinos-navy/70 via-blue-900/65 to-purple-900/70"></div>
        </div>
        
        {/* Back to Products Button - Top Left of Banner */}
        <div className="absolute top-6 left-6 z-20">
          <Button 
            onClick={() => navigate('/products')}
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-black backdrop-blur-md bg-black/50 transition-all duration-300 font-semibold shadow-lg"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Products
          </Button>
        </div>
        
        {/* Floating Animation Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-10 w-32 h-32 bg-gradient-to-r from-orange-400/20 to-red-400/20 rounded-full blur-xl animate-float"></div>
          <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/3 w-20 h-20 bg-gradient-to-r from-red-400/20 to-pink-400/20 rounded-full blur-lg animate-float" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="relative h-screen flex items-center justify-center z-10">
          <div className="max-w-6xl mx-auto text-center text-white px-4">
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 leading-tight drop-shadow-lg">
              <span className="bg-gradient-to-r from-orange-300 via-red-300 to-yellow-300 bg-clip-text text-transparent drop-shadow-lg">
                The Foundation Behind Every High-Performance Fuel & Lubricant
              </span>
            </h1>
            
            <p className="text-sm md:text-lg lg:text-xl text-white font-medium leading-relaxed max-w-4xl mx-auto mb-8 md:mb-12 px-2 drop-shadow-lg">
              At Adinos, we provide carefully sourced, high-quality petroleum components that form the essential base for premium fuels, lubricants, and specialty chemicals. With rigorous quality control and global supply chain expertise, our petroleum products deliver the reliability and consistency required to drive your operations forward sustainably.
            </p>
          </div>
        </div>
      </section>

      {/* Core Applications */}
      <section 
        id="applications"
        data-animate
        className={`py-24 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.applications ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-adinos-navy mb-8">
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Core Applications
              </span>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {coreApplications.map((application, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:bg-white">
                <CardContent className="p-8 text-center">
                  <div className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r ${application.gradient} p-4 group-hover:scale-110 transition-transform duration-300`}>
                    <application.icon className="w-full h-full text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-adinos-navy mb-4 group-hover:text-primary transition-colors duration-300">
                    {application.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {application.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Industrial Workers Image */}
          <div className="mt-16 max-w-4xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="/lovable-uploads/b7e6c207-9b4d-4866-a8f7-32ae6cc7c2ea.png"
                alt="Industrial workers at petroleum facility"
                className="w-full h-64 md:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Offerings */}
      <section 
        id="offerings"
        data-animate
        className={`py-24 bg-gradient-to-br from-adinos-navy via-blue-900 to-purple-900 relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.offerings ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-8">
              <span className="bg-gradient-to-r from-orange-300 to-yellow-300 bg-clip-text text-transparent">
                Key Offerings
              </span>
            </h2>
          </div>
          
          <div className="max-w-7xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden shadow-2xl border border-white/20">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-white/20">
                      <th className="px-6 py-4 text-left text-lg font-bold text-white">Product</th>
                      <th className="px-6 py-4 text-left text-lg font-bold text-white">Type</th>
                      <th className="px-6 py-4 text-left text-lg font-bold text-white">Key Benefits</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product, index) => (
                      <tr key={index} className="border-t border-white/10 hover:bg-white/5 transition-colors duration-300">
                        <td className="px-6 py-6 text-white font-semibold text-lg">
                          {product.name}
                        </td>
                        <td className="px-6 py-6 text-orange-300 font-medium">
                          {product.type}
                        </td>
                        <td className="px-6 py-6 text-gray-200 leading-relaxed">
                          {product.benefits}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          
          {/* Adinos Barrels Image */}
          <div className="mt-16 max-w-4xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="/lovable-uploads/1fbe38db-35c9-4ee3-bfc3-b12b5aea2393.png"
                alt="Adinos branded petroleum product barrels"
                className="w-full h-64 md:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section 
        id="commitment"
        data-animate
        className={`py-24 bg-gradient-to-br from-gray-50 to-green-50 relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.commitment ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-adinos-navy mb-8">
              <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                Our Commitment
              </span>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {commitments.map((commitment, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:bg-white">
                <CardContent className="p-8 text-center">
                  <div className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r ${commitment.gradient} p-4 group-hover:scale-110 transition-transform duration-300`}>
                    <commitment.icon className="w-full h-full text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-adinos-navy mb-4 group-hover:text-primary transition-colors duration-300">
                    {commitment.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {commitment.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-24 bg-gradient-to-br from-adinos-navy via-blue-900 to-purple-900 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <p className="text-xl md:text-2xl lg:text-3xl text-white font-medium leading-relaxed">
              At Adinos, our petroleum products underpin your success by delivering{' '}
              <span className="bg-gradient-to-r from-orange-300 to-yellow-300 bg-clip-text text-transparent font-bold">
                uncompromising quality and sustainability
              </span>
              , fueling performance at every level.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PetroleumProducts;