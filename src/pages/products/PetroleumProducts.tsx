import React, { useEffect, useState } from 'react';
import { Droplets, ArrowLeft, Globe, Truck, Factory, ChevronRight, Zap, Shield, Award, Star, Snowflake, Leaf } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';

interface VisibilityState {
  applications: boolean;
  products: boolean;
  infrastructure: boolean;
  engineering: boolean;
  environmental: boolean;
}

const PetroleumProducts = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    applications: false,
    products: false,
    infrastructure: false,
    engineering: false,
    environmental: false,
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
      description: 'For advanced lubricant formulations',
      gradient: 'from-orange-600 to-red-600'
    },
    {
      icon: Truck,
      title: 'Intermediate Feedstocks',
      description: 'Critical for specialty chemical production',
      gradient: 'from-blue-600 to-indigo-600'
    },
    {
      icon: Globe,
      title: 'High-Grade Blending Components',
      description: 'For industrial and commercial fuels',
      gradient: 'from-green-600 to-emerald-600'
    }
  ];

  const products = [
    {
      name: 'Base Oils (Group I & II)',
      type: 'SN 150 / SN 500',
      benefits: 'High purity and oxidative stability; ideal for broad lubricant use; also available as sustainable re-refined options supporting circular economy goals.',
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

  const commitments = [
    {
      icon: Shield,
      title: 'Stringent Quality Assurance',
      description: 'Every batch undergoes rigorous testing to meet global standards, ensuring consistent, reliable performance.',
      gradient: 'from-blue-600 to-indigo-600'
    },
    {
      icon: Leaf,
      title: 'Sustainability Focus',
      description: 'Offering re-refined base oils and eco-conscious products that align with global circular economy initiatives.',
      gradient: 'from-green-600 to-emerald-600'
    },
    {
      icon: Globe,
      title: 'Global Supply Chain Excellence',
      description: 'Leveraging our international network to provide timely deliveries that meet your specifications exactly.',
      gradient: 'from-purple-600 to-pink-600'
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section with Banner Image */}
      <section className="relative min-h-screen">
        {/* Banner Image Background */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/8335ff78-ff60-47bf-b2c0-9fc80f573d3f.png"
            alt="Premium Petroleum Products - Global Industrial Network"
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
                Petroleum Products
              </span>
            </h1>
            
            <h2 className="text-lg md:text-2xl lg:text-3xl font-semibold mb-6 md:mb-8 text-white/90 drop-shadow-lg">
              The Foundation Behind Every High-Performance Fuel & Lubricant
            </h2>
            
            <p className="text-sm md:text-lg lg:text-xl text-white font-medium leading-relaxed max-w-4xl mx-auto mb-8 md:mb-12 px-2 drop-shadow-lg">
              At Adinos, we provide carefully sourced, high-quality petroleum components that form the essential base for premium fuels, lubricants, and specialty chemicals. With rigorous quality control and global supply chain expertise, our petroleum products deliver the reliability and consistency required to drive your operations forward sustainably.
            </p>

            {/* Global Network Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 max-w-6xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl md:rounded-2xl p-3 md:p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <Globe className="w-6 h-6 md:w-10 md:h-10 text-blue-300 mx-auto mb-1 md:mb-2" />
                <div className="text-sm md:text-2xl font-bold text-white mb-1">Global</div>
                <div className="text-white text-xs md:text-sm font-medium">Supply Network</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl md:rounded-2xl p-3 md:p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <Factory className="w-6 h-6 md:w-10 md:h-10 text-emerald-300 mx-auto mb-1 md:mb-2" />
                <div className="text-sm md:text-2xl font-bold text-white mb-1">Premium</div>
                <div className="text-white text-xs md:text-sm font-medium">Quality Standards</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl md:rounded-2xl p-3 md:p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <Truck className="w-6 h-6 md:w-10 md:h-10 text-purple-300 mx-auto mb-1 md:mb-2" />
                <div className="text-sm md:text-2xl font-bold text-white mb-1">Reliable</div>
                <div className="text-white text-xs md:text-sm font-medium">Logistics</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl md:rounded-2xl p-3 md:p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="w-6 h-6 md:w-10 md:h-10 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-sm md:text-lg mx-auto mb-1 md:mb-2">✓</div>
                <div className="text-sm md:text-2xl font-bold text-white mb-1">Certified</div>
                <div className="text-white text-xs md:text-sm font-medium">Quality Assurance</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Applications Section */}
      <section 
        id="applications"
        data-animate
        className={`py-20 bg-gradient-to-br from-slate-50 to-gray-100 transition-all duration-1000 transform ${
          isVisible.applications ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-adinos-navy mb-6">
              Core Applications
            </h2>
            <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-orange-400 to-red-500 mx-auto mb-8"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {applications.map((app, index) => {
              const Icon = app.icon;
              return (
                <div 
                  key={index}
                  className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
                >
                  {/* Background Gradient Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${app.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}></div>
                  
                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${app.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-bold text-adinos-navy mb-4 group-hover:text-opacity-90 transition-colors duration-300">
                    {app.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    {app.description}
                  </p>
                  
                  {/* Decorative Element */}
                  <div className="absolute top-4 right-4 w-2 h-2 bg-gradient-to-r from-orange-400 to-red-500 rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Offerings Section */}
      <section 
        id="products"
        data-animate
        className={`py-20 bg-white transition-all duration-1000 delay-200 transform ${
          isVisible.products ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-adinos-navy mb-6">
              Key Offerings
            </h2>
            <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-blue-400 to-indigo-500 mx-auto mb-8"></div>
          </div>
          
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              {/* Content */}
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {products.slice(0, 2).map((product, index) => (
                    <div 
                      key={index}
                      className="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 overflow-hidden"
                    >
                      {/* Background Pattern */}
                      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-100/50 to-indigo-100/50 rounded-full -translate-y-12 translate-x-12 group-hover:scale-110 transition-transform duration-500"></div>
                      
                      {/* Category Badge */}
                      <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-blue-500 to-indigo-500 text-white mb-4">
                        {product.category}
                      </div>
                      
                      {/* Product Name */}
                      <h3 className="text-lg font-bold text-adinos-navy mb-2 group-hover:text-blue-600 transition-colors duration-300">
                        {product.name}
                      </h3>
                      
                      {/* Type */}
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-2 h-2 bg-gradient-to-r from-orange-400 to-red-500 rounded-full"></div>
                        <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                          {product.type}
                        </span>
                      </div>
                      
                      {/* Benefits */}
                      <p className="text-gray-600 leading-relaxed text-sm group-hover:text-gray-700 transition-colors duration-300">
                        {product.benefits.substring(0, 120)}...
                      </p>
                      
                      {/* Decorative Bottom Element */}
                      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  ))}
                </div>
                
                {/* Third Product - Full Width */}
                <div className="mt-6 group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
                  {/* Background Pattern */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-100/50 to-pink-100/50 rounded-full -translate-y-16 translate-x-16 group-hover:scale-110 transition-transform duration-500"></div>
                  
                  {/* Category Badge */}
                  <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-purple-500 to-pink-500 text-white mb-4">
                    {products[2].category}
                  </div>
                  
                  {/* Product Name */}
                  <h3 className="text-xl font-bold text-adinos-navy mb-3 group-hover:text-purple-600 transition-colors duration-300">
                    {products[2].name}
                  </h3>
                  
                  {/* Type */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 bg-gradient-to-r from-orange-400 to-red-500 rounded-full"></div>
                    <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                      {products[2].type}
                    </span>
                  </div>
                  
                  {/* Benefits */}
                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    {products[2].benefits}
                  </p>
                  
                  {/* Decorative Bottom Element */}
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
              
              {/* Image */}
              <div className="relative">
                <img 
                  src="/lovable-uploads/74d00101-01a4-4084-996b-6647ddfd8792.png"
                  alt="Adinos Premium Petroleum Products - Industrial Barrels"
                  className="w-full h-auto rounded-3xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full opacity-30 blur-xl"></div>
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-r from-orange-400 to-red-500 rounded-full opacity-20 blur-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure Excellence Section */}
      <section 
        id="infrastructure"
        data-animate
        className={`py-20 bg-gradient-to-br from-gray-50 to-blue-50 transition-all duration-1000 delay-300 transform ${
          isVisible.infrastructure ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
            <div>
              <div className="relative">
                <img 
                  src="/lovable-uploads/43b64574-8086-45b6-b66c-e2b6035397c9.png"
                  alt="Adinos TRIBOOST - Infrastructure Excellence"
                  className="w-full h-auto rounded-3xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 w-28 h-28 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full opacity-30 blur-xl"></div>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
                <Factory className="w-6 h-6 md:w-8 md:h-8 text-blue-500" />
                <span className="text-sm md:text-lg font-semibold text-adinos-green uppercase tracking-wide">Infrastructure Excellence</span>
              </div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-adinos-navy mb-6 md:mb-8 leading-tight">
                ADINOS 
                <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent"> TRIBOOST®</span>
              </h2>
              <p className="text-sm md:text-base lg:text-lg text-gray-600 mb-6 md:mb-8 leading-relaxed">
                Our state-of-the-art storage and distribution infrastructure ensures product integrity and reliable supply chain management for our premium petroleum products.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-adinos-navy mb-1">Advanced Storage Systems</h4>
                    <p className="text-gray-600">Temperature-controlled facilities maintaining product quality</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                  <div className="w-3 h-3 bg-indigo-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-adinos-navy mb-1">Quality Assurance</h4>
                    <p className="text-gray-600">Continuous monitoring and testing protocols</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                  <div className="w-3 h-3 bg-purple-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-adinos-navy mb-1">Efficient Distribution</h4>
                    <p className="text-gray-600">Optimized logistics for timely and secure delivery</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Excellence Section */}
      <section 
        id="engineering"
        data-animate
        className={`py-20 bg-white transition-all duration-1000 delay-500 transform ${
          isVisible.engineering ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
                <Zap className="w-6 h-6 md:w-8 md:h-8 text-yellow-500" />
                <span className="text-sm md:text-lg font-semibold text-adinos-green uppercase tracking-wide">Engineering Excellence</span>
              </div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-adinos-navy mb-6 md:mb-8 leading-tight">
                ENGINEERED TO 
                <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent"> PERFORM</span>
              </h2>
              <p className="text-sm md:text-base lg:text-lg text-gray-600 mb-6 md:mb-8 leading-relaxed">
                Our petroleum products are engineered with precision to deliver consistent performance across all operating conditions, ensuring maximum efficiency and reliability.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <Star className="w-6 h-6 text-adinos-green" />
                  <span className="font-semibold text-adinos-navy">Premium Quality</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-6 h-6 text-adinos-green" />
                  <span className="font-semibold text-adinos-navy">Superior Protection</span>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="w-6 h-6 text-adinos-green" />
                  <span className="font-semibold text-adinos-navy">Industry Standards</span>
                </div>
                <div className="flex items-center gap-3">
                  <Zap className="w-6 h-6 text-adinos-green" />
                  <span className="font-semibold text-adinos-navy">Peak Performance</span>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <img 
                  src="/lovable-uploads/78949ffe-04e2-4835-9237-049de89d39ff.png"
                  alt="Industrial Processing Facility - Engineering Excellence"
                  className="w-full h-auto rounded-3xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-20 blur-xl"></div>
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-r from-orange-400 to-red-500 rounded-full opacity-20 blur-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cold Weather Performance Section */}
      <section 
        className={`py-20 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 relative overflow-hidden`}
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-indigo-900/95 to-purple-900/90"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-4 md:mb-6">
              Built To Flow Through Ice
            </h2>
            <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6 md:mb-8"></div>
            <p className="text-sm md:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto px-2">
              ADINOS ZYFROST - Advanced cold-weather performance lubricants designed to maintain optimal flow characteristics even in extreme freezing conditions.
            </p>
          </div>
          
          <div className="mb-12 md:mb-16">
            <img 
              src="/lovable-uploads/0f2c5f01-81d0-409d-8e8b-24874c748b81.png"
              alt="Adinos ZYFROST - Built To Flow Through Ice"
              className="w-1/2 mx-auto h-auto rounded-3xl shadow-2xl"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="text-center">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                <Snowflake className="w-8 h-8 md:w-10 md:h-10 text-white" />
              </div>
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-white mb-3 md:mb-4">Extreme Cold Performance</h3>
              <p className="text-sm md:text-base text-gray-300">Maintains fluidity and performance in temperatures as low as -40°C</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                <Droplets className="w-8 h-8 md:w-10 md:h-10 text-white" />
              </div>
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-white mb-3 md:mb-4">Superior Flow Properties</h3>
              <p className="text-sm md:text-base text-gray-300">Advanced viscosity modifiers ensure consistent flow in all conditions</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                <Shield className="w-8 h-8 md:w-10 md:h-10 text-white" />
              </div>
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-white mb-3 md:mb-4">Equipment Protection</h3>
              <p className="text-sm md:text-base text-gray-300">Comprehensive protection against wear, corrosion, and cold-start damage</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Commitment Section */}
      <section 
        id="environmental"
        data-animate
        className={`py-20 bg-gradient-to-br from-green-50 to-emerald-100 transition-all duration-1000 delay-700 transform ${
          isVisible.environmental ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
            <div>
              <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
                <Shield className="w-6 h-6 md:w-8 md:h-8 text-blue-500" />
                <span className="text-sm md:text-lg font-semibold text-adinos-green uppercase tracking-wide">Our Commitment</span>
              </div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-adinos-navy mb-6 md:mb-8 leading-tight">
                Delivering 
                <span className="bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent"> Excellence</span>
              </h2>
              <p className="text-sm md:text-base lg:text-lg text-gray-600 mb-6 md:mb-8 leading-relaxed">
                At Adinos, our petroleum products underpin your success by delivering uncompromising quality and sustainability, fueling performance at every level.
              </p>
              
              <div className="space-y-4">
                {commitments.map((commitment, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                    <div className={`w-12 h-12 bg-gradient-to-r ${commitment.gradient} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <commitment.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-adinos-navy mb-2">{commitment.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{commitment.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="/lovable-uploads/5d4bf951-a97a-4dbc-8e41-3c7d5158501e.png"
                alt="Sustainability and Environmental Commitment"
                className="w-full h-auto rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 w-28 h-28 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full opacity-30 blur-xl"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full opacity-20 blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default PetroleumProducts;