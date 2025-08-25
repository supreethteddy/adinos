import React, { useEffect, useState } from 'react';
import { ChevronRight, Fuel, Wrench, Beaker, Droplet, Recycle, Globe, Zap, Lightbulb, Heart, Users, Leaf, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useIsMobile } from '@/hooks/use-mobile';
import { useNavigate } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

interface VisibilityState {
  intro: boolean;
  solutions: boolean;
  sourcing: boolean;
  sustainability: boolean;
  csr: boolean;
}

// Banner Carousel Component
const BannerCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, slidesToScroll: 1 }, [Autoplay({ delay: 5000 })]);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const bannerSlides = [
    {
      image: "/lovable-uploads/4a2a4bd3-524d-45c0-a5af-77f8070ec894.png",
      title: "Manufacturing Excellence",
      subtitle: "State-of-the-art facilities delivering premium petroleum products and industrial solutions with uncompromising quality standards.",
      description: "Our advanced manufacturing infrastructure ensures consistent, reliable production that meets global industry demands.",
      alt: "Adinos industrial facility - Manufacturing excellence"
    },
    {
      image: "/lovable-uploads/052a37aa-75fc-40f5-8ffb-4c25ae1bb162.png",
      title: "Sustainability at Our Core",
      subtitle: "Protecting our planet through innovative green solutions and responsible manufacturing practices.",
      description: "Every drop counts towards a sustainable future - where environmental stewardship meets industrial progress.",
      alt: "Sustainability banner - Environmental protection and green solutions"
    },
    {
      image: "/lovable-uploads/f087fd28-2879-43f9-8290-510c17808d5b.png",
      title: "Power That Wins The Fight",
      subtitle: "Premium lubricants and performance solutions engineered to deliver superior protection and efficiency.",
      description: "Experience the difference with ADINOS GEARON - where advanced technology meets unmatched performance.",
      alt: "Adinos premium lubricants - Power that wins the fight"
    }
  ];

  useEffect(() => {
    if (emblaApi) {
      emblaApi.on('select', () => {
        setCurrentSlide(emblaApi.selectedScrollSnap());
      });
    }
  }, [emblaApi]);

  return (
    <div className="embla absolute inset-0" ref={emblaRef}>
      <div className="embla__container flex h-full">
        {bannerSlides.map((slide, index) => (
          <div key={index} className="embla__slide flex-none w-full h-full relative">
            {/* Background Image with Modern Overlay */}
            <div className="absolute inset-0">
              <img 
                src={slide.image}
                alt={slide.alt}
                className={`w-full h-full object-cover ${
                  index === 1 ? 'object-[center_20%]' : 'object-center'
                } brightness-105`}
              />
              {/* Modern gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30"></div>
            </div>
            
            {/* Modern Content Layout */}
            <div className="relative z-10 h-full flex items-center">
              <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    {/* Content Section */}
                    <div className="lg:col-span-6 xl:col-span-7">
                      <div className="space-y-8 animate-[fade-in_1.2s_ease-out]">
                        
                        {/* Category Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                          <div className="w-2 h-2 bg-adinos-green rounded-full animate-pulse"></div>
                          <span className="text-white/90 text-sm font-medium tracking-wide">
                            {index === 0 ? 'Manufacturing' : index === 1 ? 'Sustainability' : 'Performance'}
                          </span>
                        </div>

                        {/* Main Title */}
                        <div className="space-y-4">
                          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[0.9] tracking-tight">
                            {slide.title.split(' ').map((word, i) => (
                              <span key={i} className={`block ${i === 0 || i === slide.title.split(' ').length - 1 ? 'text-transparent bg-gradient-to-r from-white to-gray-300 bg-clip-text' : ''}`}>
                                {word}
                              </span>
                            ))}
                          </h1>
                        </div>

                        {/* Subtitle */}
                        {slide.subtitle && (
                          <p className="text-xl lg:text-2xl text-white/80 font-light leading-relaxed max-w-2xl">
                            {slide.subtitle}
                          </p>
                        )}

                        {/* Description */}
                        {slide.description && (
                          <p className="text-lg text-white/70 leading-relaxed max-w-xl">
                            {slide.description}
                          </p>
                        )}

                        {/* CTA Section */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-6">
                          <Button 
                            size="lg" 
                            className="group bg-adinos-green hover:bg-adinos-green/90 text-white px-8 py-4 text-lg font-semibold rounded-2xl transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl border-0"
                          >
                            <span className="mr-2">Explore Solutions</span>
                            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                          </Button>
                          
                          <Button 
                            variant="outline" 
                            size="lg"
                            className="border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 px-8 py-4 text-lg font-medium rounded-2xl backdrop-blur-sm transition-all duration-300"
                          >
                            Learn More
                          </Button>
                        </div>

                        {/* Stats Row */}
                        <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/20">
                          <div>
                            <div className="text-2xl font-bold text-white">25+</div>
                            <div className="text-sm text-white/70">Years Experience</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-white">500+</div>
                            <div className="text-sm text-white/70">Global Clients</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-white">100%</div>
                            <div className="text-sm text-white/70">Quality Assured</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Visual Element Section */}
                    <div className="lg:col-span-6 xl:col-span-5 relative">
                      <div className="relative">
                        {/* Floating Card */}
                        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                          <div className="space-y-4">
                            <div className="w-16 h-16 bg-gradient-to-br from-adinos-green to-emerald-600 rounded-2xl flex items-center justify-center">
                              {index === 0 ? <Wrench className="w-8 h-8 text-white" /> : 
                               index === 1 ? <Leaf className="w-8 h-8 text-white" /> : 
                               <Zap className="w-8 h-8 text-white" />}
                            </div>
                            <h3 className="text-2xl font-bold text-white">
                              {index === 0 ? 'Premium Quality' : 
                               index === 1 ? 'Eco-Friendly' : 
                               'High Performance'}
                            </h3>
                            <p className="text-white/80 leading-relaxed">
                              {index === 0 ? 'State-of-the-art manufacturing with rigorous quality control' : 
                               index === 1 ? 'Sustainable solutions for a greener tomorrow' : 
                               'Advanced formulations for superior results'}
                            </p>
                          </div>
                        </div>
                        
                        {/* Background decoration */}
                        <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-adinos-green/20 to-emerald-500/20 rounded-full blur-2xl"></div>
                        <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-xl"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Modern Carousel Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
        {bannerSlides.map((_, index) => (
          <button 
            key={index}
            className={`h-1 rounded-full transition-all duration-300 ${
              currentSlide === index ? 'bg-white w-8' : 'bg-white/40 w-4'
            }`}
            onClick={() => emblaApi?.scrollTo(index)}
          />
        ))}
      </div>
      
      {/* Navigation Arrows */}
      <button 
        className="absolute left-8 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 z-20"
        onClick={() => emblaApi?.scrollPrev()}
      >
        <ChevronRight className="w-6 h-6 rotate-180" />
      </button>
      
      <button 
        className="absolute right-8 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 z-20"
        onClick={() => emblaApi?.scrollNext()}
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
};

const JeevanamCarousel = () => {
  const [emblaRef] = useEmblaCarousel({ loop: true, slidesToScroll: 1, containScroll: 'trimSnaps' }, [Autoplay({ delay: 4000 })]);
  
  const carouselImages = [
    {
      src: "/lovable-uploads/8aec4179-9095-48b3-aebd-265a43605f7b.png",
      alt: "Jeevanam - Caring for animals in need"
    },
    {
      src: "/lovable-uploads/2afeb08e-5502-41c7-8619-8c8c4060f0c8.png", 
      alt: "Jeevanam - Compassionate care for animals"
    },
    {
      src: "/lovable-uploads/e496009a-91af-45e8-8c9e-ae68bbc93997.png",
      alt: "Jeevanam - Supporting elderly community members"
    },
    {
      src: "/lovable-uploads/9ba56f37-2b22-43bc-9001-facf21092845.png",
      alt: "Jeevanam - Community dining and care"
    },
    {
      src: "/lovable-uploads/f8567bec-b51b-42fd-bf21-ef7ef83e6b60.png",
      alt: "Jeevanam - Food distribution and community service"
    }
  ];

  return (
    <div className="embla relative overflow-hidden rounded-2xl" ref={emblaRef}>
      <div className="embla__container flex">
        {carouselImages.map((image, index) => (
          <div key={index} className="embla__slide flex-none w-full sm:w-1/2 px-1 sm:px-2">
            <img 
              src={image.src}
              alt={image.alt}
              className="w-full h-64 sm:h-80 md:h-96 object-cover rounded-xl shadow-xl"
            />
          </div>
        ))}
      </div>
      
      {/* Carousel indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
        {carouselImages.map((_, index) => (
          <div 
            key={index}
            className="w-2 h-2 rounded-full bg-white/50 animate-pulse"
            style={{ animationDelay: `${index * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  );
};

const Home = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState<VisibilityState>({
    intro: false,
    solutions: false,
    sourcing: false,
    sustainability: false,
    csr: false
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

    // Wait for DOM to be ready
    setTimeout(() => {
      const sections = document.querySelectorAll('[data-animate]');
      sections.forEach(section => observer.observe(section));
    }, 100);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const solutions = [
    {
      icon: Fuel,
      title: 'Fuel Solutions',
      description: 'Advanced biofuels and high performance additives — engineered to reduce emissions, improve efficiency, and power cleaner energy.',
      gradient: 'from-blue-600 via-blue-500 to-adinos-green',
      cardGradient: 'from-blue-500/20 via-blue-400/15 to-adinos-green/20',
      textGradient: 'from-gray-900 to-black',
      delay: '0s',
      link: '/products/fuel-solutions'
    },
    {
      icon: Wrench,
      title: 'Lubricant Solutions',
      description: 'High performance engine, transmission, and industrial lubricants that deliver durability, protection, and sustainability across applications.',
      gradient: 'from-adinos-green via-emerald-500 to-teal-600',
      cardGradient: 'from-adinos-green/20 via-emerald-400/15 to-teal-500/20',
      textGradient: 'from-black to-gray-900',
      delay: '0.2s',
      link: '/products/lubricant-solutions'
    },
    {
      icon: Beaker,
      title: 'Industrial & Specialty Chemicals',
      description: 'From fuel and lubricant additives to critical petrochemical feedstocks, we supply the molecules that enhance performance and enable innovation.',
      gradient: 'from-purple-600 via-violet-500 to-indigo-600',
      cardGradient: 'from-purple-500/20 via-violet-400/15 to-indigo-500/20',
      textGradient: 'from-gray-900 to-black',
      delay: '0.4s',
      link: '/products/industrial-chemicals'
    },
    {
      icon: Droplet,
      title: 'Petroleum Products',
      description: 'Premium base oils and blending components, sourced with technical expertise and delivered with consistent quality worldwide.',
      gradient: 'from-orange-600 via-red-500 to-pink-600',
      cardGradient: 'from-orange-500/20 via-red-400/15 to-pink-500/20',
      textGradient: 'from-gray-900 to-black',
      delay: '0.6s',
      link: '/products/petroleum-products'
    },
  ];

  const sustainability = [
    {
      icon: Recycle,
      title: 'Circular Packaging',
      description: 'Through our Adinos "ReLoop program", we collect, refurbish, and reuse industrial drums and IBCs — turning packaging into purpose and reducing waste.',
      gradient: 'from-green-400 to-emerald-600'
    },
    {
      icon: Globe,
      title: 'Base Oil Recovery',
      description: 'We recycle and re-refine used base oils into valuable, high quality products, conserving resources and cutting carbon footprints.',
      gradient: 'from-blue-400 to-cyan-600'
    },
    {
      icon: Zap,
      title: 'Cleaner Energy',
      description: 'Our biofuels and renewable fuel additives reduce emissions and power industries with cleaner, future ready energy solutions.',
      gradient: 'from-green-500 to-lime-600'
    },
    {
      icon: Lightbulb,
      title: 'Relentless Innovation for Impact',
      description: 'From emissions reduction to efficiency breakthroughs, we relentlessly pursue technologies and processes that elevate global sustainability standards.',
      gradient: 'from-purple-500 to-pink-600'
    },
  ];

  return (
    <div className="overflow-hidden relative">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-adinos-green/10 to-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-96 right-20 w-96 h-96 bg-gradient-to-r from-adinos-navy/10 to-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Hero Section with Banner Carousel */}
      <section className="relative h-screen overflow-hidden">
        {/* Banner Carousel with integrated content */}
        <BannerCarousel />

        {/* Floating Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-30">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gradient-to-b from-adinos-green to-transparent rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Company Intro with Modern Design */}
      <section 
        id="intro"
        data-animate
        className={`py-20 relative overflow-hidden transition-all duration-1000 transform ${
          isVisible.intro ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-blue-50/50"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              {/* Title with modern styling */}
              <div className="space-y-4">
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-blue-50 rounded-full border border-blue-100">
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                  <span className="text-blue-700 font-medium text-sm">Company Overview</span>
                </div>
                
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  <span className="text-blue-600">🌍</span> At Adinos,{' '}
                  <span className="text-transparent bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text">
                    Progress Meets Purpose
                  </span>
                </h2>
              </div>
              
              {/* Content blocks with clean design */}
              <div className="space-y-6">
                <p className="text-lg text-gray-700 leading-relaxed border-l-4 border-blue-200 pl-6 py-2">
                  We deliver sustainable solutions for the industries that shape our world. From biofuels and advanced lubricants to specialty chemicals and circular recovery systems, every offering is crafted to balance high performance with environmental responsibility.
                </p>
                
                <p className="text-lg text-gray-700 leading-relaxed border-l-4 border-green-200 pl-6 py-2">
                  With a global presence, in-house technical expertise, and our circular initiative — 
                  <span className="font-semibold text-green-600 bg-green-50 px-2 py-1 rounded"> Adinos ReLoop</span> — we go beyond product supply to build cleaner, smarter, and more resilient industrial ecosystems.
                </p>
                
                <div className="bg-gradient-to-r from-blue-50 to-green-50 p-6 rounded-xl border-l-4 border-blue-500">
                  <p className="text-lg font-medium text-gray-800 leading-relaxed">
                    Because progress matters most when it respects the planet.
                  </p>
                </div>
              </div>
              
              {/* Stats or highlights */}
              <div className="grid grid-cols-3 gap-4 pt-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Globe className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="text-sm text-gray-600">Global Reach</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Recycle className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="text-sm text-gray-600">Circular Solutions</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Lightbulb className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="text-sm text-gray-600">Innovation</div>
                </div>
              </div>
            </div>
            
            {/* Right Image - Keep as is */}
            <div className="relative group mt-24">
              {/* Enhanced floating decorative elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-r from-adinos-green/20 to-blue-600/20 rounded-full blur-xl animate-float"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-r from-blue-600/15 to-purple-500/15 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
              
              <div className="absolute inset-0 bg-gradient-to-r from-adinos-green to-blue-600 rounded-2xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
              
              {/* Enhanced image frame with fixed aspect ratio */}
              <div className="relative p-2 bg-gradient-to-br from-white via-blue-50 to-green-50 rounded-3xl shadow-xl max-w-lg ml-0 lg:ml-8">
                <div className="relative w-full aspect-square overflow-hidden rounded-2xl shadow-2xl">
                  <img 
                    src="/lovable-uploads/8adb8b8c-c349-402f-8569-6decce8d577e.png"
                    alt="Adinos comprehensive solutions - from manufacturing to sustainability"
                    className="absolute inset-0 w-full h-full object-contain object-center transform group-hover:scale-105 group-hover:rotate-1 transition-all duration-700"
                  />
                </div>
                {/* Corner decorations */}
                <div className="absolute top-4 left-4 w-6 h-6 border-l-3 border-t-3 border-adinos-green rounded-tl-lg"></div>
                <div className="absolute top-4 right-4 w-6 h-6 border-r-3 border-t-3 border-blue-600 rounded-tr-lg"></div>
                <div className="absolute bottom-4 left-4 w-6 h-6 border-l-3 border-b-3 border-blue-600 rounded-bl-lg"></div>
                <div className="absolute bottom-4 right-4 w-6 h-6 border-r-3 border-b-3 border-adinos-green rounded-br-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Solutions Section */}
      <section 
        id="solutions"
        data-animate
        className={`py-32 relative overflow-hidden transition-all duration-1000 delay-200 transform ${
          isVisible.solutions ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        {/* Multi-layered Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-adinos-navy to-slate-800"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-adinos-green/15 via-purple-600/10 to-blue-600/15"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-purple-900/10"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          {/* Enhanced Header */}
          <div className="text-center mb-20 relative">
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="w-16 h-1 bg-gradient-to-r from-transparent to-blue-400 rounded-full animate-pulse"></div>
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                <div className="w-3 h-3 bg-adinos-green rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
              </div>
              <div className="w-16 h-1 bg-gradient-to-l from-transparent to-adinos-green rounded-full animate-pulse"></div>
            </div>
            
            <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-transparent bg-gradient-to-r from-white via-blue-200 via-purple-200 to-adinos-green bg-clip-text mb-8 leading-[1.3] pb-3 overflow-visible transform transition-all duration-1000 animate-gradient-x ${
              isVisible.solutions ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-10 opacity-0 scale-95'
            }`}>
              ✅ Solutions Driving the Future
            </h2>
            
            <div className="relative">
              <p className={`text-sm sm:text-base md:text-lg lg:text-xl text-transparent bg-gradient-to-r from-gray-300 via-blue-200 to-gray-300 bg-clip-text max-w-3xl mx-auto leading-relaxed transform transition-all duration-1000 delay-300 ${
                isVisible.solutions ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
              }`}>
                At Adinos, innovation meets global reach. We deliver advanced products and expertise that power industries forward — with purpose, precision, and sustainability.
              </p>
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-adinos-green animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>

          {/* Enhanced Solutions Grid - 2x2 Layout with Icons and Clickable Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {solutions.map((solution, index) => (
              <div
                key={index}
                onClick={() => navigate(solution.link)}
                className={`group relative transform transition-all duration-1000 cursor-pointer ${
                  isVisible.solutions ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-95'
                }`}
                style={{ transitionDelay: `${0.1 + index * 0.15}s` }}
              >
                {/* Enhanced floating background */}
                <div 
                  className={`absolute -inset-4 bg-gradient-to-r ${solution.gradient} opacity-20 rounded-3xl blur-xl group-hover:opacity-50 transition-all duration-700 animate-pulse`}
                  style={{ animationDelay: solution.delay }}
                ></div>
                
                {/* Enhanced card with improved hover effects */}
                <Card className={`relative overflow-hidden bg-gradient-to-br ${solution.cardGradient} backdrop-blur-xl border border-white/10 group-hover:border-white/30 shadow-2xl group-hover:shadow-3xl transition-all duration-700 transform group-hover:scale-105 group-hover:-translate-y-4 group-hover:rotate-1 h-full`}>
                  {/* Enhanced gradient border */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${solution.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-lg`}></div>
                  
                  {/* Enhanced shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-lg"></div>
                  
                  <CardContent className="p-6 relative z-10 h-full flex flex-col justify-between">
                     {/* Icon Section - Using pictograms instead of large images */}
                     <div className="text-center mb-6">
                       <div className="relative mb-6">
                         <div className={`absolute inset-0 bg-gradient-to-r ${solution.gradient} rounded-full blur-2xl opacity-30 group-hover:opacity-60 transition-opacity duration-500 scale-150`}></div>
                         <div className="relative p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 group-hover:bg-white/20 group-hover:border-white/40 transition-all duration-500 mx-auto w-fit">
                           <solution.icon className="w-16 h-16 text-gray-800 mx-auto group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" />
                         </div>
                       </div>
                       
                        <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-gray-900 group-hover:to-gray-700 group-hover:bg-clip-text transition-all duration-300 mb-4">
                          {solution.title}
                        </h3>
                        <p className="text-sm sm:text-base text-gray-700 group-hover:text-gray-900 transition-colors duration-300 leading-relaxed text-justify">
                         {solution.description}
                       </p>
                     </div>
                    
                    {/* Enhanced button */}
                    <div className="mt-auto">
                       <Button 
                         variant="outline"
                         size="sm"
                         onClick={(e) => {
                           e.stopPropagation();
                           navigate(solution.link);
                         }}
                         className="group/btn relative bg-adinos-green hover:bg-emerald-600 border-adinos-green hover:border-emerald-600 text-white hover:text-white transition-all duration-300 hover:scale-105 overflow-hidden w-full"
                       >
                         <span className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></span>
                         <span className="relative z-10 text-white">Explore Products</span>
                         <ChevronRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300 text-white" />
                       </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Button 
              size="lg" 
              className="relative group bg-gradient-to-r from-adinos-green via-emerald-600 to-green-600 hover:from-emerald-600 hover:via-adinos-green hover:to-teal-600 text-white px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-6 text-sm sm:text-base md:text-lg lg:text-xl font-semibold rounded-full transition-all duration-700 hover:scale-110 hover:shadow-2xl transform hover:rotate-1 overflow-hidden border-2 border-white/20"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
              <span className="relative z-10">Explore All Solutions</span>
              <ChevronRight className="ml-2 sm:ml-3 w-4 sm:w-5 h-4 sm:h-5 animate-bounce group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </div>
        </div>
      </section>

      {/* Enhanced One Roof Section */}
      <section 
        id="sourcing"
        data-animate
        className={`py-24 relative overflow-hidden transition-all duration-1000 delay-300 transform ${
          isVisible.sourcing ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/50 to-green-50/30"></div>
        
         <div className="container mx-auto px-4 relative z-10">
           {/* Title Section */}
           <div className="text-center mb-16">
             <div className="flex items-center gap-4 justify-center mb-6">
               <div className="w-12 h-1 bg-gradient-to-r from-adinos-navy to-adinos-green rounded-full animate-pulse"></div>
               <Globe className="w-8 h-8 text-adinos-navy animate-float" />
               <div className="w-12 h-1 bg-gradient-to-r from-adinos-green to-adinos-navy rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
             </div>
             
               <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-transparent bg-gradient-to-r from-adinos-navy via-blue-700 to-adinos-green bg-clip-text leading-tight">
                🌐 One Roof. One Partner. Worldwide Reach.
              </h2>
           </div>

           {/* Single Container Layout - Content Only */}
           <div className="max-w-4xl mx-auto">
             {/* Description + Points */}
             <div className="space-y-8">
               <div className="relative group">
                 <div className="absolute -inset-1 bg-gradient-to-r from-adinos-navy/20 to-adinos-green/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                 <p className="relative transform group-hover:scale-[1.02] transition-all duration-300 p-6 rounded-lg bg-white/80 backdrop-blur-sm border border-gray-100 shadow-sm group-hover:shadow-lg text-justify leading-relaxed text-sm sm:text-base md:text-lg text-gray-700">
                   Adinos is more than a manufacturer — we're your complete solutions partner. We design and produce advanced fuels, lubricants, and specialty chemicals. We source and supply petroleum products and high performance additives through a network that spans the globe.
                 </p>
               </div>
               
               <div className="relative group">
                 <div className="absolute -inset-1 bg-gradient-to-r from-adinos-green/20 to-blue-600/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                 <div className="relative p-6 rounded-lg bg-white/80 backdrop-blur-sm border border-gray-100 shadow-sm group-hover:shadow-lg transition-all duration-300">
                   <p className="text-lg font-semibold text-adinos-navy mb-6">Under one roof, you'll find everything you need:</p>
                   
                   <div className="space-y-4">
                     <div className="flex items-start gap-4 p-4 rounded-lg bg-white/60 backdrop-blur-sm border border-gray-100 hover:bg-white/80 hover:shadow-md transition-all duration-300">
                       <div className="w-3 h-3 bg-gradient-to-r from-adinos-green to-blue-600 rounded-full mt-2 animate-pulse"></div>
                       <p className="leading-relaxed text-gray-700 w-full">Fuels & Biofuels that cut emissions and drive efficiency.</p>
                     </div>
                     
                     <div className="flex items-start gap-4 p-4 rounded-lg bg-white/60 backdrop-blur-sm border border-gray-100 hover:bg-white/80 hover:shadow-md transition-all duration-300">
                       <div className="w-3 h-3 bg-gradient-to-r from-adinos-green to-blue-600 rounded-full mt-2 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                       <p className="leading-relaxed text-gray-700 w-full">Lubricants & Additives engineered for protection and performance.</p>
                     </div>
                     
                     <div className="flex items-start gap-4 p-4 rounded-lg bg-white/60 backdrop-blur-sm border border-gray-100 hover:bg-white/80 hover:shadow-md transition-all duration-300">
                       <div className="w-3 h-3 bg-gradient-to-r from-adinos-green to-blue-600 rounded-full mt-2 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                       <p className="leading-relaxed text-gray-700 w-full">Specialty Chemicals & Petrochemicals powering diverse industries.</p>
                     </div>
                     
                     <div className="flex items-start gap-4 p-4 rounded-lg bg-white/60 backdrop-blur-sm border border-gray-100 hover:bg-white/80 hover:shadow-md transition-all duration-300">
                       <div className="w-3 h-3 bg-gradient-to-r from-adinos-green to-blue-600 rounded-full mt-2 animate-pulse" style={{ animationDelay: '0.6s' }}></div>
                       <p className="leading-relaxed text-gray-700 w-full">Global sourcing strength delivering on time, every time.</p>
                     </div>
                   </div>
                 </div>
               </div>
             </div>
           </div>
         </div>
      </section>

      {/* Enhanced Sustainability Section */}
      <section 
        id="sustainability"
        data-animate
        className={`py-24 relative overflow-hidden transition-all duration-1000 delay-400 transform ${
          isVisible.sustainability ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-adinos-navy via-blue-900 to-emerald-900"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-adinos-green/20 via-transparent to-blue-600/20"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            {/* Enhanced nature-inspired header */}
            <div className="flex justify-center items-center gap-4 mb-8">
              <Leaf className="w-8 h-8 text-green-400 animate-float" />
              <div className="w-16 h-1 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse"></div>
              <div className="w-4 h-4 bg-emerald-400 rounded-full animate-pulse"></div>
              <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <Recycle className="w-8 h-8 text-teal-400 animate-float" style={{ animationDelay: '1s' }} />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-transparent bg-gradient-to-r from-white via-green-200 to-emerald-400 bg-clip-text mb-6 leading-tight">
              SUSTAINABILITY AT OUR CORE
            </h2>
            <div className="relative">
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed text-justify">
                Together with our customers, we drive innovation and responsible practices — building a cleaner, sustainable future.
              </p>
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500 rounded-full animate-pulse"></div>
            </div>
          </div>

          {/* Enhanced sustainability points */}
          <div className="max-w-4xl mx-auto space-y-8">
            {sustainability.map((item, index) => (
              <div 
                key={index}
                className={`group relative flex items-start gap-6 p-6 bg-gradient-to-r from-white/10 via-white/5 to-transparent backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/30 transition-all duration-700 animate-[slide-in-up_0.8s_ease-out]`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Enhanced background effects */}
                <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-20 rounded-2xl transition-opacity duration-500`}></div>
                
                <div className="relative z-10 flex items-start gap-6 w-full">
                  {/* Icon as bullet point */}
                  <div className="relative flex-shrink-0 mt-1">
                    <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-full blur-xl opacity-30 group-hover:opacity-60 transition-opacity duration-500`}></div>
                    <item.icon className="relative w-8 h-8 text-white group-hover:scale-125 transition-all duration-500" />
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 text-white">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-green-300 group-hover:bg-clip-text transition-all duration-300">
                      {item.title}
                    </h3>
                    <p className="opacity-90 group-hover:opacity-100 transition-opacity duration-300 leading-relaxed text-left">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            {/* Enhanced call to action */}
            <div className="inline-block relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-green-400/30 via-emerald-500/30 to-teal-500/30 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <Button 
                size="lg" 
                className="relative group bg-gradient-to-r from-adinos-green via-emerald-600 to-green-600 hover:from-emerald-600 hover:via-adinos-green hover:to-teal-600 text-white px-4 sm:px-8 md:px-12 py-3 sm:py-4 md:py-6 text-sm sm:text-base md:text-lg lg:text-xl font-semibold rounded-full transition-all duration-700 hover:scale-110 hover:shadow-2xl transform hover:rotate-1 overflow-hidden border-2 border-white/20"
                onClick={() => window.location.href = '/sustainability'}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                <span className="relative z-10 flex items-center gap-3">
                  <Leaf className="w-5 h-5" />
                  Discover Our Sustainability Initiatives
                  <ChevronRight className="w-6 h-6 animate-bounce group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced CSR Initiative */}
      <section 
        id="csr"
        data-animate
        className={`py-24 relative overflow-hidden transition-all duration-1000 delay-500 transform ${
          isVisible.csr ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white via-green-50/50 to-blue-50/30"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto text-center">
            <div className="mb-16 relative group">
              {/* Enhanced floating elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 rounded-full blur-xl animate-float"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-r from-orange-400/15 to-red-400/15 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
              
              <div className="absolute inset-0 bg-gradient-to-r from-adinos-green to-blue-600 rounded-2xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
              
              {/* Enhanced carousel frame */}
              <div className="relative p-2 bg-gradient-to-br from-white via-yellow-50 to-orange-50 rounded-3xl shadow-xl">
                <JeevanamCarousel />
                {/* Corner decorations with warm colors */}
                <div className="absolute top-4 left-4 w-6 h-6 border-l-3 border-t-3 border-yellow-500 rounded-tl-lg"></div>
                <div className="absolute top-4 right-4 w-6 h-6 border-r-3 border-t-3 border-orange-500 rounded-tr-lg"></div>
                <div className="absolute bottom-4 left-4 w-6 h-6 border-l-3 border-b-3 border-orange-500 rounded-bl-lg"></div>
                <div className="absolute bottom-4 right-4 w-6 h-6 border-r-3 border-b-3 border-red-500 rounded-br-lg"></div>
              </div>
            </div>
            
            {/* Enhanced header with warm decorations */}
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
                  <div className="w-16 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full"></div>
                </div>
                
                <div className="relative">
                  <Heart className="w-12 h-12 text-yellow-500 animate-pulse" />
                  <div className="absolute inset-0 bg-yellow-400/20 rounded-full blur-lg animate-pulse"></div>
                </div>
                <h2 className="text-5xl font-bold text-transparent bg-gradient-to-r from-adinos-navy via-blue-700 to-adinos-green bg-clip-text leading-tight">
                  💛 Jeevanam
                </h2>
                <div className="relative">
                  <Heart className="w-12 h-12 text-yellow-500 animate-pulse" style={{ animationDelay: '0.5s' }} />
                  <div className="absolute inset-0 bg-orange-400/20 rounded-full blur-lg animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-1 bg-gradient-to-l from-orange-400 to-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                </div>
              </div>
              
              <div className="relative">
                <h3 className="text-2xl md:text-3xl text-transparent bg-gradient-to-r from-gray-700 via-yellow-600 to-orange-600 bg-clip-text font-semibold mb-8">
                  Dignity in Every Moment
                </h3>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 rounded-full"></div>
              </div>
            </div>
            
            {/* Enhanced content with better spacing and styling */}
            <div className="text-lg text-gray-700 mb-16 max-w-4xl mx-auto leading-relaxed space-y-6">
              <div className="relative group">
                <div className="absolute -inset-3 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <p className="relative text-center p-6 rounded-xl backdrop-blur-sm border border-yellow-200/30 group-hover:bg-yellow-50/30 transition-all duration-300 font-medium">
                  At Adinos, responsibility is not something we speak about — it's something we live quietly every day.
                </p>
              </div>
              <div className="relative group">
                <div className="absolute -inset-3 bg-gradient-to-r from-orange-400/20 to-red-400/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <p className="relative text-justify p-6 rounded-xl backdrop-blur-sm border border-orange-200/30 group-hover:bg-orange-50/30 transition-all duration-300 leading-relaxed">
                  Jeevanam is our way of being present where presence matters most: standing beside people in moments of hardship, staying close to animals in distress, nurturing green spaces that give life back to the earth, and honouring those who leave this world with no one else to remember them.
                </p>
              </div>
              <div className="relative group">
                <div className="absolute -inset-3 bg-gradient-to-r from-red-400/20 to-yellow-400/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <p className="relative text-center p-6 rounded-xl backdrop-blur-sm border border-yellow-200/30 group-hover:bg-red-50/30 transition-all duration-300 font-medium italic">
                  It is not an initiative we run; it is a part of who we are.
                </p>
              </div>
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400/30 via-orange-400/30 to-red-400/30 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative p-8 rounded-xl backdrop-blur-sm border-2 border-gradient-to-r from-yellow-300 to-orange-300 bg-gradient-to-r from-yellow-50/50 to-orange-50/50">
                  <p className="text-center font-semibold text-xl text-transparent bg-gradient-to-r from-yellow-600 via-orange-500 to-red-500 bg-clip-text leading-relaxed">
                    Through Jeevanam, we remind ourselves every day that business is not only about progress, but about humanity.
                  </p>
                  {/* Decorative elements */}
                  <div className="flex justify-center items-center gap-2 mt-4">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                    <div className="w-12 h-px bg-gradient-to-r from-yellow-400 to-orange-400"></div>
                    <Heart className="w-4 h-4 text-orange-500" />
                    <div className="w-12 h-px bg-gradient-to-r from-orange-400 to-red-400"></div>
                    <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Enhanced cards with better styling */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Heart, title: 'Compassionate Care', desc: 'Standing beside people in moments of hardship and animals in distress.', gradient: 'from-pink-500 to-red-600' },
                { icon: Leaf, title: 'Green Spaces', desc: 'Nurturing green spaces that give life back to the earth.', gradient: 'from-green-500 to-emerald-600' },
                { icon: Heart, title: 'Quiet Dignity', desc: 'Honouring those who leave this world with no one else to remember them.', gradient: 'from-purple-500 to-indigo-600' }
              ].map((item, index) => (
                <div 
                  key={index}
                  className={`group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl border hover:border-adinos-green/20 transition-all duration-700 transform hover:scale-105 hover:-translate-y-2 animate-[slide-in-up_0.8s_ease-out]`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}></div>
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                  
                  <div className="relative z-10 text-center">
                    <div className="relative mb-6">
                      <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
                      <div className="relative p-4 bg-gray-100/50 rounded-2xl backdrop-blur-sm border border-gray-200 group-hover:bg-gray-100 group-hover:border-gray-300 transition-all duration-500">
                        <item.icon className="relative w-12 h-12 text-adinos-green mx-auto group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-semibold text-adinos-navy mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-adinos-navy group-hover:to-adinos-green group-hover:bg-clip-text transition-all duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300 leading-relaxed text-justify">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section with Gas Station Background */}
      <section className="relative py-32 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/96adaed6-a4e7-4aed-b3a0-1a6835d3ada9.png"
            alt="Gas station at night"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-black/40"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10"></div>
        </div>

        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-adinos-green/60 to-transparent animate-pulse"></div>
          <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-gradient-to-r from-adinos-green to-emerald-400 rounded-full animate-ping opacity-40" style={{ animationDelay: '0s' }}></div>
          <div className="absolute top-3/4 right-1/3 w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full animate-ping opacity-50" style={{ animationDelay: '3s' }}></div>
          <div className="absolute bottom-1/3 left-1/2 w-4 h-4 bg-gradient-to-r from-emerald-400 to-green-400 rounded-full animate-ping opacity-30" style={{ animationDelay: '6s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center text-white">
              {/* Header Section */}
              <div className="mb-12 relative">
                {/* Semi-transparent background for better text readability */}
                <div className="absolute inset-0 bg-black/30 backdrop-blur-sm rounded-3xl -m-8"></div>
                <div className="relative z-10 p-8">
                  <div className="relative inline-block mb-6">
                    <div className="absolute inset-0 bg-gradient-to-r from-adinos-green to-blue-500 rounded-full blur-2xl opacity-30 animate-pulse"></div>
                    <Fuel className="relative w-16 h-16 mx-auto text-adinos-green animate-bounce" />
                  </div>
                  
                  <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight drop-shadow-2xl">
                    <span className="bg-gradient-to-r from-white via-blue-200 to-adinos-green bg-clip-text text-transparent animate-gradient-x" 
                          style={{textShadow: '0 0 40px rgba(0,0,0,0.8), 0 0 20px rgba(255,255,255,0.3)'}}>
                      Ready to Transform
                    </span>
                    <br />
                    <span className="bg-gradient-to-r from-adinos-green via-emerald-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-x" 
                          style={{ animationDelay: '0.5s', textShadow: '0 0 40px rgba(0,0,0,0.8), 0 0 20px rgba(255,255,255,0.3)' }}>
                      Your Energy Future?
                    </span>
                  </h2>
                  
                  <p className="text-xl md:text-2xl mb-12 opacity-90 leading-relaxed max-w-3xl mx-auto text-justify drop-shadow-lg"
                     style={{textShadow: '0 2px 8px rgba(0,0,0,0.7)'}}>
                    Join thousands of businesses worldwide who trust Adinos for their energy and chemical solutions. 
                    Let's build a sustainable tomorrow, together.
                  </p>
                </div>
              </div>

            {/* CTA Buttons */}
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-16">
              <Button 
                size="lg" 
                className="group relative bg-gradient-to-r from-adinos-green via-emerald-600 to-green-600 hover:from-emerald-600 hover:via-adinos-green hover:to-teal-600 text-white px-12 py-6 text-xl font-semibold rounded-full transition-all duration-700 hover:scale-110 hover:shadow-2xl transform hover:rotate-1 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                <span className="relative z-10">Get Started Today</span>
                <ChevronRight className="ml-3 w-6 h-6 animate-bounce group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              
              <Button 
                size="lg" 
                variant="outline"
                className="group relative bg-white/10 backdrop-blur-sm border-2 border-white/30 hover:bg-white/20 hover:border-white/50 text-white px-12 py-6 text-xl font-semibold rounded-full transition-all duration-700 hover:scale-110 hover:shadow-2xl transform hover:-rotate-1 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                <Play className="mr-3 w-6 h-6 group-hover:scale-125 transition-transform duration-300" />
                <span className="relative z-10">Watch Our Story</span>
              </Button>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative">
              {/* Semi-transparent background for stats */}
              <div className="absolute inset-0 bg-black/20 backdrop-blur-sm rounded-2xl -m-4"></div>
              <div className="relative z-10 col-span-2 md:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8 p-4">
                {[
                  { number: '500+', label: 'Global Clients' },
                  { number: '25+', label: 'Countries Served' },
                  { number: '99.9%', label: 'Reliability Rate' },
                  { number: '24/7', label: 'Support Available' }
                ].map((stat, index) => (
                  <div 
                    key={index}
                    className={`group relative bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all duration-500 hover:bg-white/15 transform hover:scale-105 animate-[slide-in-up_0.8s_ease-out]`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-adinos-green/20 to-blue-500/20 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500"></div>
                    <div className="relative z-10">
                      <div className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-adinos-green group-hover:to-blue-400 group-hover:bg-clip-text transition-all duration-300 drop-shadow-lg"
                           style={{textShadow: '0 2px 8px rgba(0,0,0,0.8)'}}>
                        {stat.number}
                      </div>
                      <p className="text-gray-200 group-hover:text-white transition-colors duration-300 font-medium drop-shadow-md"
                         style={{textShadow: '0 1px 4px rgba(0,0,0,0.7)'}}>
                        {stat.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Gradient Fade to Footer */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-adinos-navy via-adinos-navy/60 to-transparent"></div>
      </section>
    </div>
  );
};

export default Home;
