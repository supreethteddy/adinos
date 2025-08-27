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
const BannerCarousel = ({ navigate }: { navigate: (path: string) => void }) => {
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
      image: "/lovable-uploads/8b8aaaad-1a26-4e42-bd8e-11f247d101f7.png",
      title: "Power That Wins The Fight",
      subtitle: "Advanced lubricants engineered for superior performance and protection in the most demanding conditions.",
      description: "",
      alt: "Adinos Power That Wins The Fight - Premium lubricants with golden vs metallic arm wrestling concept"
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
                  index === 1 ? 'object-[center_25%]' : 'object-center'
                } brightness-110 contrast-105`}
              />
              {/* Gradient overlay for text readability - matching About page style */}
              <div className="absolute inset-0 bg-gradient-to-r from-adinos-navy/90 via-adinos-navy/60 to-transparent"></div>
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
                        onClick={() => navigate('/products')}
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
      {/* Animated Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-adinos-green/10 to-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-96 right-20 w-96 h-96 bg-gradient-to-r from-adinos-navy/10 to-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Hero Section with Banner Carousel */}
      <section className="relative h-screen overflow-hidden">
        {/* Banner Carousel with integrated content */}
        <BannerCarousel navigate={navigate} />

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
        {/* Enhanced Professional Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/70 to-indigo-50/50"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(59,130,246,0.08),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(34,197,94,0.06),transparent_50%)]"></div>
        
        {/* Subtle Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='m0 40 40-40h-40v40zm40 0v-40h-40l40 40z'/%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-indigo-200/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-tl from-green-200/20 to-emerald-200/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-12 max-w-2xl">
              {/* Header Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-12 bg-gradient-to-b from-blue-600 to-green-600 rounded-full"></div>
                  <div>
                    <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider">Company Overview</p>
                    <h2 className="text-3xl lg:text-4xl font-bold leading-tight">
                      <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-adinos-green bg-clip-text text-transparent">
                        Shaping Tomorrow's Energy
                      </span>
                    </h2>
                  </div>
                </div>
                
                <p className="text-xl text-gray-600 leading-relaxed font-light">
                  With Sustainable Innovation
                </p>
              </div>

              {/* Main Content */}
              <div className="space-y-8">
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-6">
                    We deliver sustainable solutions for the industries that shape our world. From biofuels and advanced lubricants to specialty chemicals and circular recovery systems, every offering is crafted to balance high performance with environmental responsibility.
                  </p>
                  
                  <p className="text-gray-700 leading-relaxed mb-6">
                    With a global presence, in-house technical expertise, and our circular initiative — <span className="font-semibold text-green-600">Adinos ReLoop</span> — we go beyond product supply to build cleaner, smarter, and more resilient industrial ecosystems.
                  </p>
                </div>

                {/* Key Points */}
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-3 flex-shrink-0"></div>
                    <p className="text-gray-700">
                      <span className="font-semibold">Advanced Solutions Portfolio:</span> Biofuels, lubricants, specialty chemicals, and circular recovery systems designed for performance and sustainability.
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-3 flex-shrink-0"></div>
                    <p className="text-gray-700">
                      <span className="font-semibold">Global Expertise:</span> In-house technical knowledge and worldwide reach to deliver solutions that meet local needs and global standards.
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-3 flex-shrink-0"></div>
                    <p className="text-gray-700">
                      <span className="font-semibold">Purpose-Driven Impact:</span> Building cleaner, smarter industrial ecosystems where progress respects the planet and protects our future.
                    </p>
                  </div>
                </div>

                {/* Mission Statement */}
                <div className="border-l-4 border-blue-600 pl-6 py-4 bg-gray-50/50">
                  <p className="text-lg font-medium text-gray-800 italic">
                    "Progress matters most when it respects the planet."
                  </p>
                </div>

                {/* Call to Action */}
                <div className="pt-4">
                  <Button 
                    onClick={() => navigate('/products')}
                    size="lg"
                    className="bg-adinos-green hover:bg-emerald-600 text-white px-8 py-3 rounded-full transition-all duration-300 hover:scale-105"
                  >
                    Explore Our Solutions
                    <ChevronRight className="ml-2 w-5 h-5" />
                  </Button>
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

      {/* Enhanced Solutions Section - Compact Clean Style */}
      <section 
        id="solutions"
        data-animate
        className={`py-20 relative overflow-hidden transition-all duration-1000 delay-200 transform ${
          isVisible.solutions ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        {/* Professional Tech Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50/80 to-gray-100/60"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(99,102,241,0.08),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(168,85,247,0.06),transparent_50%)]"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        
        {/* Dynamic Background Elements */}
        <div className="absolute top-32 right-20 w-72 h-72 bg-gradient-to-br from-indigo-300/15 to-purple-300/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 left-20 w-64 h-64 bg-gradient-to-tr from-blue-300/15 to-cyan-300/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        <div className="container mx-auto px-4 relative z-10">
          {/* Compact Header */}
          <div className="text-center mb-12 relative">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 leading-tight">
              <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Solutions Driving the Future
              </span>
            </h2>
            
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              At Adinos, innovation meets global reach. We deliver advanced products and expertise that power industries forward.
            </p>
          </div>

          {/* Compact Solutions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <div
                  key={index}
                  onClick={() => navigate(solution.link)}
                  className={`group relative transform transition-all duration-700 cursor-pointer animate-fade-in hover:scale-[1.02] hover:-translate-y-1`}
                  style={{ animationDelay: solution.delay }}
                >
                  {/* Compact Premium Card Design */}
                  <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-700 border border-gray-100 hover:border-gray-200 h-full">
                    {/* Gradient Top Strip */}
                    <div className={`h-1 bg-gradient-to-r ${solution.gradient}`}></div>
                    
                    {/* Card Content - Reduced padding */}
                    <div className="p-6 h-full flex flex-col">
                      {/* Icon Section - Smaller */}
                      <div className="relative mb-6">
                        {/* Background Glow */}
                        <div className={`absolute inset-0 bg-gradient-to-r ${solution.gradient} rounded-xl blur-xl opacity-20 group-hover:opacity-40 transition-all duration-500 scale-125`}></div>
                        
                        {/* Icon Container - Smaller */}
                        <div className="relative">
                          <div className={`w-14 h-14 bg-gradient-to-r ${solution.gradient} rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-500 group-hover:rotate-6 group-hover:scale-110`}>
                            <Icon className="w-7 h-7 text-white group-hover:scale-110 transition-transform duration-300" />
                          </div>
                          
                          {/* Floating Indicator - Smaller */}
                          <div className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full shadow-md border-2 border-gray-100 opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-75 group-hover:scale-100">
                            <div className="w-full h-full bg-gradient-to-br from-green-400 to-blue-500 rounded-full animate-pulse"></div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Content Section - Compact */}
                      <div className="flex flex-col flex-grow">
                        {/* Title - Smaller */}
                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors duration-300 leading-tight">
                          {solution.title}
                        </h3>
                        
                        {/* Description - Smaller */}
                        <p className="text-gray-600 leading-relaxed flex-grow text-sm group-hover:text-gray-700 transition-colors duration-300 mb-6">
                          {solution.description}
                        </p>
                        
                        {/* Enhanced CTA - Compact */}
                        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                          <div className="flex items-center gap-2 text-gray-800 font-semibold group-hover:gap-3 transition-all duration-300">
                            <span className="group-hover:text-blue-600 transition-colors duration-300 text-sm">Explore Products</span>
                            <div className={`w-8 h-8 bg-gradient-to-r ${solution.gradient} rounded-full flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-300 group-hover:scale-110`}>
                              <ChevronRight className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform duration-300" />
                            </div>
                          </div>
                          
                          {/* Progress Indicator - Smaller */}
                          <div className="w-12 h-0.5 bg-gray-200 rounded-full overflow-hidden">
                            <div className={`w-0 group-hover:w-full h-full bg-gradient-to-r ${solution.gradient} transition-all duration-700 rounded-full`}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Decorative Elements - Smaller */}
                    <div className={`absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br ${solution.gradient} rounded-full blur-2xl opacity-10 group-hover:opacity-20 transition-opacity duration-700`}></div>
                    <div className="absolute bottom-4 left-4 w-16 h-16 bg-white/30 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    {/* Shine Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-2xl"></div>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Compact CTA Button */}
          <div className="text-center mt-12">
            <Button 
              size="lg" 
              onClick={() => navigate('/products')}
              className="bg-gradient-to-r from-blue-600 via-adinos-green to-purple-600 hover:from-blue-700 hover:via-green-700 hover:to-purple-700 text-white px-8 py-3 text-base font-semibold rounded-full transition-all duration-700 hover:scale-105 hover:shadow-lg transform hover:-translate-y-0.5 overflow-hidden border-0 shadow-md"
            >
              <span className="relative z-10">Explore All Solutions</span>
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </div>
        </div>
      </section>

      {/* One Roof Section - Clean Website Style */}
      <section 
        id="sourcing"
        data-animate
        className={`py-20 relative overflow-hidden transition-all duration-1000 delay-300 transform ${
          isVisible.sourcing ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        {/* Corporate Professional Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-slate-50/90 to-zinc-50/70"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_20%,rgba(34,197,94,0.08),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_80%,rgba(59,130,246,0.06),transparent_50%)]"></div>
        
        {/* Hexagonal Pattern */}
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='56' height='56' viewBox='0 0 56 56' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M28 0l14 14-14 14L14 14 28 0zm14 28l14 14-14 14-14-14 14-14z' fill='%23000000' fill-opacity='0.3'/%3E%3C/svg%3E")`
        }}></div>
        
        {/* Floating Orbs */}
        <div className="absolute top-40 left-1/4 w-80 h-80 bg-gradient-to-br from-emerald-200/20 to-green-200/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-1/4 w-96 h-96 bg-gradient-to-tl from-blue-200/15 to-sky-200/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          {/* Compact Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 leading-tight">
              <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
                🌐 One Roof. One Partner.
              </span>{" "}
              <span className="bg-gradient-to-r from-adinos-green via-emerald-500 to-teal-500 bg-clip-text text-transparent">
                Worldwide Reach.
              </span>
            </h2>
          </div>

          {/* Main Content */}
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
              {/* Left - Simple Image */}
              <div className="relative">
                <div className="relative overflow-hidden rounded-2xl shadow-xl">
                  <img 
                    src="/lovable-uploads/c4fd013b-4947-4bd2-968b-8d9afc840bdc.png"
                    alt="Global team collaboration"
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </div>

              {/* Right - Content */}
              <div className="space-y-6">
                <div className="space-y-4">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Adinos is more than a manufacturer — we're your complete solutions partner.
                  </p>
                  
                  <p className="text-gray-600 leading-relaxed">
                    We design and produce advanced fuels, lubricants, and specialty chemicals. We source and supply petroleum products and high performance additives through a network that spans the globe.
                  </p>
                </div>
              </div>
            </div>

            {/* Solutions Grid - Clean Style */}
            <div className="text-center mb-8">
                <h3 className="text-xl font-semibold">
                <span className="bg-gradient-to-r from-orange-600 via-red-500 to-pink-600 bg-clip-text text-transparent">
                  Under one roof, you'll find everything you need:
                </span>
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {/* Fuel Solutions */}
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Fuel className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-semibold mb-2 text-center">
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                    Fuels & Biofuels
                  </span>
                </h4>
                <p className="text-gray-600 text-sm text-center leading-relaxed">
                  Cut emissions and drive efficiency.
                </p>
              </div>

              {/* Lubricant Solutions */}
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Wrench className="w-6 h-6 text-adinos-green" />
                </div>
                <h4 className="font-semibold mb-2 text-center">
                  <span className="bg-gradient-to-r from-emerald-600 to-green-500 bg-clip-text text-transparent">
                    Lubricants & Additives
                  </span>
                </h4>
                <p className="text-gray-600 text-sm text-center leading-relaxed">
                  Protection and performance solutions.
                </p>
              </div>

              {/* Specialty Chemicals */}
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Beaker className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-semibold mb-2 text-center">
                  <span className="bg-gradient-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent">
                    Specialty Chemicals
                  </span>
                </h4>
                <p className="text-gray-600 text-sm text-center leading-relaxed">
                  Powering diverse industries.
                </p>
              </div>

              {/* Global Sourcing */}
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Globe className="w-6 h-6 text-orange-600" />
                </div>
                <h4 className="font-semibold mb-2 text-center">
                  <span className="bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
                    Global Sourcing
                  </span>
                </h4>
                <p className="text-gray-600 text-sm text-center leading-relaxed">
                  Delivering on time, every time.
                </p>
              </div>
            </div>

            {/* Bottom Message */}
            <div className="text-center">
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-6 max-w-2xl mx-auto shadow-lg">
                <p className="text-gray-700 font-medium mb-2">
                  Wherever your operations are, whatever your scale —
                </p>
                <p className="text-gray-600">
                  Adinos delivers with precision, reliability, and a worldwide presence you can trust.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Section - Compact Light Design */}
      <section 
        id="sustainability"
        data-animate
        className={`py-16 relative overflow-hidden transition-all duration-1000 delay-400 transform ${
          isVisible.sustainability ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        {/* Enhanced Sustainability Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-emerald-50/60 to-teal-50/40"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,197,94,0.12),transparent_60%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(16,185,129,0.08),transparent_60%)]"></div>
        
        {/* Organic Pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='50' height='50' viewBox='0 0 50 50' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M25 2.5C38.807 2.5 50 11.193 50 25S38.807 47.5 25 47.5 0 38.807 0 25 11.193 2.5 25 2.5zm0 5C13.954 7.5 5 16.454 5 27.5S13.954 42.5 25 42.5 45 36.046 45 25 36.046 7.5 25 7.5z' fill='%23059669' fill-opacity='0.4'/%3E%3C/svg%3E")`
        }}></div>
        
        {/* Nature-inspired Elements */}
        <div className="absolute top-16 right-16 w-64 h-64 bg-gradient-to-br from-green-300/20 to-emerald-300/15 rounded-full blur-2xl"></div>
        <div className="absolute bottom-16 left-16 w-48 h-48 bg-gradient-to-tr from-teal-300/25 to-cyan-300/15 rounded-full blur-2xl"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          {/* Centered Header */}
          <div className="text-center mb-12 max-w-4xl mx-auto">
            <div className="space-y-4 mb-8">
              <p className="text-sm font-semibold text-adinos-green uppercase tracking-wider">Our Mission</p>
              <h2 className="text-3xl lg:text-4xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-emerald-600 via-green-500 to-teal-600 bg-clip-text text-transparent">
                  SUSTAINABILITY AT OUR CORE
                </span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
                Together with our customers, we drive innovation and responsible practices — building a cleaner, sustainable future.
              </p>
            </div>
          </div>

          {/* Unique Feature Cards */}
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Card 1 - Circular Packaging - Large Featured Card */}
              <div className="group relative bg-gradient-to-br from-green-50 to-emerald-100/60 rounded-2xl p-8 shadow-lg border-2 border-green-200/50 hover:shadow-xl hover:border-green-300/60 transition-all duration-300 transform hover:scale-[1.02] md:col-span-2">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-600 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                    <div className="relative w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                      <Recycle className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-green-700 transition-colors duration-300">
                      {sustainability[0].title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {sustainability[0].description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2 - Base Oil Recovery - Icon Top Card */}
              <div className="group relative bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-md border border-blue-200/50 hover:shadow-lg hover:border-blue-300/60 transition-all duration-300 transform hover:scale-[1.02] hover:-translate-y-1">
                <div className="text-center">
                  <div className="relative mb-4 mx-auto w-fit">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-600 rounded-full blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500 scale-125"></div>
                    <div className="relative w-16 h-16 bg-gradient-to-r from-blue-400 to-cyan-600 rounded-full flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-110">
                      <Droplet className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors duration-300">
                    {sustainability[1].title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {sustainability[1].description}
                  </p>
                </div>
              </div>

              {/* Card 3 - Cleaner Energy - Side Icon Card */}
              <div className="group relative bg-gradient-to-r from-lime-50 to-green-50 rounded-xl p-6 shadow-md border border-lime-200/50 hover:shadow-lg hover:border-lime-300/60 transition-all duration-300 transform hover:scale-[1.02]">
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-lime-600 rounded-lg blur-md opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                    <div className="relative w-12 h-12 bg-gradient-to-r from-green-500 to-lime-600 rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3">
                      <Leaf className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-green-700 transition-colors duration-300">
                      {sustainability[2].title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {sustainability[2].description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 4 - Innovation - Minimal Card */}
              <div className="group relative bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-md border-l-4 border-purple-400 hover:shadow-lg hover:border-l-purple-500 transition-all duration-300 transform hover:scale-[1.02] md:col-span-2">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-300 group-hover:scale-110">
                        <Users className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 group-hover:text-purple-700 transition-colors duration-300">
                        {sustainability[3].title}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed pr-4">
                      {sustainability[3].description}
                    </p>
                  </div>
                  <div className="hidden md:block">
                    <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-purple-200 group-hover:to-pink-200 transition-all duration-300">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center opacity-20 group-hover:opacity-30 transition-opacity duration-300">
                        <Users className="w-6 h-6 text-purple-600" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Compact CTA */}
            <div className="text-center">
              <Button 
                size="default" 
                onClick={() => navigate('/sustainability')}
                className="bg-gradient-to-r from-adinos-green to-emerald-500 hover:from-emerald-500 hover:to-green-600 text-white px-6 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-md text-sm font-semibold"
              >
                Learn More About Our Sustainability
                <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced CSR Initiative - Jeevanam */}
      <section 
        id="csr"
        data-animate
        className={`py-24 relative overflow-hidden transition-all duration-1000 delay-500 transform ${
          isVisible.csr ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        {/* Compassionate CSR Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-indigo-50/40 to-rose-50/30"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(99,102,241,0.08),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(236,72,153,0.06),transparent_50%)]"></div>
        
        {/* Heart Pattern */}
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='48' height='48' viewBox='0 0 48 48' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M24 8.5C31.5 2 42 7 42 17c0 10-18 23-18 23S6 27 6 17c0-10 10.5-15 18 8.5z' fill='%23ec4899' fill-opacity='0.3'/%3E%3C/svg%3E")`
        }}></div>
        
        {/* Warm Community Elements */}
        <div className="absolute top-24 left-12 w-88 h-88 bg-gradient-to-br from-indigo-200/20 to-purple-200/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-24 right-12 w-72 h-72 bg-gradient-to-tl from-rose-200/25 to-pink-200/15 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            {/* Modern Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full border border-gray-200 shadow-lg mb-8">
                <div className="w-2 h-2 bg-adinos-green rounded-full animate-pulse"></div>
                <span className="text-gray-700 font-semibold text-sm uppercase tracking-wider">Corporate Social Responsibility</span>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              </div>
              
              <h2 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight">
                <span className="text-transparent bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 bg-clip-text">
                  Jeevanam
                </span>
              </h2>
              
              <div className="relative">
                <h3 className="text-xl text-gray-600 leading-relaxed font-light mb-8">
                  Building Communities, Nurturing Lives
                </h3>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-adinos-navy to-adinos-green rounded-full"></div>
              </div>
            </div>

            {/* Image Showcase */}
            <div className="mb-16 relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-adinos-green/20 to-blue-600/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative p-3 bg-white rounded-3xl shadow-2xl border border-gray-100">
                <JeevanamCarousel />
                {/* Modern corner accents */}
                <div className="absolute top-6 left-6 w-8 h-8 border-l-2 border-t-2 border-adinos-green rounded-tl-xl"></div>
                <div className="absolute top-6 right-6 w-8 h-8 border-r-2 border-t-2 border-blue-600 rounded-tr-xl"></div>
                <div className="absolute bottom-6 left-6 w-8 h-8 border-l-2 border-b-2 border-blue-600 rounded-bl-xl"></div>
                <div className="absolute bottom-6 right-6 w-8 h-8 border-r-2 border-b-2 border-adinos-green rounded-br-xl"></div>
              </div>
            </div>
            
            {/* Redesigned Content Section */}
            <div className="max-w-6xl mx-auto mb-16">
              {/* Main Philosophy - Hero Style */}
              <div className="text-center mb-16">
                <div className="max-w-4xl mx-auto">
                  <blockquote className="text-2xl md:text-3xl font-light text-gray-800 leading-relaxed italic mb-8">
                    "At Adinos, responsibility is not something we speak about — <br />
                    <span className="font-medium text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text">it's something we live quietly every day.</span>"
                  </blockquote>
                  
                  <div className="w-24 h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 mx-auto mb-8 rounded-full"></div>
                  
                  <p className="text-xl text-gray-600 leading-relaxed">
                    Through Jeevanam, we remind ourselves that business is not only about progress, but about humanity.
                  </p>
                </div>
              </div>

              {/* Our Promise - Redesigned with Multiple Focus Areas */}
              <div className="relative mb-16">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-100/50 via-purple-100/30 to-pink-100/50 rounded-3xl blur-xl"></div>
                <div className="relative bg-white/80 backdrop-blur-sm border border-gray-200 rounded-3xl p-8 md:p-12 shadow-xl">
                  <div className="text-center mb-12">
                    <div className="flex items-center justify-center mb-8">
                      <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-lg">
                        <Heart className="w-10 h-10 text-white" />
                      </div>
                    </div>
                    
                    <h3 className="text-2xl md:text-3xl font-bold mb-6">
                      <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
                        Our Promise to Humanity
                      </span>
                    </h3>
                    
                    <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto mb-12">
                      Jeevanam is our commitment to being present where presence matters most. Through quiet action and unwavering compassion, we stand as guardians of life in all its forms.
                    </p>
                  </div>

                  {/* Promise Areas Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Human Compassion */}
                    <div className="group text-center p-6 rounded-2xl bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-100 hover:border-rose-200 transition-all duration-300 hover:shadow-lg">
                      <div className="w-12 h-12 bg-gradient-to-r from-rose-400 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="font-bold text-gray-900 mb-2">Human Care</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        Standing beside people in moments of hardship and vulnerability
                      </p>
                    </div>

                    {/* Animal Welfare */}
                    <div className="group text-center p-6 rounded-2xl bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-100 hover:border-emerald-200 transition-all duration-300 hover:shadow-lg">
                      <div className="w-12 h-12 bg-gradient-to-r from-emerald-400 to-green-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <Heart className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="font-bold text-gray-900 mb-2">Animal Welfare</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        Staying close to animals in distress and providing sanctuary
                      </p>
                    </div>

                    {/* Environmental Stewardship */}
                    <div className="group text-center p-6 rounded-2xl bg-gradient-to-br from-teal-50 to-cyan-50 border border-teal-100 hover:border-teal-200 transition-all duration-300 hover:shadow-lg">
                      <div className="w-12 h-12 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <Leaf className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="font-bold text-gray-900 mb-2">Earth Care</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        Nurturing green spaces that give life back to our planet
                      </p>
                    </div>

                    {/* Legacy & Memory */}
                    <div className="group text-center p-6 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100 hover:border-indigo-200 transition-all duration-300 hover:shadow-lg">
                      <div className="w-12 h-12 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <Lightbulb className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="font-bold text-gray-900 mb-2">Dignified Memory</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        Honoring those who leave this world with compassionate remembrance
                      </p>
                    </div>
                  </div>

                  {/* Bottom Quote */}
                  <div className="text-center mt-12 pt-8 border-t border-gray-200">
                    <p className="text-lg font-medium text-gray-700 italic">
                      "Every act of kindness creates ripples that extend far beyond what we can see."
                    </p>
                  </div>
                </div>
              </div>

              {/* Impact Areas - Modern Grid */}
              <div className="text-center mb-12">
                <h3 className="text-2xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Where We Make a Difference
                  </span>
                </h3>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Every action we take through Jeevanam reflects our commitment to compassionate service and environmental stewardship.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Community Care */}
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-indigo-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative bg-white border border-blue-100 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:border-blue-200">
                    <div className="flex flex-col items-center text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <Users className="w-8 h-8 text-white" />
                      </div>
                      
                      <h4 className="text-xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                          Community & Environmental Care
                        </span>
                      </h4>
                      
                      <p className="text-gray-600 leading-relaxed">
                        Standing beside people in moments of hardship, nurturing green spaces that give life back to the earth, 
                        and providing compassionate care where it's needed most.
                      </p>
                      
                      <div className="mt-6 w-full h-1 bg-gradient-to-r from-blue-200 to-indigo-200 rounded-full">
                        <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full w-0 group-hover:w-full transition-all duration-1000"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dignified Service */}
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-green-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative bg-white border border-emerald-100 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:border-emerald-200">
                    <div className="flex flex-col items-center text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <Leaf className="w-8 h-8 text-white" />
                      </div>
                      
                      <h4 className="text-xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                          Dignified Service
                        </span>
                      </h4>
                      
                      <p className="text-gray-600 leading-relaxed">
                        Honouring those who need support, ensuring dignity in every interaction, and remembering 
                        those who leave this world with no one else to remember them.
                      </p>
                      
                      <div className="mt-6 w-full h-1 bg-gradient-to-r from-emerald-200 to-green-200 rounded-full">
                        <div className="h-full bg-gradient-to-r from-emerald-500 to-green-600 rounded-full w-0 group-hover:w-full transition-all duration-1000"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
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
                    <Lightbulb className="relative w-16 h-16 mx-auto text-adinos-green animate-bounce" />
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
