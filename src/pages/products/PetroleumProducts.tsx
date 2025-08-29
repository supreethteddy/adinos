import React, { useEffect, useState } from 'react';
import { ArrowLeft, Factory, Truck, Globe, Shield, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

interface VisibilityState {
  applications: boolean;
  products: boolean;
  commitment: boolean;
}

const PetroleumProducts = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    applications: false,
    products: false,
    commitment: false,
  });

  useEffect(() => {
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
      observer.disconnect();
    };
  }, []);

  const applications = [
    {
      icon: Factory,
      title: 'Base stock supply',
      description: 'for advanced lubricant formulations',
      gradient: 'from-orange-600 to-red-600'
    },
    {
      icon: Truck,
      title: 'Intermediate feedstocks',
      description: 'critical for specialty chemical production',
      gradient: 'from-blue-600 to-indigo-600'
    },
    {
      icon: Globe,
      title: 'High-grade blending components',
      description: 'for industrial and commercial fuels',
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
          <div className="absolute inset-0 bg-gradient-to-br from-adinos-navy/80 via-blue-900/75 to-purple-900/80"></div>
        </div>
        
        {/* Back to Products Button */}
        <div className="absolute top-6 left-6 z-20">
          <Button 
            onClick={() => navigate('/products')}
            variant="outline"
            className="border-white/30 text-white hover:bg-white hover:text-adinos-navy backdrop-blur-lg bg-white/10 transition-all duration-500 font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Products
          </Button>
        </div>
        
        {/* Enhanced Floating Animation Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-10 w-40 h-40 bg-gradient-to-r from-orange-400/30 to-red-400/30 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-gradient-to-r from-yellow-400/25 to-orange-400/25 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/3 w-28 h-28 bg-gradient-to-r from-red-400/25 to-pink-400/25 rounded-full blur-2xl animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/3 right-1/4 w-20 h-20 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 rounded-full blur-xl animate-float" style={{ animationDelay: '3s' }}></div>
        </div>
        
        {/* Content */}
        <div className="relative h-full flex items-center z-10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl">
              <div className="flex items-center justify-center min-h-[60vh]">
                <div className="w-full max-w-lg">
                {/* Enhanced Text Container with Maximum Transparency - Mobile Optimized */}
                <div className="bg-black/8 backdrop-blur-md rounded-xl p-4 sm:p-6 lg:p-8 border border-white/20 max-w-sm sm:max-w-xl shadow-2xl">
                  <div className="inline-flex items-center gap-2 bg-black/15 backdrop-blur-sm px-2 sm:px-3 py-1 sm:py-1.5 rounded-full border border-white/30 mb-3 sm:mb-4">
                    <div className="w-2 h-2 bg-adinos-green rounded-full animate-pulse"></div>
                    <span className="text-xs font-semibold text-white">Petroleum Products</span>
                  </div>
                  
                  <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold mb-2 sm:mb-3 leading-tight text-white" style={{ textShadow: '3px 3px 6px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.5)' }}>
                    Premium Components
                  </h1>
                  
                  <h2 className="text-sm sm:text-base md:text-lg lg:text-xl mb-3 sm:mb-4 text-white font-medium" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 15px rgba(0,0,0,0.4)' }}>
                    Foundation of Quality
                  </h2>
                  
                  <p className="text-xs sm:text-sm md:text-base leading-relaxed mb-4 sm:mb-6 text-white font-medium" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 15px rgba(0,0,0,0.4)' }}>
                    Premium petroleum components sourced globally, forming the backbone of high-quality fuels and lubricants.
                  </p>
                  
                  <Button 
                    size="lg"
                    className="bg-adinos-green hover:bg-emerald-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl font-semibold shadow-lg text-xs sm:text-sm w-full sm:w-auto"
                    onClick={() => navigate('/contact')}
                  >
                    Learn More
                    <ArrowLeft className="ml-1 sm:ml-2 w-3 h-3 sm:w-4 sm:h-4 rotate-180" />
                  </Button>
                </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Applications Section */}
      <section 
        id="applications"
        data-animate
        className={`py-24 bg-gradient-to-br from-slate-50 via-white to-gray-100 transition-all duration-1000 transform ${
          isVisible.applications ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-3 h-3 bg-gradient-to-r from-orange-400 to-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-semibold text-adinos-green uppercase tracking-wider">Applications</span>
              <div className="w-3 h-3 bg-gradient-to-r from-orange-400 to-red-500 rounded-full animate-pulse"></div>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-adinos-navy mb-6 leading-tight">
              Core Applications
            </h2>
            <div className="w-20 md:w-32 h-1.5 bg-gradient-to-r from-orange-400 via-red-500 to-yellow-400 mx-auto mb-8 rounded-full shadow-lg"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Powering industries with precision-engineered petroleum solutions
            </p>
          </div>
          
          {/* Redesigned Layout with Central Image */}
          <div className="relative max-w-7xl mx-auto">
            {/* Central Image */}
            <div className="flex justify-center mb-16">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-400/30 to-blue-600/30 rounded-3xl transform rotate-1 group-hover:-rotate-1 transition-transform duration-700"></div>
                <img 
                  src="/lovable-uploads/6d6f600a-74ca-4527-9a99-be1522f91a5a.png"
                  alt="Industrial Processing Facility - Petroleum Products Applications"
                  className="relative w-full max-w-2xl h-auto rounded-3xl shadow-2xl group-hover:shadow-3xl transition-all duration-700 transform group-hover:scale-105"
                />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-r from-orange-400 to-red-500 rounded-full opacity-30 blur-2xl group-hover:opacity-40 transition-opacity duration-700"></div>
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full opacity-20 blur-xl group-hover:opacity-30 transition-opacity duration-700"></div>
                
                {/* Floating Badge */}
                <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm rounded-full px-6 py-3 shadow-xl transform group-hover:scale-110 transition-transform duration-300">
                  <span className="text-sm font-bold text-adinos-navy">Industrial Excellence</span>
                </div>
              </div>
            </div>
            
            {/* Redesigned Application Cards in Aligned Layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
              {applications.map((app, index) => {
                const Icon = app.icon;
                
                return (
                  <div 
                    key={index}
                    className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-6 border border-gray-100 overflow-hidden h-full flex flex-col"
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    {/* Enhanced Background Effects */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${app.gradient} opacity-0 group-hover:opacity-20 rounded-3xl transition-all duration-700`}></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    
                    {/* Number Badge */}
                    <div className="absolute top-6 right-6 w-8 h-8 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full flex items-center justify-center group-hover:scale-125 transition-transform duration-300">
                      <span className="text-sm font-bold text-gray-600">{index + 1}</span>
                    </div>
                    
                    {/* Large Floating Icon */}
                    <div className={`w-20 h-20 bg-gradient-to-br ${app.gradient} rounded-3xl flex items-center justify-center mb-8 group-hover:scale-125 group-hover:rotate-6 transition-all duration-500 shadow-xl group-hover:shadow-2xl mx-auto`}>
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    
                    {/* Enhanced Content */}
                    <div className="text-center flex-1">
                      <h3 className="text-xl font-bold text-adinos-navy mb-4 group-hover:text-opacity-90 transition-all duration-300">
                        {app.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300 font-medium">
                        {app.description}
                      </p>
                    </div>
                    
                    {/* Bottom Accent */}
                    <div className={`absolute bottom-0 left-0 w-full h-3 bg-gradient-to-r ${app.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-3xl`}></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Key Offerings Section */}
      <section 
        id="products"
        data-animate
        className={`py-24 bg-gradient-to-br from-white via-gray-50 to-blue-50 transition-all duration-1000 delay-200 transform ${
          isVisible.products ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-semibold text-adinos-green uppercase tracking-wider">Premium Products</span>
              <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full animate-pulse"></div>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-adinos-navy mb-6 leading-tight">
              Key Offerings
            </h2>
            <div className="w-20 md:w-32 h-1.5 bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 mx-auto mb-8 rounded-full shadow-lg"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Premium petroleum solutions engineered for superior performance
            </p>
          </div>
          
          <div className="max-w-7xl mx-auto relative">
            {/* Background Image Positioned Creatively */}
            <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-96 h-96 opacity-10 hidden lg:block">
              <img 
                src="/lovable-uploads/74d00101-01a4-4084-996b-6647ddfd8792.png"
                alt="Background"
                className="w-full h-full object-cover rounded-full blur-sm"
              />
            </div>
            
            {/* Redesigned Product Cards in Offset Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Column - Image */}
              <div className="order-2 lg:order-1 relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-indigo-600/20 rounded-3xl transform rotate-2 group-hover:-rotate-1 transition-transform duration-700"></div>
                <img 
                  src="/lovable-uploads/74d00101-01a4-4084-996b-6647ddfd8792.png"
                  alt="Adinos Premium Petroleum Products - Industrial Barrels"
                  className="relative w-full h-auto rounded-3xl shadow-2xl group-hover:shadow-3xl transition-all duration-700 transform group-hover:scale-105"
                />
                <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full opacity-20 blur-2xl group-hover:opacity-35 transition-opacity duration-700"></div>
                <div className="absolute -top-8 -left-8 w-32 h-32 bg-gradient-to-r from-orange-400 to-red-500 rounded-full opacity-15 blur-xl group-hover:opacity-25 transition-opacity duration-700"></div>
                
                {/* Multiple Floating Badges */}
                <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-xl transform group-hover:scale-110 transition-transform duration-300">
                  <span className="text-sm font-bold text-adinos-navy">Premium Quality</span>
                </div>
                <div className="absolute bottom-6 right-6 bg-blue-500/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-xl transform group-hover:scale-110 transition-transform duration-300">
                  <span className="text-sm font-bold text-white">Certified</span>
                </div>
              </div>
              
              {/* Right Column - Stacked Product Cards */}
              <div className="order-1 lg:order-2 space-y-6">
                {products.map((product, index) => (
                  <div 
                    key={index}
                    className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100 overflow-hidden"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Simplified Background Effects */}
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-100/50 to-indigo-100/50 rounded-full -translate-y-10 translate-x-10 group-hover:scale-125 transition-all duration-500"></div>
                    
                    {/* Category Badge */}
                    <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-blue-500 to-indigo-500 text-white mb-4 shadow-md">
                      {product.category}
                    </div>
                    
                    {/* Product Info in Row Layout */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-adinos-navy mb-2 group-hover:text-blue-600 transition-colors duration-300">
                          {product.name}
                        </h3>
                        
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-2 h-2 bg-gradient-to-r from-orange-400 to-red-500 rounded-full"></div>
                          <span className="text-xs font-semibold text-gray-700 uppercase">
                            {product.type}
                          </span>
                        </div>
                        
                        <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                          {product.benefits}
                        </p>
                      </div>
                      
                      {/* Product Number */}
                      <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <span className="text-sm font-bold text-gray-600">{index + 1}</span>
                      </div>
                    </div>
                    
                    {/* Bottom Accent Line */}
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Commitment Section */}
      <section 
        id="commitment"
        data-animate
        className={`py-24 bg-gradient-to-br from-green-50 via-emerald-50 to-white transition-all duration-1000 delay-400 transform ${
          isVisible.commitment ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-3 mb-8">
                <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold text-adinos-green uppercase tracking-wider">Excellence Promise</span>
                <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse"></div>
              </div>
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-adinos-navy mb-10 leading-tight">
                <span className="text-adinos-navy">Our</span>
                <span className="bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent"> Commitment</span>
              </h2>
              
              <div className="space-y-6">
                {commitments.map((commitment, index) => (
                  <div 
                    key={index} 
                    className="group flex items-start gap-6 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <div className={`w-16 h-16 bg-gradient-to-r ${commitment.gradient} rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                      <commitment.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-adinos-navy mb-3 group-hover:text-opacity-90 transition-colors duration-300">
                        {commitment.title}
                      </h4>
                      <p className="text-gray-600 leading-relaxed font-medium group-hover:text-gray-700 transition-colors duration-300">
                        {commitment.description}
                      </p>
                    </div>
                    
                    {/* Decorative Elements */}
                    <div className="absolute top-4 right-4 w-2 h-2 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full opacity-60 group-hover:opacity-100 group-hover:scale-150 transition-all duration-500"></div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Enhanced Sustainability Image */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-emerald-600/20 rounded-3xl transform -rotate-1 group-hover:rotate-2 transition-transform duration-700"></div>
              <img 
                src="/lovable-uploads/5d4bf951-a97a-4dbc-8e41-3c7d5158501e.png"
                alt="Sustainability and Environmental Commitment"
                className="relative w-full h-auto rounded-3xl shadow-2xl group-hover:shadow-3xl transition-all duration-700 transform group-hover:scale-105"
              />
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full opacity-20 blur-2xl group-hover:opacity-35 transition-opacity duration-700"></div>
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full opacity-15 blur-xl group-hover:opacity-25 transition-opacity duration-700"></div>
              
              {/* Sustainability Badge */}
              <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-xl transform group-hover:scale-110 transition-transform duration-300">
                <span className="text-sm font-bold text-adinos-navy">Sustainable Future</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Closing Statement Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden">
        {/* Enhanced Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-48 h-48 bg-gradient-to-r from-orange-400/25 to-red-400/25 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-20 w-64 h-64 bg-gradient-to-r from-blue-400/25 to-indigo-400/25 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-r from-green-400/20 to-emerald-400/20 rounded-full blur-2xl animate-float" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <div className="relative bg-white rounded-3xl p-12 md:p-16 shadow-2xl hover:shadow-3xl transition-all duration-700 border border-gray-100 overflow-hidden group">
              {/* Enhanced Inner Effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-100/30 via-blue-100/30 to-green-100/30 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-orange-400/20 to-red-400/20 rounded-full -translate-x-16 -translate-y-16 group-hover:scale-150 transition-transform duration-700"></div>
              <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 rounded-full translate-x-20 translate-y-20 group-hover:scale-125 transition-transform duration-700"></div>
              
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-adinos-navy mb-10 leading-tight">
                  At Adinos, our petroleum products underpin your success by delivering uncompromising quality and sustainability, fueling performance at every level.
                </h2>
                
                {/* Enhanced Decorative Elements */}
                <div className="flex justify-center items-center gap-6 mb-8">
                  <div className="w-12 h-2 bg-gradient-to-r from-orange-400 to-red-500 rounded-full shadow-lg"></div>
                  <div className="w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full shadow-lg animate-pulse"></div>
                  <div className="w-12 h-2 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full shadow-lg"></div>
                </div>
                
                <div className="text-gray-600 text-xl font-bold tracking-wider">
                  <span className="text-orange-500">Excellence</span> • <span className="text-blue-500">Quality</span> • <span className="text-green-500">Sustainability</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PetroleumProducts;