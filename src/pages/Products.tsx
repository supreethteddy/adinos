import React, { useEffect, useState } from 'react';
import { Fuel, Wrench, Beaker, Droplets, ArrowRight, Eye } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';
import AnimatedHeroBanner from '@/components/AnimatedHeroBanner';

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
      gradient: 'from-green-600 to-emerald-600'
    },
    {
      icon: Wrench,
      title: 'Lubricant Solutions',
      description: 'High-performance lubricants engineered for durability, efficiency, and sustainability across automotive and industrial applications.',
      image: '/lovable-uploads/78a21ab5-c4d8-4ba0-950a-a9bd77b3ba77.png',
      route: '/products/lubricant-solutions',
      gradient: 'from-blue-600 to-indigo-600'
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
      {/* Hero Section - Animated Banner */}
      <AnimatedHeroBanner
        backgroundImage="/lovable-uploads/68f8c3fa-c31b-4fd2-a7c8-c87a18c4426e.png"
        backgroundAlt="Adinos solutions overview"
        icon={Eye}
        iconText="Our Products"
        title="Adinos Solutions"
        subtitle="Comprehensive Product Portfolio"
        description="Comprehensive portfolio of fuels, lubricants, and specialty chemicals engineered for performance, sustainability, and innovation across diverse industries."
        ctaText="Discover Our Solutions"
        ctaAction={() => document.getElementById('solutions')?.scrollIntoView({ behavior: 'smooth' })}
        alignment="left"
        backgroundOpacity="light"
      />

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

          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {products.map((product, index) => (
              <div 
                key={index}
                onClick={() => {
                  console.log('Card clicked, navigating to:', product.route);
                  navigate(product.route);
                }}
                className="group relative bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 cursor-pointer"
              >
                {/* Background Image */}
                <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                  <img 
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300"></div>
                  
                  {/* Icon Overlay */}
                  <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
                    <div className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r ${product.gradient} rounded-xl sm:rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <product.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-6 lg:p-8">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-adinos-navy mb-3 sm:mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-adinos-navy group-hover:to-green-600 group-hover:bg-clip-text transition-all duration-300">
                    {product.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed">
                    {product.description}
                  </p>
                  
                  <Button 
                    onClick={() => {
                      console.log('Button clicked, navigating to:', product.route);
                      console.log('Product title:', product.title);
                      navigate(product.route);
                    }}
                    size={isMobile ? "sm" : "default"}
                    className={`bg-gradient-to-r ${product.gradient} hover:scale-105 text-white px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-full transition-all duration-300 group-hover:shadow-lg w-full sm:w-auto text-xs sm:text-sm`}
                  >
                    <Eye className="mr-1 sm:mr-2 w-3 h-3 sm:w-4 sm:h-4" />
                    View Details
                    <ArrowRight className="ml-1 sm:ml-2 w-3 h-3 sm:w-4 sm:h-4" />
                  </Button>
                </div>

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${product.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl sm:rounded-3xl`}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-adinos-navy via-gray-900 to-slate-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-adinos-green/30 to-emerald-500/30 rounded-full blur-3xl animate-float"></div>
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