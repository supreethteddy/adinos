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
          <div className="absolute inset-0 bg-gradient-to-br from-adinos-navy/70 via-blue-900/65 to-purple-900/70"></div>
        </div>
        
        {/* Back to Products Button */}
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
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Applications Cards */}
            <div className="grid grid-cols-1 gap-6">
              {applications.map((app, index) => {
                const Icon = app.icon;
                return (
                  <div 
                    key={index}
                    className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
                  >
                    {/* Background Gradient Effect */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${app.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}></div>
                    
                    {/* Icon */}
                    <div className={`w-12 h-12 bg-gradient-to-br ${app.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-lg font-bold text-adinos-navy mb-2 group-hover:text-opacity-90 transition-colors duration-300">
                      {app.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm group-hover:text-gray-700 transition-colors duration-300">
                      {app.description}
                    </p>
                    
                    {/* Decorative Element */}
                    <div className="absolute top-4 right-4 w-2 h-2 bg-gradient-to-r from-orange-400 to-red-500 rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                );
              })}
            </div>
            
            {/* Industrial Facility Image */}
            <div className="relative">
              <img 
                src="/lovable-uploads/6d6f600a-74ca-4527-9a99-be1522f91a5a.png"
                alt="Industrial Processing Facility - Petroleum Products Applications"
                className="w-full h-auto rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-r from-orange-400 to-red-500 rounded-full opacity-30 blur-xl"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full opacity-20 blur-xl"></div>
            </div>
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div>
                <div className="grid grid-cols-1 gap-6">
                  {products.map((product, index) => (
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
                        {product.benefits}
                      </p>
                      
                      {/* Decorative Bottom Element */}
                      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  ))}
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

      {/* Our Commitment Section */}
      <section 
        id="commitment"
        data-animate
        className={`py-20 bg-gradient-to-br from-green-50 to-emerald-100 transition-all duration-1000 delay-400 transform ${
          isVisible.commitment ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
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

      {/* Closing Statement Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-40 h-40 bg-gradient-to-r from-orange-400/20 to-red-400/20 rounded-full blur-2xl"></div>
          <div className="absolute bottom-10 right-10 w-56 h-56 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-r from-green-400/20 to-emerald-400/20 rounded-full blur-xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white rounded-3xl p-8 md:p-12 border-2 border-gradient-to-r from-orange-200 to-blue-200 shadow-2xl relative overflow-hidden">
              {/* Inner gradient border effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-orange-100/50 via-blue-100/50 to-green-100/50 rounded-3xl"></div>
              <div className="absolute inset-1 bg-white rounded-3xl"></div>
              
              <div className="relative z-10">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-adinos-navy mb-8 leading-tight">
                  At Adinos, our petroleum products underpin your success by delivering uncompromising quality and sustainability, fueling performance at every level.
                </h2>
                
                {/* Decorative Elements */}
                <div className="flex justify-center items-center gap-4 mb-6">
                  <div className="w-8 h-1 bg-gradient-to-r from-orange-400 to-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full"></div>
                  <div className="w-8 h-1 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full"></div>
                </div>
                
                <div className="text-gray-600 text-lg font-semibold">
                  Excellence • Quality • Sustainability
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