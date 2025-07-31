import React, { useEffect, useState } from 'react';
import { Target, Eye, Award, Recycle, Shield, Cog, Lightbulb, Globe, Flame, CheckCircle, Factory, Beaker, Leaf, Users, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';

interface VisibilityState {
  story: boolean;
  vision: boolean;
  values: boolean;
  why: boolean;
  certifications: boolean;
}

const About = () => {
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    story: false,
    vision: false,
    values: false,
    why: false,
    certifications: false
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

  const coreValues = [
    {
      icon: Shield,
      title: 'Integrity That Endures',
      description: 'Building trust through honest, transparent, and ethical practices in every partnership and transaction.',
      gradient: 'from-blue-600 to-indigo-600',
      image: '/lovable-uploads/3a979b47-58b8-42a4-9f10-7c0fc64c5ad3.png'
    },
    {
      icon: Leaf,
      title: 'Sustainability at the Core',
      description: 'Environmental responsibility drives every decision, creating solutions that protect our planet for future generations.',
      gradient: 'from-green-600 to-emerald-600',
      image: '/lovable-uploads/96d5f7d7-7248-4059-9273-6c986e077ed6.png'
    },
    {
      icon: Cog,
      title: 'Excellence in Execution',
      description: 'Delivering world-class quality and precision in manufacturing, sourcing, and service across all operations.',
      gradient: 'from-purple-600 to-violet-600',
      image: '/lovable-uploads/0e9a83b4-0434-4e25-97aa-3831fef61001.png'
    }
  ];

  const whyChooseUs = [
    {
      icon: Factory,
      title: 'Everything Under One Roof',
      description: 'From manufacturing to global sourcing and supply.',
      image: '/lovable-uploads/78a21ab5-c4d8-4ba0-950a-a9bd77b3ba77.png'
    },
    {
      icon: Award,
      title: 'World Class Standards',
      description: 'API, ISO, ASTM, and leading global benchmarks.',
      image: '/lovable-uploads/90a1eba5-ab1e-43a0-96ff-32c714c71ee0.png'
    },
    {
      icon: Recycle,
      title: 'Sustainability at Heart',
      description: 'Circular practices, recycling, and clean energy focus.',
      image: '/lovable-uploads/af6f8ce4-bae0-40e4-9879-955e46d4b282.png'
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section - Diagonal Split Layout */}
      <section className="relative min-h-screen">
        <div className="absolute inset-0 bg-gradient-to-br from-adinos-navy via-blue-900 to-slate-800"></div>
        
        {/* Diagonal Split Design */}
        <div className="relative h-screen flex">
          {/* Left Content Side */}
          <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16 relative z-10">
            <div className="max-w-xl text-white">
              <div className="mb-8">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 mb-6">
                  <Factory className="w-5 h-5 text-adinos-green" />
                  <span className="text-sm font-medium">About Adinos</span>
                </div>
                
                <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                  <span className="bg-gradient-to-r from-white to-adinos-green bg-clip-text text-transparent">
                    Molecules in
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-adinos-green to-cyan-400 bg-clip-text text-transparent">
                    Momentum
                  </span>
                </h1>
                
                <h2 className="text-xl lg:text-2xl mb-8 text-gray-300">
                  Powering Industry with Purpose
                </h2>
                
                <p className="text-lg leading-relaxed mb-8 text-gray-300">
                  Adinos was born from a simple belief: industry can grow without compromising the planet. 
                  What began as a trusted name in global trading has transformed into a new age manufacturer.
                </p>
                
                <Button className="bg-adinos-green hover:bg-emerald-600 text-white px-8 py-3 rounded-full">
                  Our Story <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
          
          {/* Right Image Side - Diagonal Cut */}
          <div className="hidden lg:block w-1/2 relative">
            <div className="absolute inset-0 transform skew-x-12 origin-top-left overflow-hidden">
              <img 
                src="/lovable-uploads/3a979b47-58b8-42a4-9f10-7c0fc64c5ad3.png"
                alt="Adinos facility"
                className="w-full h-full object-cover transform -skew-x-12 scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-adinos-navy/20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section - Alternating Image & Text Layout */}
      <section 
        id="story"
        data-animate
        className={`py-20 bg-white transition-all duration-1000 transform ${
          isVisible.story ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          {/* First Story Block */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <img 
                  src="/lovable-uploads/0e9a83b4-0434-4e25-97aa-3831fef61001.png"
                  alt="World class standards"
                  className="rounded-3xl shadow-2xl w-full h-96 object-cover"
                />
                <div className="absolute -bottom-6 -right-6 bg-adinos-green text-white p-6 rounded-2xl shadow-xl">
                  <Award className="w-8 h-8 mb-2" />
                  <p className="font-semibold text-sm">World Class Standards</p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="bg-gradient-to-br from-blue-50 to-green-50 p-8 rounded-3xl">
                <h2 className="text-4xl font-bold text-adinos-navy mb-6">Excellence Through Innovation</h2>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Our processes are built on world class standards — <span className="font-semibold text-adinos-green">API, ISO, ASTM</span>, 
                  and leading European benchmarks — ensuring every solution we deliver meets the highest levels of safety, 
                  quality, and performance.
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-adinos-green rounded-full"></div>
                  <span className="text-adinos-green font-semibold">Certified Excellence</span>
                </div>
              </div>
            </div>
          </div>

          {/* Second Story Block */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <div className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-3xl">
                <h3 className="text-3xl font-bold text-adinos-navy mb-6">Sustainable Innovation</h3>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  We focus on fuel efficiency, renewable energy, and circular production, creating innovations 
                  that not only drive progress but also protect resources for generations to come.
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span className="text-green-600 font-semibold">Circular Economy</span>
                </div>
              </div>
            </div>
            <div>
              <div className="relative">
                <img 
                  src="/lovable-uploads/96d5f7d7-7248-4059-9273-6c986e077ed6.png"
                  alt="Sustainable practices"
                  className="rounded-3xl shadow-2xl w-full h-96 object-cover"
                />
                <div className="absolute -bottom-6 -left-6 bg-green-600 text-white p-6 rounded-2xl shadow-xl">
                  <Leaf className="w-8 h-8 mb-2" />
                  <p className="font-semibold text-sm">Green Future</p>
                </div>
              </div>
            </div>
          </div>

          {/* Third Story Block */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <img 
                  src="/lovable-uploads/78a21ab5-c4d8-4ba0-950a-a9bd77b3ba77.png"
                  alt="Make in India facility"
                  className="rounded-3xl shadow-2xl w-full h-96 object-cover"
                />
                <div className="absolute -bottom-6 -right-6 bg-orange-600 text-white p-6 rounded-2xl shadow-xl">
                  <Globe className="w-8 h-8 mb-2" />
                  <p className="font-semibold text-sm">Make in India</p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="bg-gradient-to-br from-orange-50 to-red-50 p-8 rounded-3xl">
                <h3 className="text-3xl font-bold text-adinos-navy mb-6">Building the Future</h3>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  With a state-of-the-art R&D and green manufacturing facility under the <span className="font-semibold text-orange-600">Make in India</span> 
                  initiative, Adinos stands today as more than a supplier — we are a partner in building a cleaner, smarter future.
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  <span className="text-orange-600 font-semibold">Future Ready</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission - Full Width Background Layout */}
      <section 
        id="vision"
        data-animate
        className={`py-20 relative overflow-hidden transition-all duration-1000 delay-200 transform ${
          isVisible.vision ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/af6f8ce4-bae0-40e4-9879-955e46d4b282.png"
            alt="Vision background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-adinos-navy/90 via-blue-900/80 to-adinos-navy/90"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4">Our Direction</h2>
            <div className="w-24 h-1 bg-adinos-green mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Vision */}
            <div className="relative">
              <div className="absolute inset-0 bg-white/5 backdrop-blur-sm rounded-3xl"></div>
              <div className="relative p-10 text-center">
                <div className="mb-8">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Globe className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-2">🌍 Vision</h3>
                  <div className="w-16 h-1 bg-blue-400 mx-auto"></div>
                </div>
                <p className="text-xl text-gray-200 leading-relaxed">
                  To redefine how industries power progress — leading a new era of cleaner energy, 
                  smarter chemistry, and sustainable innovation that shapes a better world.
                </p>
              </div>
            </div>

            {/* Mission */}
            <div className="relative">
              <div className="absolute inset-0 bg-white/5 backdrop-blur-sm rounded-3xl"></div>
              <div className="relative p-10 text-center">
                <div className="mb-8">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Target className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-2">🚀 Mission</h3>
                  <div className="w-16 h-1 bg-green-400 mx-auto"></div>
                </div>
                <p className="text-xl text-gray-200 leading-relaxed">
                  To manufacture, source, and deliver next generation fuels, lubricants, and specialty chemicals 
                  with global expertise and uncompromising responsibility.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values - Masonry Style Layout */}
      <section 
        id="values"
        data-animate
        className={`py-20 bg-gray-50 transition-all duration-1000 delay-300 transform ${
          isVisible.values ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-adinos-navy mb-4">🔷 Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These principles guide how we think, act, and grow — across every molecule we move and every market we serve.
            </p>
          </div>

          {/* Masonry Layout for Values */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Large Value Card */}
            <div className="lg:col-span-2">
              <div className="relative h-96 rounded-3xl overflow-hidden group cursor-pointer">
                <img 
                  src={coreValues[0].image}
                  alt={coreValues[0].title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/50 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                      <Shield className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold">🛡️ {coreValues[0].title}</h3>
                  </div>
                  <p className="text-lg leading-relaxed">{coreValues[0].description}</p>
                </div>
              </div>
            </div>

            {/* Stacked Value Cards */}
            <div className="space-y-8">
              {coreValues.slice(1).map((value, index) => (
                <div key={index} className="relative h-44 rounded-3xl overflow-hidden group cursor-pointer">
                  <img 
                    src={value.image}
                    alt={value.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${
                    index === 0 ? 'from-green-900/90 to-green-900/30' : 'from-purple-900/90 to-purple-900/30'
                  }`}></div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <value.icon className="w-6 h-6" />
                      <h3 className="text-lg font-bold">
                        {index === 0 ? '🌱' : '⚙️'} {value.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed line-clamp-2">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Row Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            {[
              { icon: Lightbulb, title: '💡 Innovation That Matters', desc: 'Pioneering breakthrough technologies and processes that solve real-world challenges.' },
              { icon: Shield, title: '🧯 Uncompromising HSE Culture', desc: 'Health, Safety, and Environment are non-negotiable priorities embedded in every aspect.' },
              { icon: Globe, title: '🌍 World-Class Thinking', desc: 'Global standards and expertise combined with local understanding and service delivery.' }
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-adinos-green to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-adinos-navy mb-4">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Horizontal Scroll Cards */}
      <section 
        id="why"
        data-animate
        className={`py-20 bg-white transition-all duration-1000 delay-400 transform ${
          isVisible.why ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-adinos-navy mb-4">✨ Why Choose Us</h2>
            <p className="text-xl text-gray-600">Experience the Adinos advantage across every aspect of our service</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="group">
                {/* Image */}
                <div className="relative h-64 rounded-3xl overflow-hidden mb-6">
                  <img 
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-adinos-navy/80 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                </div>
                
                {/* Content */}
                <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-3xl shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <h3 className="text-xl font-bold text-adinos-navy mb-3">✅ {item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Why Choose Points */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              { icon: Beaker, title: 'Technical Expertise', desc: 'Decades of know-how and on-site training support.' },
              { icon: Globe, title: 'Global Reach, Local Commitment', desc: 'Seamless supply chain with a personal touch.' },
              { icon: Lightbulb, title: 'Innovation That Delivers', desc: 'Next generation solutions designed for performance and purpose.' }
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-4 p-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl">
                <div className="w-12 h-12 bg-adinos-green rounded-xl flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-adinos-navy mb-2">✅ {item.title}</h4>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications - Split Layout */}
      <section 
        id="certifications"
        data-animate
        className={`py-20 bg-gradient-to-br from-adinos-navy to-blue-900 transition-all duration-1000 delay-500 transform ${
          isVisible.certifications ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="text-white">
              <h2 className="text-5xl font-bold mb-6">Certified for Excellence.</h2>
              <h3 className="text-3xl font-semibold text-adinos-green mb-8">Committed to Standards.</h3>
              
              <div className="space-y-6">
                {[
                  { title: 'ISO 9001:2015', desc: 'Quality Management System', icon: Award },
                  { title: 'ISO 14001:2015', desc: 'Environmental Management System', icon: Leaf },
                  { title: 'ISO 45001:2018', desc: 'Occupational Health & Safety Management System', icon: Shield },
                  { title: 'ISO 22000:2018', desc: 'Food Safety Management System', icon: CheckCircle }
                ].map((cert, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
                    <div className="w-12 h-12 bg-adinos-green rounded-xl flex items-center justify-center">
                      <cert.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">✔ {cert.title}</h4>
                      <p className="text-gray-300">{cert.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Image Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 h-32 flex items-center justify-center border border-white/20">
                  <Award className="w-16 h-16 text-adinos-green" />
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 h-40 flex items-center justify-center border border-white/20">
                  <Leaf className="w-20 h-20 text-green-400" />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 h-40 flex items-center justify-center border border-white/20">
                  <Shield className="w-20 h-20 text-blue-400" />
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 h-32 flex items-center justify-center border border-white/20">
                  <CheckCircle className="w-16 h-16 text-emerald-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;