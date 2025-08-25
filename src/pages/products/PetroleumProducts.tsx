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
  const [isVisible, setIsVisible] = useState<VisibilityState>({});

  useEffect(() => {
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

    return () => observer.disconnect();
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Banner */}
      <section className="relative min-h-screen">
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/6d4afe2c-1111-4eb0-a025-60fb84a03e65.png"
            alt="Industrial facility with digital network"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-adinos-navy/70 via-blue-900/65 to-purple-900/70"></div>
        </div>
        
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
        
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-10 w-32 h-32 bg-gradient-to-r from-orange-400/20 to-red-400/20 rounded-full blur-xl animate-float"></div>
          <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/3 w-20 h-20 bg-gradient-to-r from-red-400/20 to-pink-400/20 rounded-full blur-lg animate-float" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="relative h-screen flex items-center justify-center z-10">
          <div className="max-w-6xl mx-auto text-center text-white px-4">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-orange-300 via-red-300 to-yellow-300 bg-clip-text text-transparent">
                The Foundation Behind Every High-Performance Fuel & Lubricant
              </span>
            </h1>
            
            <p className="text-lg md:text-xl lg:text-2xl text-white leading-relaxed max-w-5xl mx-auto">
              At Adinos, we provide carefully sourced, high-quality petroleum components that form the essential base for premium fuels, lubricants, and specialty chemicals. With rigorous quality control and global supply chain expertise, our petroleum products deliver the reliability and consistency required to drive your operations forward sustainably.
            </p>
          </div>
        </div>
      </section>

      {/* Core Applications */}
      <section 
        id="applications"
        data-animate
        className={`py-24 bg-gradient-to-br from-gray-50 to-blue-50 transition-all duration-1000 transform ${
          isVisible.applications ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-adinos-navy mb-16">
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Core Applications
              </span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 p-4">
                  <Beaker className="w-full h-full text-white" />
                </div>
                <h3 className="text-xl font-bold text-adinos-navy mb-4">Base Stock Supply</h3>
                <p className="text-gray-600">Base stock supply for advanced lubricant formulations</p>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-purple-600 to-violet-600 p-4">
                  <Truck className="w-full h-full text-white" />
                </div>
                <h3 className="text-xl font-bold text-adinos-navy mb-4">Intermediate Feedstocks</h3>
                <p className="text-gray-600">Intermediate feedstocks critical for specialty chemical production</p>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-orange-600 to-red-600 p-4">
                  <Shield className="w-full h-full text-white" />
                </div>
                <h3 className="text-xl font-bold text-adinos-navy mb-4">Blending Components</h3>
                <p className="text-gray-600">High-grade blending components for industrial and commercial fuels</p>
              </div>
            </div>
            
            {/* Industrial Workers Image */}
            <div className="max-w-5xl mx-auto">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="/lovable-uploads/b7e6c207-9b4d-4866-a8f7-32ae6cc7c2ea.png"
                  alt="Industrial workers at petroleum facility"
                  className="w-full h-72 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Offerings */}
      <section 
        id="offerings"
        data-animate
        className={`py-24 bg-gradient-to-br from-adinos-navy via-blue-900 to-purple-900 transition-all duration-1000 transform ${
          isVisible.offerings ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white text-center mb-16">
              <span className="bg-gradient-to-r from-orange-300 to-yellow-300 bg-clip-text text-transparent">
                Key Offerings
              </span>
            </h2>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden shadow-2xl border border-white/20 mb-16">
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
                    <tr className="border-t border-white/10 hover:bg-white/5 transition-colors duration-300">
                      <td className="px-6 py-6 text-white font-semibold text-lg">Base Oils (Group I & II)</td>
                      <td className="px-6 py-6 text-orange-300 font-medium">SN 150 / SN 500</td>
                      <td className="px-6 py-6 text-gray-200 leading-relaxed">High purity and oxidative stability; ideal for broad lubricant use; also available as sustainable re-refined options supporting circular economy goals.</td>
                    </tr>
                    <tr className="border-t border-white/10 hover:bg-white/5 transition-colors duration-300">
                      <td className="px-6 py-6 text-white font-semibold text-lg">Fuel Oil Components</td>
                      <td className="px-6 py-6 text-orange-300 font-medium">Blending Stocks</td>
                      <td className="px-6 py-6 text-gray-200 leading-relaxed">Enhance diesel and industrial fuel performance; backed by rigorous testing and certification.</td>
                    </tr>
                    <tr className="border-t border-white/10 hover:bg-white/5 transition-colors duration-300">
                      <td className="px-6 py-6 text-white font-semibold text-lg">Performance Intermediates</td>
                      <td className="px-6 py-6 text-orange-300 font-medium">Specialty Hydrocarbons</td>
                      <td className="px-6 py-6 text-gray-200 leading-relaxed">Custom solutions for additive manufacturing and advanced processing needs.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            
            {/* Adinos Barrels Image */}
            <div className="max-w-5xl mx-auto">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="/lovable-uploads/1fbe38db-35c9-4ee3-bfc3-b12b5aea2393.png"
                  alt="Adinos branded petroleum product barrels"
                  className="w-full h-72 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section 
        id="commitment"
        data-animate
        className={`py-24 bg-gradient-to-br from-gray-50 to-green-50 transition-all duration-1000 transform ${
          isVisible.commitment ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-adinos-navy mb-16">
              <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                Our Commitment
              </span>
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-green-600 to-emerald-600 p-4">
                  <CheckCircle className="w-full h-full text-white" />
                </div>
                <h3 className="text-xl font-bold text-adinos-navy mb-4">Stringent Quality Assurance</h3>
                <p className="text-gray-600">Every batch undergoes rigorous testing to meet global standards, ensuring consistent, reliable performance.</p>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 p-4">
                  <Leaf className="w-full h-full text-white" />
                </div>
                <h3 className="text-xl font-bold text-adinos-navy mb-4">Sustainability Focus</h3>
                <p className="text-gray-600">Offering re-refined base oils and eco-conscious products that align with global circular economy initiatives.</p>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 p-4">
                  <Globe className="w-full h-full text-white" />
                </div>
                <h3 className="text-xl font-bold text-adinos-navy mb-4">Global Supply Chain Excellence</h3>
                <p className="text-gray-600">Leveraging our international network to provide timely deliveries that meet your specifications exactly.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-24 bg-gradient-to-br from-adinos-navy via-blue-900 to-purple-900">
        <div className="container mx-auto px-4">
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