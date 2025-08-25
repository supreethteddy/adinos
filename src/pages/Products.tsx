import React, { useEffect, useState } from 'react';
import { Fuel, Wrench, Beaker, Droplets, ArrowRight, Eye } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';

interface VisibilityState {
  solutions: boolean;
}

const Products = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    solutions: false,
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

  const products = [
    {
      icon: Fuel,
      title: 'Fuel Solutions',
      description: 'Renewable biofuels and advanced additives designed to lower emissions and reduce carbon footprint without compromising performance.',
      image: '/lovable-uploads/4904be2a-7dcc-4130-b6ee-68927d7b99a6.png',
      route: '/products/fuel-solutions',
      gradient: 'from-green-600 to-emerald-600',
      subcategories: [
        { name: 'Renewable Fuels', route: '/products/renewable-fuels' },
        { name: 'Fuel Additives', route: '/products/fuel-additives' }
      ]
    },
    {
      icon: Wrench,
      title: 'Lubricant Solutions',
      description: 'High-performance lubricants engineered for durability, efficiency, and sustainability across automotive and industrial applications.',
      image: '/lovable-uploads/78a21ab5-c4d8-4ba0-950a-a9bd77b3ba77.png',
      route: '/products/lubricant-solutions',
      gradient: 'from-blue-600 to-indigo-600',
      subcategories: [
        { name: 'Lubricants', route: '/products/lubricant-solutions' }
      ]
    },
    {
      icon: Beaker,
      title: 'Industrial & Specialty Chemicals',
      description: 'Advanced additives for performance and reliability, engineered to meet stringent global standards.',
      image: '/lovable-uploads/8309a182-6c29-4371-9893-bbeff2da30ad.png',
      route: '/products/industrial-chemicals',
      gradient: 'from-purple-600 to-violet-600'
    },
    {
      icon: Droplets,
      title: 'Petroleum Products',
      description: 'Premium petroleum components sourced globally, forming the backbone of high-quality fuels and lubricants.',
      image: '/lovable-uploads/48ef8a6e-d3bc-41e6-8ccc-189620e4be75.png',
      route: '/products/petroleum-products',
      gradient: 'from-orange-600 to-red-600'
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section with Background Image */}
      <section className="relative min-h-screen">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/68f8c3fa-c31b-4fd2-a7c8-c87a18c4426e.png"
            alt="Adinos solutions overview"
            className="w-full h-full object-cover"
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        {/* Content */}
        <div className="relative h-screen flex items-center justify-center z-10">
          <div className="max-w-4xl mx-auto text-center text-white px-4">
            <div className="mb-8">
              
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-7xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent">
                Adinos Solutions
              </span>
            </h1>
              
            <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl mb-8 text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Comprehensive portfolio of fuels, lubricants, and specialty chemicals engineered for performance, sustainability, and innovation.
            </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Grid Section */}
      <section 
        id="solutions"
        data-animate
        className={`py-20 bg-white transition-all duration-1000 transform ${
          isVisible.solutions ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-adinos-navy mb-6">Our Product Portfolio</h2>
            <div className="w-24 h-1 bg-adinos-green mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our comprehensive range of solutions designed to meet the evolving needs of modern industries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {products.map((product, index) => (
              <div 
                key={index}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105"
              >
                {/* Background Image */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300"></div>
                  
                  {/* Icon Overlay */}
                  <div className="absolute top-6 left-6">
                    <div className={`w-16 h-16 bg-gradient-to-r ${product.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <product.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-adinos-navy mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-adinos-navy group-hover:to-blue-600 group-hover:bg-clip-text transition-all duration-300">
                    {product.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {product.description}
                  </p>
                  
                  {/* Subcategories */}
                  {product.subcategories && (
                    <div className="mb-6">
                      <p className="text-sm font-semibold text-adinos-navy mb-3">Available Solutions:</p>
                      <div className="flex flex-wrap gap-2">
                        {product.subcategories.map((sub, subIndex) => (
                          <button
                            key={subIndex}
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(sub.route);
                            }}
                            className="px-3 py-1 text-xs font-medium bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors duration-200"
                          >
                            {sub.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <Button 
                    onClick={() => {
                      navigate(product.route);
                    }}
                    className={`bg-gradient-to-r ${product.gradient} hover:scale-105 text-white px-6 py-3 rounded-full transition-all duration-300 group-hover:shadow-lg`}
                  >
                    <Eye className="mr-2 w-4 h-4" />
                    View Details
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${product.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-adinos-navy via-blue-900 to-purple-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-adinos-green/30 to-blue-500/30 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Ready to Transform Your Operations?
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Partner with Adinos to access cutting-edge solutions that drive performance, efficiency, and sustainability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => navigate('/contact')}
                className="bg-adinos-green hover:bg-emerald-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                Get Consultation
                <ArrowRight className="ml-3 w-6 h-6" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;