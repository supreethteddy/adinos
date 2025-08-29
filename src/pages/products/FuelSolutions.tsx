import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle, Leaf, Snowflake, Shield, Factory, Truck, Zap, Globe, FlaskConical, Award, TreePine } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';

interface VisibilityState {
  intro: boolean;
  products: boolean;
  technical: boolean;
  certifications: boolean;
  sustainability: boolean;
  useCases: boolean;
}

const FuelSolutions = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    intro: false,
    products: false,
    technical: false,
    certifications: false,
    sustainability: false,
    useCases: false,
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

  return (
    <div className="overflow-hidden">
      {/* Hero Section with Banner Image */}
      <section className="relative min-h-screen">
        {/* Banner Image Background */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/3b5dfd05-6ff9-4c94-9cbf-4740f730d8cc.png"
            alt="Adinos eco-friendly fuel station"
            className="w-full h-full object-cover"
          />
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
          <div className="absolute top-1/4 left-10 w-40 h-40 bg-gradient-to-r from-green-400/30 to-emerald-400/30 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-gradient-to-r from-teal-400/25 to-cyan-400/25 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/3 w-28 h-28 bg-gradient-to-r from-emerald-400/25 to-green-400/25 rounded-full blur-2xl animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/3 right-1/4 w-20 h-20 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 rounded-full blur-xl animate-float" style={{ animationDelay: '3s' }}></div>
        </div>
        
        <div className="relative h-screen flex items-center justify-center z-10">
          <div className="max-w-4xl mx-auto text-center px-4">
            <div className="animate-fade-in">
              {/* Card Container */}
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-white/20">
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8 leading-tight">
                  <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                    Fuel Solutions
                  </span>
                </h1>
                
                <h2 className="text-xl md:text-3xl lg:text-4xl font-semibold text-adinos-navy">
                  Renewable Fuels for a Sustainable Future
                </h2>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Renewable Fuels Introduction */}
      <section 
        id="intro"
        data-animate
        className={`py-24 bg-white relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.intro ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-adinos-navy mb-6">
                <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Renewable Fuels
                </span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-green-600 to-emerald-600 mx-auto mb-8"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Crafting biofuels that serve more than energy — they serve the planet
              </p>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              {/* Left Content */}
              <div className="space-y-8">
                <Card className="border-0 shadow-xl bg-gradient-to-br from-green-50 to-emerald-50">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="bg-green-600 rounded-xl p-3">
                        <Leaf className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-adinos-navy mb-2">Sustainable Innovation</h3>
                        <p className="text-gray-700 leading-relaxed">
                          At Adinos, we craft biofuels that serve more than energy — they serve the planet. Designed to lower emissions and reduce carbon footprint, our renewable fuels help industries move forward sustainably.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-50 to-cyan-50">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="bg-blue-600 rounded-xl p-3">
                        <Shield className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-adinos-navy mb-2">Performance & Compliance</h3>
                        <p className="text-gray-700 leading-relaxed">
                          Without compromising on performance, reliability, or compliance. Our specialized biodiesel products meet stringent global standards.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Content - Key Stats */}
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl p-8 text-white">
                  <h3 className="text-3xl font-bold mb-6">Our Impact</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold mb-2">2</div>
                      <p className="text-green-100">Specialized Products</p>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold mb-2">100%</div>
                      <p className="text-green-100">Renewable Sources</p>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold mb-2">Global</div>
                      <p className="text-green-100">Standards</p>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold mb-2">Clean</div>
                      <p className="text-green-100">Emissions</p>
                    </div>
                  </div>
                </div>

                {/* Product Types Preview */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white border border-green-200 rounded-xl p-4 text-center hover:shadow-lg transition-shadow">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Zap className="w-6 h-6 text-green-600" />
                    </div>
                    <h4 className="font-semibold text-adinos-navy">NeoFuel</h4>
                    <p className="text-sm text-gray-600">B100 Biodiesel</p>
                  </div>
                  <div className="bg-white border border-blue-200 rounded-xl p-4 text-center hover:shadow-lg transition-shadow">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Snowflake className="w-6 h-6 text-blue-600" />
                    </div>
                    <h4 className="font-semibold text-adinos-navy">NeuDiesel</h4>
                    <p className="text-sm text-gray-600">Premium Distilled</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Applications Banner */}
            <div className="bg-gradient-to-r from-adinos-navy to-emerald-900 rounded-2xl p-8 text-white text-center">
              <h3 className="text-2xl font-bold mb-4">Tailored for Diverse Applications</h3>
              <div className="flex flex-wrap justify-center gap-6">
                <div className="flex items-center gap-2">
                  <Factory className="w-5 h-5" />
                  <span>Industrial</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-5 h-5" />
                  <span>Transportation</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  <span>Marine</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  <span>Power Generation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Details Section */}
      <section 
        id="products"
        data-animate
        className={`py-24 bg-gray-50 relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.products ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            
            {/* Section Header */}
            <div className="text-center mb-20">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-adinos-navy mb-6">
                Our Fuel Solutions
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-green-600 to-blue-600 mx-auto mb-6"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Professional-grade biodiesel solutions designed for optimal performance and environmental responsibility
              </p>
            </div>

            {/* NeoFuel - B100 Biodiesel */}
            <div className="mb-24">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Content */}
                <div className="order-2 lg:order-1">
                  <div className="mb-8">
                    <div className="inline-flex items-center gap-3 mb-4">
                      <span className="bg-green-600 text-white text-sm font-bold px-3 py-1 rounded-full">01</span>
                      <span className="text-green-600 font-semibold text-sm uppercase tracking-wide">B100 Biodiesel</span>
                    </div>
                    <h3 className="text-3xl lg:text-4xl font-bold text-adinos-navy mb-6">NeoFuel</h3>
                    <p className="text-lg text-gray-700 leading-relaxed mb-8">
                      A clean-burning, 100% renewable biodiesel that significantly reduces harmful emissions and supports carbon-conscious operations across diverse industrial applications.
                    </p>
                  </div>

                  {/* Benefits Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                    <div>
                      <h4 className="font-semibold text-adinos-navy mb-4">Key Benefits</h4>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">Helps lower overall carbon footprint</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">Reduces NOx, CO₂, and particulate matter</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">Compatible with most diesel engines</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">Ideal for transport, mining, and power generation</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-adinos-navy mb-4">Applications</h4>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                          <Truck className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">Fleet vehicles and transportation</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Factory className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">Heavy equipment and machinery</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Zap className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">Stationary engines and power systems</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Zap className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">Gensets in warmer climates</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Image */}
                <div className="order-1 lg:order-2">
                  <div className="relative">
                    <img 
                      src="/lovable-uploads/2a93193a-ed62-4afe-aa47-557aa6571a5d.png"
                      alt="NeoFuel B100 Biodiesel truck refueling at sustainable fuel station"
                      className="w-full h-auto rounded-2xl shadow-2xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-green-900/20 to-transparent rounded-2xl"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Separator */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-24"></div>

            {/* NeuDiesel - Distilled Premium Biodiesel */}
            <div className="mb-24">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Image */}
                <div className="order-1">
                  <div className="relative">
                    <img 
                      src="/lovable-uploads/944046ec-b57d-48c7-8fd9-b5cd01e8361b.png"
                      alt="NeuDiesel premium distilled biodiesel engine in cold conditions"
                      className="w-full h-auto rounded-2xl shadow-2xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent rounded-2xl"></div>
                  </div>
                </div>

                {/* Content */}
                <div className="order-2">
                  <div className="mb-8">
                    <div className="inline-flex items-center gap-3 mb-4">
                      <span className="bg-blue-600 text-white text-sm font-bold px-3 py-1 rounded-full">02</span>
                      <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">Premium Distilled</span>
                    </div>
                    <h3 className="text-3xl lg:text-4xl font-bold text-adinos-navy mb-6">NeuDiesel</h3>
                    <p className="text-lg text-gray-700 leading-relaxed mb-8">
                      A high-purity, distilled biodiesel developed for optimal combustion and superior performance — even in cold or demanding environments where reliability is critical.
                    </p>
                  </div>

                  {/* Benefits Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                    <div>
                      <h4 className="font-semibold text-adinos-navy mb-4">Key Benefits</h4>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">Lower moisture content, cleaner burn</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">Excellent cold flow properties</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">Extended shelf life and storage stability</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">Suitable for high-performance applications</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-adinos-navy mb-4">Applications</h4>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                          <Zap className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">Remote power stations</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Snowflake className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">Colder geographies</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Globe className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">Marine applications</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">Critical backup power</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Overview */}
      <section 
        id="technical"
        data-animate
        className={`py-24 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.technical ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-adinos-navy mb-8">
                <FlaskConical className="inline-block w-12 h-12 mr-4 text-blue-600" />
                Technical Overview
              </h2>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-white/50">
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                Our biodiesels are produced using sustainable feedstocks like:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 text-center">
                  <Leaf className="w-12 h-12 text-adinos-green mx-auto mb-4" />
                  <h4 className="font-bold text-adinos-navy mb-2">Used Cooking Oil</h4>
                  <p className="text-gray-600">(UCO)</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 text-center">
                  <Leaf className="w-12 h-12 text-adinos-green mx-auto mb-4" />
                  <h4 className="font-bold text-adinos-navy mb-2">Vegetable Oils</h4>
                  <p className="text-gray-600">Sustainable sources</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 text-center">
                  <Leaf className="w-12 h-12 text-adinos-green mx-auto mb-4" />
                  <h4 className="font-bold text-adinos-navy mb-2">Animal Fats</h4>
                  <p className="text-gray-600">Renewable feedstock</p>
                </div>
              </div>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                Through advanced transesterification and multi-stage distillation, we ensure consistent quality and compliance with international fuel specifications, resulting in low sulfur content, better ignition quality, and cleaner emissions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Standards */}
      <section 
        id="certifications"
        data-animate
        className={`py-24 bg-white relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.certifications ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-20">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-adinos-navy mb-6">
                Certifications & Standards
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mb-8"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Our renewable fuels are manufactured and tested in accordance with rigorous international standards
              </p>
            </div>

            {/* Standards Grid */}
            <div className="space-y-12">
              {/* Global Standards */}
              <div>
                <h3 className="text-2xl font-bold text-adinos-navy mb-8 text-center">
                  International Standards Compliance
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[
                    { 
                      standard: 'EN 14214', 
                      description: 'European biodiesel standard for automotive applications',
                      region: 'Europe',
                      color: 'blue'
                    },
                    { 
                      standard: 'ASTM D6751', 
                      description: 'US biodiesel standard for fuel quality specifications',
                      region: 'United States',
                      color: 'green'
                    },
                    { 
                      standard: 'IS 15607:2005', 
                      description: 'Indian biodiesel specification for domestic markets',
                      region: 'India',
                      color: 'indigo'
                    }
                  ].map((cert, index) => (
                    <div key={index} className="group">
                      <div className={`border-l-4 border-${cert.color}-600 pl-6 py-4 hover:pl-8 transition-all duration-300`}>
                        <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 bg-${cert.color}-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                            <Award className={`w-6 h-6 text-${cert.color}-600`} />
                          </div>
                          <div>
                            <h4 className="font-bold text-adinos-navy text-lg mb-1">{cert.standard}</h4>
                            <p className={`text-xs font-semibold text-${cert.color}-600 mb-2 uppercase tracking-wider`}>{cert.region}</p>
                            <p className="text-gray-600 text-sm leading-relaxed">{cert.description}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Compatibility Section */}
              <div className="border-t border-gray-200 pt-12">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-adinos-navy mb-4">
                    Engine Compatibility & Performance
                  </h3>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Validated for optimal performance across diverse engine types and applications
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <Shield className="w-8 h-8 text-blue-600" />
                        <h4 className="font-bold text-adinos-navy text-xl">OEM Compatibility</h4>
                      </div>
                      <p className="text-gray-700 mb-6 leading-relaxed">
                        Extensively tested and validated for most diesel engines with or without modifications, 
                        ensuring seamless integration into existing fleet operations.
                      </p>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span className="text-gray-700">Heavy-duty commercial vehicles</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span className="text-gray-700">Industrial machinery and equipment</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span className="text-gray-700">Marine and stationary engines</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="inline-flex items-center justify-center w-32 h-32 bg-blue-600 rounded-full mb-4">
                        <span className="text-white text-3xl font-bold">98%</span>
                      </div>
                      <p className="text-lg font-semibold text-adinos-navy mb-2">Engine Compatibility</p>
                      <p className="text-gray-600 text-sm">Across major diesel engine manufacturers</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Impact */}
      <section 
        id="sustainability"
        data-animate
        className={`py-24 bg-gradient-to-br from-green-50 via-emerald-50 to-cyan-50 relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.sustainability ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-adinos-navy mb-8">
                <Globe className="inline-block w-12 h-12 mr-4 text-adinos-green" />
                Sustainability Impact
              </h2>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-white/50">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
                <div>
                  <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                    Switching to Adinos biodiesel supports real-world environmental progress through innovative sustainable fuel solutions:
                  </p>
                  <div className="bg-green-50 rounded-xl p-6">
                    <p className="text-sm font-semibold text-green-800 mb-2">Our Sustainability Ecosystem:</p>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>• Advanced biofuel research and development</li>
                      <li>• Carbon footprint reduction strategies</li>
                      <li>• Renewable energy integration</li>
                      <li>• Global environmental impact assessment</li>
                    </ul>
                  </div>
                </div>
                <div className="relative">
                  <img 
                    src="/lovable-uploads/460681bb-eb64-455f-a165-9087f06bac1a.png"
                    alt="Sustainable fuel research and development ecosystem"
                    className="block w-full max-w-md mx-auto rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-8 text-center">
                  <div className="text-5xl mb-4">🌿</div>
                  <h4 className="font-bold text-adinos-navy text-xl mb-4">Up to 85% Reduction</h4>
                  <p className="text-gray-700">in CO₂ emissions compared to fossil diesel</p>
                </div>
                
                <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-8 text-center">
                  <div className="text-5xl mb-4">🌳</div>
                  <h4 className="font-bold text-adinos-navy text-xl mb-4">Every 1,000 Liters</h4>
                  <p className="text-gray-700">saves ~2.7 tons of CO₂ (equivalent to planting 40 trees)</p>
                </div>
                
                <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-8 text-center">
                  <div className="text-5xl mb-4">🔄</div>
                  <h4 className="font-bold text-adinos-navy text-xl mb-4">100% Renewable</h4>
                  <p className="text-gray-700">Made from renewable & recycled sources</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases by Industry */}
      <section 
        id="useCases"
        data-animate
        className={`py-24 bg-white relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.useCases ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-20">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-adinos-navy mb-6">
                Use Cases by Industry
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mb-8"></div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Transforming operations across diverse sectors with sustainable fuel solutions
              </p>
            </div>

            {/* Industries Grid */}
            <div className="space-y-16">
              {/* Transportation & Logistics */}
              <div className="group">
                <div className="border-l-4 border-blue-600 pl-8 py-6 hover:pl-12 transition-all duration-300">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Truck className="w-8 h-8 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-adinos-navy mb-2">Logistics & Transport</h3>
                        <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Fleet Operations</p>
                      </div>
                    </div>
                    <div className="flex-1 lg:text-right">
                      <p className="text-gray-700 leading-relaxed mb-4">
                        Cleaner fleets, better ESG scores, and reduced operational costs through sustainable fuel adoption.
                      </p>
                      <div className="flex flex-wrap gap-3 lg:justify-end">
                        <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">Commercial Vehicles</span>
                        <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">Long-haul Transportation</span>
                        <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">Last-mile Delivery</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Power & Utilities */}
              <div className="group">
                <div className="border-l-4 border-orange-600 pl-8 py-6 hover:pl-12 transition-all duration-300">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Zap className="w-8 h-8 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-adinos-navy mb-2">Power & Utilities</h3>
                        <p className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Energy Generation</p>
                      </div>
                    </div>
                    <div className="flex-1 lg:text-right">
                      <p className="text-gray-700 leading-relaxed mb-4">
                        Reliable energy for remote or off-grid sites with consistent performance and reduced emissions.
                      </p>
                      <div className="flex flex-wrap gap-3 lg:justify-end">
                        <span className="bg-orange-50 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">Generator Sets</span>
                        <span className="bg-orange-50 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">Backup Power</span>
                        <span className="bg-orange-50 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">Remote Operations</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mining & Construction */}
              <div className="group">
                <div className="border-l-4 border-gray-600 pl-8 py-6 hover:pl-12 transition-all duration-300">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Factory className="w-8 h-8 text-gray-600" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-adinos-navy mb-2">Mining & Construction</h3>
                        <p className="text-gray-600 font-semibold text-sm uppercase tracking-wider">Heavy Industry</p>
                      </div>
                    </div>
                    <div className="flex-1 lg:text-right">
                      <p className="text-gray-700 leading-relaxed mb-4">
                        Lower emissions and reduced maintenance costs for heavy machinery and equipment operations.
                      </p>
                      <div className="flex flex-wrap gap-3 lg:justify-end">
                        <span className="bg-gray-50 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">Heavy Machinery</span>
                        <span className="bg-gray-50 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">Excavators</span>
                        <span className="bg-gray-50 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">Industrial Equipment</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Marine & Backup Power */}
              <div className="group">
                <div className="border-l-4 border-indigo-600 pl-8 py-6 hover:pl-12 transition-all duration-300">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Globe className="w-8 h-8 text-indigo-600" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-adinos-navy mb-2">Marine & Backup Power</h3>
                        <p className="text-indigo-600 font-semibold text-sm uppercase tracking-wider">Maritime Operations</p>
                      </div>
                    </div>
                    <div className="flex-1 lg:text-right">
                      <p className="text-gray-700 leading-relaxed mb-4">
                        Consistent cold flow properties and excellent storage stability for marine and backup applications.
                      </p>
                      <div className="flex flex-wrap gap-3 lg:justify-end">
                        <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">Marine Vessels</span>
                        <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">Emergency Systems</span>
                        <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">Offshore Operations</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="mt-20 text-center bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-12">
              <h3 className="text-2xl font-bold text-adinos-navy mb-4">
                Industry-Specific Solutions
              </h3>
              <p className="text-gray-600 max-w-2xl mx-auto mb-6">
                Each application requires tailored fuel specifications. Our experts work with you to optimize performance for your specific operational requirements.
              </p>
              <div className="inline-flex items-center gap-2 text-blue-600 font-semibold">
                <CheckCircle className="w-5 h-5" />
                <span>Custom formulations available for specialized applications</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-br from-adinos-navy via-blue-900 to-purple-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMC4xIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2EpIi8+PC9zdmc+')] opacity-30"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
              <span className="bg-gradient-to-r from-adinos-green to-emerald-400 bg-clip-text text-transparent">
                Ready to Switch
              </span>
              <br />
              <span className="text-white">
                to Renewable Fuels?
              </span>
            </h2>
            
            <p className="text-xl text-gray-300 leading-relaxed mb-12">
              Partner with Adinos to transform your fuel strategy and reduce your environmental impact. 
              Contact our experts to discuss your specific requirements and get a customized solution.
            </p>
            
            <Button 
              size="lg" 
              onClick={() => navigate('/contact')}
              className="bg-gradient-to-r from-adinos-green to-emerald-600 hover:from-emerald-600 hover:to-adinos-green text-white px-12 py-4 rounded-full text-lg font-semibold transform hover:scale-105 transition-all duration-300 shadow-xl"
            >
              Get Started Today
              <ArrowLeft className="ml-3 w-6 h-6 rotate-180" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FuelSolutions;