import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle, Leaf, Snowflake, Shield, Factory, Truck, Zap, Globe, FlaskConical, Award, TreePine, ArrowRight } from 'lucide-react';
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
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen">
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/3b5dfd05-6ff9-4c94-9cbf-4740f730d8cc.png"
            alt="Adinos eco-friendly fuel station"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        
        <div className="absolute top-8 left-8 z-20">
          <Button 
            onClick={() => navigate('/products')}
            variant="outline"
            className="border-white/50 text-white hover:bg-white hover:text-gray-900 backdrop-blur-md bg-white/10 font-medium"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Products
          </Button>
        </div>
        
        <div className="relative h-full flex items-center justify-center z-10">
          <div className="text-center text-white max-w-4xl mx-auto px-6">
            <h1 className="text-5xl md:text-7xl font-light mb-6 tracking-tight">
              Renewable<br />
              <span className="font-semibold">Fuel Solutions</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-light max-w-2xl mx-auto leading-relaxed">
              Clean energy for a sustainable future
            </p>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section 
        id="intro"
        data-animate
        className={`py-32 bg-white transition-all duration-1000 ${
          isVisible.intro ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
              Crafting biofuels that serve 
              <span className="font-semibold text-green-600"> the planet</span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Our renewable fuels help industries move forward sustainably, without compromising on performance, reliability, or compliance.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 mb-20">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Leaf className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">100% Renewable</h3>
              <p className="text-gray-600">Made from sustainable feedstocks and recycled materials</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Global Standards</h3>
              <p className="text-gray-600">Meeting stringent international fuel specifications</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Diverse Applications</h3>
              <p className="text-gray-600">Tailored for industrial and commercial use cases</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section 
        id="products"
        data-animate
        className={`py-32 bg-gray-50 transition-all duration-1000 ${
          isVisible.products ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
              Our <span className="font-semibold">Product Range</span>
            </h2>
            <p className="text-xl text-gray-600">Two specialized biodiesel solutions for different applications</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            {/* NeoFuel */}
            <div>
              <div className="mb-8">
                <div className="inline-flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">1</span>
                  </div>
                  <h3 className="text-3xl font-light text-gray-900">
                    NeoFuel <span className="font-semibold">B100</span>
                  </h3>
                </div>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  A clean-burning, 100% renewable biodiesel that significantly reduces harmful emissions and supports carbon-conscious operations.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Benefits</h4>
                  <div className="space-y-3">
                    {[
                      'Helps lower overall carbon footprint',
                      'Reduces NOx, CO₂, and particulate matter',
                      'Compatible with most diesel engines',
                      'Ideal for transport, mining, and power generation'
                    ].map((benefit, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Applications</h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {[
                      'Fleet vehicles',
                      'Heavy equipment',
                      'Power systems',
                      'Gensets (warm climates)'
                    ].map((app, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        <span className="text-gray-700 text-sm">{app}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <img 
                src="/lovable-uploads/4a08d18a-5b37-42d4-a094-d999cb0d66fb.png"
                alt="Bio fuel storage barrels and sustainable materials"
                className="w-full h-auto rounded-xl"
              />
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 bg-white rounded-2xl p-8 shadow-lg">
              <div className="aspect-video bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <Snowflake className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                  <h4 className="text-xl font-semibold text-gray-900">NeuDiesel</h4>
                  <p className="text-gray-600">Premium Distilled</p>
                </div>
              </div>
            </div>

            {/* NeuDiesel */}
            <div className="order-1 lg:order-2">
              <div className="mb-8">
                <div className="inline-flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">2</span>
                  </div>
                  <h3 className="text-3xl font-light text-gray-900">
                    NeuDiesel <span className="font-semibold">Premium</span>
                  </h3>
                </div>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  High-purity, distilled biodiesel for optimal combustion and superior performance in cold or demanding environments.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Benefits</h4>
                  <div className="space-y-3">
                    {[
                      'Lower moisture content, cleaner burn',
                      'Excellent cold flow properties',
                      'Extended shelf life and storage stability',
                      'Suitable for high-performance applications'
                    ].map((benefit, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Applications</h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {[
                      'Remote power stations',
                      'Colder geographies',
                      'Marine applications',
                      'Critical backup power'
                    ].map((app, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span className="text-gray-700 text-sm">{app}</span>
                      </div>
                    ))}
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
        className={`py-32 bg-white transition-all duration-1000 ${
          isVisible.technical ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
              Technical <span className="font-semibold">Excellence</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Advanced transesterification and multi-stage distillation ensure consistent quality and compliance with international fuel specifications.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Leaf className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Used Cooking Oil</h4>
                <p className="text-gray-600">Sustainable UCO feedstock</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Leaf className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Vegetable Oils</h4>
                <p className="text-gray-600">From sustainable sources</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Leaf className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">Animal Fats</h4>
                <p className="text-gray-600">Renewable feedstock</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section 
        id="certifications"
        data-animate
        className={`py-32 bg-gray-50 transition-all duration-1000 ${
          isVisible.certifications ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
              Global <span className="font-semibold">Standards</span>
            </h2>
            <p className="text-xl text-gray-600">Manufactured and tested in accordance with international specifications</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { standard: 'EN 14214', description: 'European biodiesel standard' },
              { standard: 'ASTM D6751', description: 'US biodiesel standard' },
              { standard: 'IS 15607:2005', description: 'Indian biodiesel specification' },
              { standard: 'OEM Compatible', description: 'Validated for most diesel engines' }
            ].map((cert, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Shield className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-900 mb-2">{cert.standard}</h4>
                      <p className="text-gray-600">{cert.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Impact */}
      <section 
        id="sustainability"
        data-animate
        className={`py-32 bg-white transition-all duration-1000 ${
          isVisible.sustainability ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
                Environmental <span className="font-semibold text-green-600">Impact</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Switching to Adinos biodiesel supports real-world environmental progress through innovative sustainable fuel solutions.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Advanced biofuel research and development</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Carbon footprint reduction strategies</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Renewable energy integration</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <img 
                src="/lovable-uploads/460681bb-eb64-455f-a165-9087f06bac1a.png"
                alt="Sustainable fuel research and development ecosystem"
                className="w-full h-auto rounded-xl"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-green-50 rounded-2xl">
              <div className="text-4xl mb-4">85%</div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">CO₂ Reduction</h4>
              <p className="text-gray-600">Compared to fossil diesel</p>
            </div>
            
            <div className="text-center p-8 bg-green-50 rounded-2xl">
              <div className="text-4xl mb-4">2.7</div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Tons CO₂ Saved</h4>
              <p className="text-gray-600">Per 1,000 liters used</p>
            </div>
            
            <div className="text-center p-8 bg-green-50 rounded-2xl">
              <div className="text-4xl mb-4">100%</div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Renewable</h4>
              <p className="text-gray-600">From recycled sources</p>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Applications */}
      <section 
        id="useCases"
        data-animate
        className={`py-32 bg-gray-50 transition-all duration-1000 ${
          isVisible.useCases ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
              Industry <span className="font-semibold">Applications</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Truck, title: 'Logistics & Transport', color: 'bg-blue-100 text-blue-600' },
              { icon: Zap, title: 'Power & Utilities', color: 'bg-yellow-100 text-yellow-600' },
              { icon: Factory, title: 'Mining & Construction', color: 'bg-gray-100 text-gray-600' },
              { icon: Globe, title: 'Marine & Backup', color: 'bg-purple-100 text-purple-600' }
            ].map((item, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 ${item.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                    <item.icon className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">{item.title}</h4>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-8">
            Ready to make the <span className="font-semibold text-green-400">switch</span>?
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Partner with Adinos to transform your fuel strategy and reduce your environmental impact.
          </p>
          
          <Button 
            size="lg" 
            onClick={() => navigate('/contact')}
            className="bg-green-600 hover:bg-green-700 text-white px-12 py-4 rounded-full text-lg font-medium"
          >
            Get Started Today
            <ArrowRight className="ml-3 w-5 h-5" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default FuelSolutions;