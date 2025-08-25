import React, { useEffect, useState } from 'react';
import { ArrowLeft, Leaf, Recycle, Zap, Shield, Globe, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';

interface VisibilityState {
  hero: boolean;
  solutions: boolean;
  benefits: boolean;
  cta: boolean;
}

const RenewableFuels = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    hero: false,
    solutions: false,
    benefits: false,
    cta: false,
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

  const renewableFuels = [
    {
      icon: Leaf,
      title: 'Biodiesel',
      description: 'High-quality biodiesel derived from sustainable feedstocks for reduced emissions.',
      benefits: ['Up to 80% emission reduction', 'Compatible with existing engines', 'Renewable feedstock sources']
    },
    {
      icon: Recycle,
      title: 'Ethanol Blends',
      description: 'Advanced ethanol solutions for gasoline blending and performance enhancement.',
      benefits: ['Octane enhancement', 'Cleaner combustion', 'Agricultural waste utilization']
    },
    {
      icon: Zap,
      title: 'Renewable Diesel',
      description: 'Drop-in replacement diesel fuel with superior performance characteristics.',
      benefits: ['100% compatibility', 'Enhanced fuel stability', 'Reduced maintenance costs']
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section 
        id="hero"
        data-animate
        className="relative min-h-screen bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900"
      >
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Back Button */}
        <div className="absolute top-8 left-8 z-20">
          <Button
            onClick={() => navigate('/products')}
            variant="outline"
            size="lg"
            className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 transition-all duration-300"
          >
            <ArrowLeft className="mr-2 w-5 h-5" />
            Back to Products
          </Button>
        </div>

        <div className="relative h-screen flex items-center justify-center z-10">
          <div className="max-w-6xl mx-auto text-center text-white px-4">
            <div className={`transition-all duration-1000 ${isVisible.hero ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
                <span className="bg-gradient-to-r from-green-300 to-emerald-200 bg-clip-text text-transparent">
                  Renewable Fuels
                </span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed max-w-4xl mx-auto">
                Sustainable fuel solutions that reduce environmental impact while maintaining superior performance standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Renewable Fuel Solutions */}
      <section 
        id="solutions"
        data-animate
        className={`py-20 bg-white transition-all duration-1000 ${
          isVisible.solutions ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-adinos-navy mb-6">
              Our Renewable Fuel Portfolio
            </h2>
            <div className="w-24 h-1 bg-green-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Advanced biofuels engineered for sustainability without compromising performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {renewableFuels.map((fuel, index) => {
              const Icon = fuel.icon;
              return (
                <div 
                  key={index}
                  className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-adinos-navy mb-4">
                    {fuel.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {fuel.description}
                  </p>
                  
                  <div className="space-y-2">
                    {fuel.benefits.map((benefit, bIndex) => (
                      <div key={bIndex} className="flex items-center">
                        <Shield className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Environmental Benefits */}
      <section 
        id="benefits"
        data-animate
        className={`py-20 bg-gray-50 transition-all duration-1000 ${
          isVisible.benefits ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-adinos-navy mb-8">
              Environmental Impact
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <Globe className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-adinos-navy mb-2">80%</h3>
                <p className="text-gray-600">Reduction in CO2 emissions compared to conventional fuels</p>
              </div>
              
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <Recycle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-adinos-navy mb-2">100%</h3>
                <p className="text-gray-600">Renewable feedstock utilization in our production process</p>
              </div>
              
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <Target className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-adinos-navy mb-2">50%</h3>
                <p className="text-gray-600">Reduction in particulate matter emissions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section 
        id="cta"
        data-animate
        className={`py-20 bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900 relative overflow-hidden transition-all duration-1000 ${
          isVisible.cta ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Ready to Go Green?
            </h2>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Partner with us to implement sustainable fuel solutions that benefit both your business and the environment.
            </p>
            <Button 
              size="lg" 
              onClick={() => navigate('/contact')}
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              Get Started Today
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RenewableFuels;