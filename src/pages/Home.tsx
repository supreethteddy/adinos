import React, { useEffect, useState } from 'react';
import { ChevronRight, Fuel, Wrench, Beaker, Droplet, Recycle, Globe, Zap, Lightbulb, Heart, Users, Leaf, Play, Sparkles, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useIsMobile } from '@/hooks/use-mobile';
import { useNavigate } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

// Enhanced Floating Particles Component
const FloatingParticles = () => {
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 8 + 4,
    initialX: Math.random() * 100,
    initialY: Math.random() * 100,
    duration: Math.random() * 20 + 15,
    delay: Math.random() * 5,
    opacity: Math.random() * 0.6 + 0.2,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-gradient-to-r from-adinos-green/30 to-blue-500/30 backdrop-blur-sm"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            left: `${particle.initialX}%`,
            top: `${particle.initialY}%`,
            opacity: particle.opacity,
            animation: `float-particles ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
      
      {/* Large floating orbs */}
      {Array.from({ length: 4 }, (_, i) => (
        <div
          key={`orb-${i}`}
          className="absolute rounded-full bg-gradient-to-br from-adinos-green/20 to-purple-500/20 blur-xl"
          style={{
            width: `${100 + i * 50}px`,
            height: `${100 + i * 50}px`,
            left: `${20 + i * 25}%`,
            top: `${10 + i * 20}%`,
            animation: `float-large ${25 + i * 5}s ease-in-out infinite`,
            animationDelay: `${i * 3}s`,
          }}
        />
      ))}
    </div>
  );
};

// Enhanced Interactive Background Effects
const InteractiveBackground = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Interactive gradient that follows mouse */}
      <div 
        className="absolute w-96 h-96 bg-gradient-to-r from-adinos-green/10 to-blue-500/10 rounded-full blur-3xl transition-all duration-1000 ease-out"
        style={{
          left: `${mousePosition.x - 12}%`,
          top: `${mousePosition.y - 12}%`,
          transform: 'translate(-50%, -50%)',
        }}
      />
      
      {/* Morphing background shapes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-purple-500/5 to-pink-500/5 blur-2xl animate-[morph_20s_ease-in-out_infinite]" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-500/5 to-emerald-500/5 blur-2xl animate-[morph_25s_ease-in-out_infinite]" style={{ animationDelay: '5s' }} />
    </div>
  );
};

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
      title: "Progress Meets Purpose",
      subtitle: "Powering industries. Protecting our planet. We create the fuels, lubricants, and solutions that turn sustainability into strength.",
      description: "With Adinos Newgen, every journey becomes cleaner, every engine runs stronger, and every step moves us closer to a sustainable future.",
      alt: "Adinos industrial facility - Manufacturing excellence"
    },
    {
      image: "/lovable-uploads/052a37aa-75fc-40f5-8ffb-4c25ae1bb162.png",
      title: "Now is the time to take action — together.",
      subtitle: "From farm to fuel, our renewable biodiesel cuts emissions, reduces dependency on fossil fuels, and powers a cleaner tomorrow.",
      description: "",
      alt: "Sustainability banner - Environmental protection and green solutions"
    },
    {
      image: "/lovable-uploads/f087fd28-2879-43f9-8290-510c17808d5b.png",
      title: "Performance that protects — for today and tomorrow.",
      subtitle: "",
      description: "",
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
            {/* Background Image with Lighter Overlay for Brighter Images */}
            <div className="absolute inset-0">
              <img 
                src={slide.image}
                alt={slide.alt}
                className={`w-full h-full object-cover ${
                  index === 1 ? 'object-[center_20%]' : 'object-center'
                } brightness-110 contrast-105`}
              />
              {/* Darker overlays for better text visibility */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/45 to-black/30"></div>
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/25 via-transparent to-purple-900/20"></div>
            </div>
            
            {/* Content with Clean Typography */}
            <div className="relative z-10 h-full flex items-center">
              <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  {/* Text Content - Left Side with Clean Styling */}
                  <div className="relative space-y-8 animate-[slide-in-up_1.5s_ease-out]">
                    {/* Category Badge */}
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 mb-6">
                      <div className="w-2 h-2 bg-adinos-green rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium text-white">
                        {index === 0 ? 'Manufacturing Excellence' : index === 1 ? 'Sustainability' : 'Premium Solutions'}
                      </span>
                    </div>
                    
                    {/* Title with Clean Typography */}
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6">
                      <span className="bg-gradient-to-r from-white to-adinos-green bg-clip-text text-transparent">
                        {slide.title}
                      </span>
                    </h1>
                    
                    {slide.subtitle && (
                      <h2 className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl mb-8 text-gray-300 leading-relaxed">
                        {slide.subtitle}
                      </h2>
                    )}
                    
                    {slide.description && (
                      <p className="text-sm sm:text-base md:text-lg leading-relaxed mb-8 text-gray-300">
                        {slide.description}
                      </p>
                    )}
                    
                    <div className="pt-4">
                      {/* Clean Button Styling */}
                      <Button 
                        size="lg" 
                        className="bg-adinos-green hover:bg-emerald-600 text-white px-8 py-3 rounded-full transition-all duration-300 hover:scale-105"
                      >
                        Discover Our Solutions
                        <ChevronRight className="ml-2 w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                  
                  {/* Right side for additional visual balance */}
                  <div className="relative lg:block hidden">
                    <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/20 to-black/40"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Carousel indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
        {bannerSlides.map((_, index) => (
          <div 
            key={index}
            className={`w-3 h-3 rounded-full border border-white/40 transition-all duration-300 ${
              currentSlide === index ? 'bg-white' : 'bg-white/40'
            }`}
          />
        ))}
      </div>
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
      {/* Enhanced Background Systems */}
      <FloatingParticles />
      <InteractiveBackground />
      
      {/* Animated Background Elements with Enhanced Effects */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-adinos-green/15 to-blue-500/15 rounded-full blur-3xl animate-[float-large_20s_ease-in-out_infinite]" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-96 right-20 w-96 h-96 bg-gradient-to-r from-adinos-navy/15 to-purple-500/15 rounded-full blur-3xl animate-[float-large_25s_ease-in-out_infinite]" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-gradient-to-r from-emerald-500/15 to-cyan-500/15 rounded-full blur-3xl animate-[float-large_18s_ease-in-out_infinite]" style={{ animationDelay: '4s' }}></div>
        
        {/* Enhanced Gradient Meshes */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-50/20 to-green-50/20 animate-[gradient-shift_15s_ease-in-out_infinite]" style={{ backgroundSize: '400% 400%' }}></div>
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

      {/* Enhanced Solutions Section - Completely Redesigned Cards */}
      <section 
        id="solutions"
        data-animate
        className={`py-32 relative overflow-hidden transition-all duration-1000 delay-200 transform ${
          isVisible.solutions ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        {/* Modern Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-blue-50/30"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(34,197,94,0.1),transparent_50%)]"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          {/* Modern Header */}
          <div className="text-center mb-20 relative">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full border border-gray-200 shadow-lg mb-8">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="text-gray-700 font-semibold text-sm uppercase tracking-wider">Our Solutions</span>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            </div>
            
            <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Solutions Driving the Future
            </h2>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              At Adinos, innovation meets global reach. We deliver advanced products and expertise that power industries forward — with purpose, precision, and sustainability.
            </p>
          </div>

          {/* Enhanced Premium Solutions Grid with 3D Effects */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto perspective-1000">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <div
                  key={index}
                  onClick={() => navigate(solution.link)}
                  className={`group relative transform transition-all duration-700 cursor-pointer animate-fade-in hover:scale-[1.02] hover:-translate-y-4`}
                  style={{ 
                    animationDelay: solution.delay,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Enhanced Card with 3D Effects */}
                  <div className="relative overflow-hidden rounded-3xl bg-white/90 backdrop-blur-md shadow-xl hover:shadow-2xl transition-all duration-700 border border-gray-100/50 hover:border-gray-200/80 h-full group-hover:animate-[card-hover-3d_0.3s_ease-out_forwards]">
                    {/* Gradient Top Strip with Animation */}
                    <div className={`h-2 bg-gradient-to-r ${solution.gradient} animate-[gradient-shift_8s_ease-in-out_infinite]`} style={{ backgroundSize: '200% 200%' }}></div>
                    
                    {/* Glassmorphism Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-white/20 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
                    
                    {/* Card Content */}
                    <div className="p-8 h-full flex flex-col relative z-10">
                      {/* Enhanced Icon Section */}
                      <div className="relative mb-8">
                        {/* Floating Particles on Hover */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                          {Array.from({ length: 6 }, (_, i) => (
                            <div
                              key={i}
                              className={`absolute w-1 h-1 bg-gradient-to-r ${solution.gradient} rounded-full animate-[float-particles_3s_ease-in-out_infinite]`}
                              style={{
                                left: `${20 + i * 15}%`,
                                top: `${10 + i * 10}%`,
                                animationDelay: `${i * 0.2}s`,
                              }}
                            />
                          ))}
                        </div>
                        
                        {/* Enhanced Background Glow */}
                        <div className={`absolute inset-0 bg-gradient-to-r ${solution.gradient} rounded-2xl blur-2xl opacity-20 group-hover:opacity-60 transition-all duration-500 scale-150 animate-[pulse-glow_4s_ease-in-out_infinite]`}></div>
                        
                        {/* Icon Container with 3D Effect */}
                        <div className="relative">
                          <div className={`w-20 h-20 bg-gradient-to-r ${solution.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 transform-gpu`}>
                            <Icon className="w-10 h-10 text-white group-hover:scale-125 transition-transform duration-300 drop-shadow-lg" />
                          </div>
                          
                          {/* Enhanced Floating Indicator */}
                          <div className="absolute -top-2 -right-2 w-6 h-6 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border-2 border-gray-100 opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-75 group-hover:scale-100">
                            <div className="w-full h-full bg-gradient-to-br from-green-400 to-blue-500 rounded-full animate-pulse">
                              <Sparkles className="w-3 h-3 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                            </div>
                          </div>
                          
                          {/* Orbiting Elements */}
                          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <Star className="absolute w-3 h-3 text-yellow-400 animate-[float-large_3s_ease-in-out_infinite] -top-2 left-4" style={{ animationDelay: '0s' }} />
                            <Star className="absolute w-2 h-2 text-blue-400 animate-[float-large_4s_ease-in-out_infinite] -bottom-1 right-2" style={{ animationDelay: '1s' }} />
                          </div>
                        </div>
                      </div>
                      
                      {/* Enhanced Content Section */}
                      <div className="flex flex-col flex-grow">
                        {/* Title with Text Reveal Animation */}
                        <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-gray-900 group-hover:to-blue-600 group-hover:bg-clip-text transition-all duration-300 leading-tight overflow-hidden">
                          <span className="inline-block animate-[text-reveal_0.8s_ease-out_forwards] group-hover:animate-none">
                            {solution.title}
                          </span>
                        </h3>
                        
                        {/* Description with Enhanced Styling */}
                        <p className="text-gray-600 leading-relaxed flex-grow text-base group-hover:text-gray-700 transition-colors duration-300 mb-8 relative">
                          {solution.description}
                          
                          {/* Shimmer Effect on Hover */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 opacity-0 group-hover:opacity-100"></div>
                        </p>
                        
                        {/* Enhanced Interactive CTA */}
                        <div className="flex items-center justify-between pt-4 border-t border-gray-100 group-hover:border-gray-200 transition-colors duration-300">
                          <div className="flex items-center gap-3 text-gray-800 font-semibold group-hover:gap-5 transition-all duration-300">
                            <span className="group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                              Explore Products
                            </span>
                            <div className={`w-10 h-10 bg-gradient-to-r ${solution.gradient} rounded-full flex items-center justify-center shadow-md group-hover:shadow-xl transition-all duration-300 group-hover:scale-125 group-hover:rotate-90 transform-gpu`}>
                              <ChevronRight className="w-5 h-5 text-white group-hover:translate-x-0.5 transition-transform duration-300" />
                            </div>
                          </div>
                          
                          {/* Enhanced Progress Indicator */}
                          <div className="w-16 h-1 bg-gray-200 rounded-full overflow-hidden">
                            <div className={`w-0 group-hover:w-full h-full bg-gradient-to-r ${solution.gradient} transition-all duration-700 rounded-full relative`}>
                              <div className="absolute inset-0 bg-white/30 animate-[shimmer_1s_ease-in-out_infinite] group-hover:animate-none"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Enhanced Decorative Elements */}
                    <div className={`absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br ${solution.gradient} rounded-full blur-3xl opacity-10 group-hover:opacity-30 transition-opacity duration-700 animate-[morph_20s_ease-in-out_infinite]`}></div>
                    <div className="absolute bottom-6 left-6 w-20 h-20 bg-white/30 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute top-1/4 right-1/4 w-16 h-16 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    
                    {/* Enhanced Shine Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-3xl animate-[shimmer_2s_ease-in-out_infinite] opacity-0 group-hover:opacity-100"></div>
                    
                    {/* Holographic Border Effect */}
                    <div className="absolute inset-0 rounded-3xl border border-transparent group-hover:border-white/30 transition-all duration-500 bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:from-blue-500/20 group-hover:via-purple-500/20 group-hover:to-green-500/20"></div>
                  </div>
                  
                  {/* 3D Shadow */}
                  <div className="absolute inset-0 bg-black/20 rounded-3xl blur-xl transform translate-y-4 scale-95 opacity-0 group-hover:opacity-100 transition-all duration-500 -z-10"></div>
                </div>
              );
            })}
          </div>
          
          {/* Enhanced CTA Button */}
          <div className="text-center mt-20">
            <Button 
              size="lg" 
              onClick={() => navigate('/products')}
              className="relative group bg-gradient-to-r from-blue-600 via-green-600 to-purple-600 hover:from-blue-700 hover:via-green-700 hover:to-purple-700 text-white px-12 py-6 text-lg font-semibold rounded-full transition-all duration-700 hover:scale-110 hover:shadow-2xl transform hover:-translate-y-1 overflow-hidden border-0 shadow-lg"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
              <span className="relative z-10">Explore All Solutions</span>
              <ChevronRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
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
