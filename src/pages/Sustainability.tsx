import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Recycle, Droplets, Heart, CheckCircle2, Gift, FileText, Truck, Sparkles, Leaf, Zap, Globe, Shield, Target, Trash, ArrowRight, Users, TreePine, Flower2 } from 'lucide-react';
const Sustainability = () => {
  const [isVisible, setIsVisible] = useState({
    mission: false,
    reloop: false,
    packaging: false,
    baseOil: false,
    jeevanam: false
  });
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.target.id && entry.target.id in isVisible) {
          setIsVisible(prev => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting
          }));
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    });
    setTimeout(() => {
      const sections = document.querySelectorAll('[data-animate]');
      sections.forEach(section => observer.observe(section));
    }, 100);
    return () => observer.disconnect();
  }, []);
  const missionGoals = [{
    image: "/lovable-uploads/c5b04c5e-9945-48a9-8457-82201cff6e71.png",
    title: "Energy & Climate",
    description: "Reduce energy consumption and greenhouse gas emissions through cleaner processes and renewable energy adoption.",
    gradient: "from-yellow-500 to-orange-600"
  }, {
    image: "/lovable-uploads/8bba7fc5-f61e-4539-a303-629067a39715.png",
    title: "Circular Packaging & Oil Recovery",
    description: "Reuse and recycle industrial drums, containers, and base oils to minimize waste and conserve resources.",
    gradient: "from-green-500 to-emerald-600"
  }, {
    image: "/lovable-uploads/885d4ffe-8345-4014-82ee-8c606c9c0da0.png",
    title: "Water",
    description: "Lower water consumption through recycling, reuse, and efficient process design.",
    gradient: "from-blue-500 to-cyan-600"
  }, {
    image: "/lovable-uploads/df99bbe9-5a11-4aef-a9d0-d6e27b30bb11.png",
    title: "Waste",
    description: "Minimize waste generation by maximizing recycling, reusing materials, and moving toward zero-waste operations.",
    gradient: "from-purple-500 to-violet-600"
  }, {
    image: "/lovable-uploads/3ab874ec-b863-4b77-9863-be9e2e5a2c8a.png",
    title: "Green Supply Chain",
    description: "Implement eco-friendly sourcing, packaging, and transportation practices to reduce environmental impact.",
    gradient: "from-teal-500 to-green-600"
  }];
  const reloopCircularFeatures = [{
    icon: Gift,
    title: 'Earn While You Return',
    description: 'Savings and credits for responsible reuse.'
  }, {
    icon: FileText,
    title: 'Certified Circular Partner',
    description: 'Recognition for your commitment to sustainability.'
  }, {
    icon: CheckCircle2,
    title: 'Track Your Impact',
    description: 'Transparent insights into your returned containers and carbon footprint reduction.'
  }, {
    icon: Truck,
    title: 'Smart Reverse Logistics',
    description: 'Streamlined pickups that reduce your effort and environmental impact.'
  }, {
    icon: Sparkles,
    title: 'Cleaned. Checked. Ready for Reuse',
    description: 'Safe, compliant packaging prepared for its next lifecycle.'
  }];
  return (
    <div className="min-h-screen overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-green-400/10 to-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{
        animationDelay: '0s'
      }}></div>
        <div className="absolute top-96 right-20 w-96 h-96 bg-gradient-to-r from-green-400/10 to-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{
        animationDelay: '2s'
      }}></div>
        <div className="absolute bottom-32 left-1/3 w-64 h-64 bg-gradient-to-r from-emerald-400/10 to-teal-500/10 rounded-full blur-3xl animate-pulse" style={{
        animationDelay: '4s'
      }}></div>
      </div>

      {/* Hero Section */}
      <section className="relative h-[95vh]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/7e832e35-499d-4021-9b7d-96d7e87dbae7.png"
            alt="Sustainability and environmental protection"
            className="w-full h-full object-cover"
          />
          {/* Gradient overlay for text readability - no color cast */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-transparent"></div>
        </div>
        
        {/* Content with Professional Text Background */}
        <div className="relative h-full flex items-center z-10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl">
              <div className="mb-8">
                {/* Enhanced Text Container with Maximum Transparency - Mobile Optimized */}
                <div className="bg-black/8 backdrop-blur-md rounded-xl p-4 sm:p-6 lg:p-8 border border-white/20 max-w-sm sm:max-w-xl shadow-2xl">
                  <div className="inline-flex items-center gap-2 bg-black/15 backdrop-blur-sm px-2 sm:px-3 py-1 sm:py-1.5 rounded-full border border-white/30 mb-3 sm:mb-4">
                    <Leaf className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                    <span className="text-xs font-semibold text-white">Sustainability</span>
                  </div>
                  
                  <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold mb-2 sm:mb-3 leading-tight text-white" style={{ textShadow: '3px 3px 6px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.5)' }}>
                    Progress with Purpose
                  </h1>
                  
                  <h2 className="text-sm sm:text-base md:text-lg lg:text-xl mb-3 sm:mb-4 text-white font-medium" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 15px rgba(0,0,0,0.4)' }}>
                    Advancing Industry, Honoring Earth
                  </h2>
                  
                  <p className="text-xs sm:text-sm md:text-base leading-relaxed mb-4 sm:mb-6 text-white font-medium" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 15px rgba(0,0,0,0.4)' }}>
                    At Adinos, we create lasting impact through sustainable fuel and chemical solutions, 
                    driving circularity and clean energy innovation.
                  </p>
                  
                  <Button 
                    onClick={() => document.getElementById('mission')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-adinos-green hover:bg-emerald-600 text-white px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl font-semibold shadow-lg text-sm"
                  >
                    Learn More <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission 2030 Section */}
      <section id="mission" data-animate className={`py-24 bg-gradient-to-br from-slate-50 via-white to-green-50/30 relative overflow-hidden transition-all duration-1000 transform ${isVisible.mission ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 via-transparent to-emerald-500/5"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-8">
              <Target className="w-10 h-10 text-green-600 mr-4 animate-pulse" />
              <h2 className="text-4xl md:text-5xl font-bold text-adinos-navy">
                Mission 2030 – Sustainability Goals
              </h2>
            </div>
          </div>

          <div className="max-w-6xl mx-auto">
            {/* Top row - 3 cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {missionGoals.slice(0, 3).map((goal, index) => {
                const cardStyles = [
                  // Energy & Climate - Gradient with glow (rectangular)
                  {
                    container: "w-24 h-24 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-yellow-400/20 via-orange-400/30 to-yellow-600/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-2xl border-2 border-yellow-400/30 group-hover:shadow-yellow-400/50",
                    image: "w-16 h-16 object-contain filter drop-shadow-lg"
                  },
                  // Circular Packaging - Rotating border effect
                  {
                    container: "w-24 h-24 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-emerald-400/20 via-green-400/30 to-emerald-600/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-2xl border-2 border-emerald-400/40 group-hover:shadow-emerald-400/50 relative before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-r before:from-emerald-400 before:to-green-400 before:opacity-0 group-hover:before:opacity-20 before:transition-opacity before:duration-500",
                    image: "w-16 h-16 object-contain filter drop-shadow-lg relative z-10"
                  },
                  // Water - Clean styling without blue hue
                  {
                    container: "w-24 h-24 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-teal-400/20 via-cyan-400/30 to-teal-600/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-2xl border-2 border-teal-400/30 group-hover:shadow-teal-400/50 relative overflow-hidden before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-r before:from-transparent before:via-teal-300/30 before:to-transparent before:scale-0 group-hover:before:scale-150 before:transition-transform before:duration-700",
                    image: "w-16 h-16 object-contain filter drop-shadow-lg relative z-10"
                  }
                ];
                
                return (
                  <Card key={index} className={`group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg overflow-hidden animate-fade-in hover:scale-105 bg-gradient-to-br from-white via-gray-50/80 to-white`} style={{
                    animationDelay: `${index * 0.2}s`
                  }}>
                    <CardContent className="p-6 text-center h-full">
                      <div className={cardStyles[index].container}>
                        <img 
                          src={goal.image} 
                          alt={goal.title} 
                          className={cardStyles[index].image}
                        />
                      </div>
                      <h3 className="text-lg font-bold text-adinos-navy mb-3 group-hover:text-green-600 transition-colors">
                        {goal.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed text-sm">
                        {goal.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            
            {/* Bottom row - 2 cards centered */}
            <div className="flex justify-center">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
                {missionGoals.slice(3, 5).map((goal, index) => {
                  const cardStyles = [
                    // Waste - Hexagonal with pulse
                    {
                      container: "w-24 h-24 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-400/20 via-violet-400/30 to-purple-600/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-2xl border-2 border-purple-400/30 group-hover:shadow-purple-400/50 relative before:absolute before:inset-2 before:rounded-xl before:bg-gradient-to-br before:from-purple-300/20 before:to-violet-300/20 before:animate-pulse",
                      image: "w-16 h-16 object-contain filter drop-shadow-lg relative z-10"
                    },
                    // Green Supply Chain - Organic shape with shadow
                    {
                      container: "w-24 h-24 mx-auto mb-4 rounded-3xl bg-gradient-to-br from-teal-400/20 via-green-400/30 to-teal-600/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-2xl border-2 border-teal-400/30 group-hover:shadow-teal-400/50 transform group-hover:rotate-2",
                      image: "w-16 h-16 object-contain filter drop-shadow-xl relative z-10 group-hover:rotate-[-2deg] transition-transform duration-500"
                    }
                  ];
                  
                  return (
                    <Card key={index + 3} className={`group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg overflow-hidden animate-fade-in hover:scale-105 bg-gradient-to-br from-white via-gray-50/80 to-white h-full`} style={{
                      animationDelay: `${(index + 3) * 0.2}s`
                    }}>
                      <CardContent className="p-6 text-center h-full flex flex-col">
                        <div className={cardStyles[index].container}>
                          <img 
                            src={goal.image} 
                            alt={goal.title} 
                            className={cardStyles[index].image}
                          />
                        </div>
                        <h3 className="text-lg font-bold text-adinos-navy mb-3 group-hover:text-green-600 transition-colors">
                          {goal.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                          {goal.description}
                        </p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Adinos ReLoop Section - Improved Compact Design */}
      <section id="reloop" data-animate className={`py-16 bg-white transition-all duration-1000 transform ${isVisible.reloop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
        <div className="container mx-auto px-4">
          
          {/* Header Section - Centered and Compact */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 bg-adinos-green/10 px-6 py-3 rounded-full border border-adinos-green/20 mb-6">
              <Recycle className="w-6 h-6 text-adinos-green animate-spin-slow" />
              <span className="text-lg font-medium text-adinos-green">Circular Innovation</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-adinos-navy via-adinos-green to-emerald-600 bg-clip-text text-transparent">
                Adinos ReLoop — Circular Innovation in Motion
              </span>
            </h2>
            
            <div className="max-w-4xl mx-auto">
              <p className="text-xl text-gray-600 mb-6 font-light leading-relaxed">
                Sustainability is more than a promise; it's a guiding mindset.
              </p>
              
              {/* Compact Image Container - No Blue Hue */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl shadow-lg mb-6 inline-block">
                <img 
                  src="/lovable-uploads/e945a1bc-c70a-4d96-941e-74ea67afdccf.png" 
                  alt="ReLoop - Circular Innovation in Motion" 
                  className="w-64 h-40 object-contain mx-auto"
                />
              </div>
              
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Adinos ReLoop is our circular economy platform designed to minimize waste, regenerate resources, 
                and build a smarter, cleaner industrial future.
              </p>
              
              <div className="bg-gradient-to-r from-adinos-navy/5 to-adinos-green/5 p-5 rounded-2xl border border-adinos-green/20">
                <p className="text-xl font-semibold text-adinos-navy">
                  This vision unfolds through two transformative pillars:
                </p>
              </div>
            </div>
          </div>

          {/* PILLAR ONE - CIRCULAR PACKAGING */}
          <div className="mb-32">
            {/* Pillar Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-full mb-6 shadow-lg">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold text-lg">1</div>
                <span className="text-xl font-bold">FIRST PILLAR</span>
              </div>
              <h3 className="text-4xl md:text-5xl font-bold text-adinos-navy mb-4">
                Circular Packaging
              </h3>
              <p className="text-xl text-gray-600 font-light">Redefining Reuse</p>
            </div>

            {/* Pillar Content */}
            <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-green-50 p-8 md:p-12 rounded-3xl shadow-xl border border-green-100">
              {/* Main Content */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
                <div className="order-2 lg:order-1">
                  <div className="relative">
                    <img 
                      src="/lovable-uploads/f1e60f2a-dbc8-44f4-8977-916eb51795ea.png"
                      alt="Modern manufacturing facility with automated packaging systems and industrial drums"
                      className="rounded-3xl shadow-2xl w-full h-96 object-cover"
                    />
                    <div className="absolute -bottom-6 -right-6 bg-adinos-green text-white p-6 rounded-2xl shadow-xl">
                      <Recycle className="w-8 h-8 mb-2" />
                      <p className="font-semibold text-sm">Circular Packaging</p>
                    </div>
                  </div>
                </div>
                <div className="order-1 lg:order-2">
                  <div className="space-y-6">
                    <p className="text-lg text-gray-700 leading-relaxed">
                      We recover, clean, inspect, and restore used MS and HDPE drums and IBCs from our customers 
                      to the highest safety and compliance standards.
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      This simple yet powerful act diverts waste from landfills, reduces demand for virgin materials, 
                      and rewards customers who join us on this sustainable journey.
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-3 h-3 bg-adinos-green rounded-full"></div>
                      <span className="text-adinos-green font-semibold text-lg">Earn While You Return</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Manufacturing Process Showcase */}
              <div className="border-t border-green-200 pt-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div>
                    <div className="space-y-6">
                      <h4 className="text-3xl font-bold text-adinos-navy">Smart Manufacturing Process</h4>
                      <p className="text-lg text-gray-700 leading-relaxed">
                        Our state-of-the-art facilities utilize advanced automation and quality control systems 
                        to ensure every container meets the highest standards for reuse.
                      </p>
                      <p className="text-lg text-gray-700 leading-relaxed">
                        From collection to certification, every step is designed for maximum efficiency 
                        and environmental impact reduction.
                      </p>
                      <div className="flex items-center gap-4">
                        <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                        <span className="text-blue-600 font-semibold text-lg">Cleaned. Checked. Ready for Reuse.</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="relative">
                      <img 
                        src="/lovable-uploads/4ba3720e-3fc2-4720-a40d-6a4120b56253.png"
                        alt="Industrial warehouse with workers handling blue containers and drums in organized storage system"
                        className="rounded-3xl shadow-2xl w-full h-96 object-cover"
                      />
                      <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-6 rounded-2xl shadow-xl">
                        <Shield className="w-8 h-8 mb-2" />
                        <p className="font-semibold text-sm">Quality Assured</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PILLAR TWO - BASE OIL RECOVERY */}
          <div className="mb-20">
            {/* Pillar Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-4 bg-gradient-to-r from-orange-600 to-amber-600 text-white px-8 py-4 rounded-full mb-6 shadow-lg">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold text-lg">2</div>
                <span className="text-xl font-bold">SECOND PILLAR</span>
              </div>
              <h3 className="text-4xl md:text-5xl font-bold text-adinos-navy mb-4">
                Base Oil Recovery
              </h3>
              <p className="text-xl text-gray-600 font-light">Liquid Gold Reclaimed</p>
            </div>

            {/* Pillar Content */}
            <div className="bg-gradient-to-br from-orange-50 via-amber-50 to-orange-50 p-8 md:p-12 rounded-3xl shadow-xl border border-orange-100">
              {/* Main Content */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
                <div className="order-2 lg:order-1">
                  <div className="relative">
                    <img 
                      src="/lovable-uploads/44496855-14d3-4c76-832b-f24fa0a88667.png"
                      alt="Advanced sustainability processing facility showing waste oil input and premium base oil output"
                      className="rounded-3xl shadow-2xl w-full h-96 object-cover"
                    />
                    <div className="absolute -bottom-6 -right-6 bg-orange-600 text-white p-6 rounded-2xl shadow-xl">
                      <Droplets className="w-8 h-8 mb-2" />
                      <p className="font-semibold text-sm">Liquid Gold</p>
                    </div>
                  </div>
                </div>
                <div className="order-1 lg:order-2">
                  <div className="space-y-6">
                    <p className="text-lg text-gray-700 leading-relaxed">
                      Used base oils don't have to end their story in the ground. Through our advanced 
                      recovery processes, we transform waste into valuable, high-quality products.
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      Every liter reclaimed is a victory for efficiency, resource conservation, 
                      and environmental stewardship.
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-3 h-3 bg-orange-600 rounded-full"></div>
                      <span className="text-orange-600 font-semibold text-lg">Premium Base Oil Output</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Closed-Loop Process Highlight */}
              <div className="border-t border-orange-200 pt-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div>
                    <div className="space-y-6">
                      <h4 className="text-3xl font-bold text-adinos-navy">Closed-Loop Re-Refining Process</h4>
                      <p className="text-lg text-gray-700 leading-relaxed">
                        Our sophisticated closed-loop system ensures maximum resource recovery while maintaining 
                        the highest quality standards throughout the entire process.
                      </p>
                      <p className="text-lg text-gray-700 leading-relaxed">
                        From used base oil input through distillation, hydrotreating, to premium base oil output - 
                        every step is optimized for sustainability and quality.
                      </p>
                      <div className="flex items-center gap-4">
                        <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                        <span className="text-purple-600 font-semibold text-lg">Track Your Impact</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="relative">
                      <img 
                        src="/lovable-uploads/bc04ff34-26c8-4d1a-8b7b-ec0a6c0f0c0f.png"
                        alt="Closed-loop re-refining process diagram showing industrial facility with advanced processing equipment"
                        className="rounded-3xl shadow-2xl w-full h-96 object-cover object-center"
                      />
                      <div className="absolute -bottom-6 -left-6 bg-purple-600 text-white p-6 rounded-2xl shadow-xl">
                        <Globe className="w-8 h-8 mb-2" />
                        <p className="font-semibold text-sm">Closed Loop</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Impact Statement - Compact Version - No Blue Hue */}
          <div className="bg-gradient-to-br from-adinos-navy via-slate-800 to-adinos-navy text-white p-6 rounded-2xl shadow-xl">
            <div className="max-w-3xl mx-auto text-center">
              <div className="mb-4">
                <div className="w-14 h-14 bg-gradient-to-r from-adinos-green to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Together, We Close the Loop</h3>
              </div>
              
              <p className="text-lg text-green-200 leading-relaxed mb-4">
                Every container returned, every liter reclaimed, every partnership forged moves us closer to 
                an economy where waste becomes resource, and resource becomes opportunity.
              </p>
              
              <p className="text-base text-gray-300 leading-relaxed mb-6">
                Join us in redefining what it means to create lasting value — for your business, 
                your industry, and our shared planet.
              </p>

              <Button 
                size="default" 
                className="bg-adinos-green hover:bg-emerald-600 text-white px-6 py-2 rounded-full transition-all duration-300 hover:scale-105"
              >
                Join Our Circular Program
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Jeevanam Section */}
      <section id="jeevanam" data-animate className={`py-20 bg-gradient-to-br from-amber-50 to-orange-50 transition-all duration-1000 transform ${isVisible.jeevanam ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
        <div className="container mx-auto px-4">
          
          {/* Header Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-amber-500/10 px-6 py-3 rounded-full border border-amber-500/20 mb-8">
              <Users className="w-6 h-6 text-amber-600" />
              <span className="text-lg font-medium text-amber-700">Compassion in Action</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-adinos-navy via-amber-600 to-orange-600 bg-clip-text text-transparent">
                Jeevanam — Life with Dignity
              </span>
            </h2>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light">
              At Adinos, responsibility goes beyond sustainability — it begins with humanity.
            </p>
          </div>

          {/* Main Content - Alternating Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <img 
                    src="/lovable-uploads/8aec4179-9095-48b3-aebd-265a43605f7b.png"
                    alt="Jeevanam - Caring for animals in need"
                    className="rounded-2xl shadow-xl w-full h-40 object-cover"
                  />
                  <img 
                    src="/lovable-uploads/e496009a-91af-45e8-8c9e-ae68bbc93997.png"
                    alt="Jeevanam - Supporting elderly community members"
                    className="rounded-2xl shadow-xl w-full h-40 object-cover"
                  />
                  <img 
                    src="/lovable-uploads/2afeb08e-5502-41c7-8619-8c8c4060f0c8.png"
                    alt="Jeevanam - Compassionate care for animals"
                    className="rounded-2xl shadow-xl w-full h-40 object-cover"
                  />
                  <img 
                    src="/lovable-uploads/f8567bec-b51b-42fd-bf21-ef7ef83e6b60.png"
                    alt="Jeevanam - Food distribution and community service"
                    className="rounded-2xl shadow-xl w-full h-40 object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-amber-600 text-white p-6 rounded-2xl shadow-xl">
                  <Users className="w-8 h-8 mb-2" />
                  <p className="font-semibold text-sm">Life with Dignity</p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-3xl border border-amber-200">
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Jeevanam, our CSR initiative, embodies our unwavering dedication to uplifting those who are unseen, unheard, and vulnerable.
                </p>
                <p className="text-lg text-gray-700 mb-8 leading-relaxed font-medium">
                  We stand beside them with genuine compassion — providing warm meals, rescuing animals in distress, 
                  planting hope in barren earth, and ensuring dignified farewells for forgotten souls.
                </p>
                
                <div className="bg-white/70 p-6 rounded-2xl">
                  <p className="text-xl font-semibold text-amber-700 mb-4">Why It Matters</p>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    True progress isn't just measured in profits or products — it's measured in how kindly we care for one another. 
                    Jeevanam is more than an initiative; it's a reminder that compassion remains the most powerful force.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action - Expanded Design */}
      <section className="py-24 md:py-32 bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/10 to-emerald-600/10"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-repeat" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              
              {/* Left Side - Full Image */}
              <div className="relative order-2 lg:order-1">
                <div className="relative group">
                  {/* Floating background effects */}
                  <div className="absolute -inset-8 bg-gradient-to-r from-green-400/10 to-emerald-400/10 rounded-3xl blur-2xl opacity-70 group-hover:opacity-100 transition-all duration-700"></div>
                  <div className="absolute -inset-4 bg-gradient-to-r from-emerald-400/20 to-teal-400/20 rounded-2xl blur-xl opacity-50 group-hover:opacity-80 transition-all duration-500"></div>
                  
                  {/* Main image - full size, not circular */}
                  <img 
                    src="/lovable-uploads/e03b5260-71c2-47de-b714-4942f4e9e3c2.png" 
                    alt="Hands holding Earth - building a sustainable future together" 
                    className="relative w-full h-96 md:h-[500px] object-cover rounded-2xl shadow-2xl group-hover:scale-105 transition-all duration-700 border border-white/10" 
                  />
                  
                  {/* Floating icons around the image */}
                  <div className="absolute top-8 right-8 w-12 h-12 bg-green-500/20 backdrop-blur-sm rounded-full flex items-center justify-center animate-bounce border border-green-400/30">
                    <Leaf className="w-6 h-6 text-green-300" />
                  </div>
                  <div className="absolute bottom-8 left-8 w-12 h-12 bg-emerald-500/20 backdrop-blur-sm rounded-full flex items-center justify-center animate-bounce border border-emerald-400/30" style={{animationDelay: '1s'}}>
                    <Globe className="w-6 h-6 text-emerald-300" />
                  </div>
                  <div className="absolute top-20 left-12 w-10 h-10 bg-teal-500/20 backdrop-blur-sm rounded-full flex items-center justify-center animate-bounce border border-teal-400/30" style={{animationDelay: '2s'}}>
                    <Recycle className="w-5 h-5 text-teal-300" />
                  </div>
                </div>
              </div>
              
              {/* Right Side - Enhanced Content */}
              <div className="order-1 lg:order-2 text-center lg:text-left">
                <div className="mb-6">
                  <span className="inline-block px-4 py-2 bg-green-500/20 backdrop-blur-sm rounded-full text-green-300 text-sm font-medium border border-green-400/30 mb-6">
                    Our Commitment
                  </span>
                </div>
                
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 bg-gradient-to-r from-white via-green-200 to-emerald-300 bg-clip-text text-transparent leading-tight">
                  Join Us in Building a Sustainable Future
                </h2>
                
                <p className="text-xl md:text-2xl text-green-100 leading-relaxed mb-8 max-w-2xl lg:max-w-none">
                  Together, we can create a world where industry thrives in harmony with nature, 
                  and where every action contributes to a cleaner, more compassionate tomorrow.
                </p>
                
                <p className="text-lg text-green-200/80 leading-relaxed mb-10 max-w-2xl lg:max-w-none">
                  Your partnership with us means joining a movement that prioritizes environmental stewardship, 
                  social responsibility, and sustainable innovation at every step of our journey.
                </p>
                
                {/* Call to action buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <button className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border border-green-400/30">
                    Partner With Us
                  </button>
                  <button className="px-8 py-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 hover:border-white/40 transition-all duration-300">
                    Learn More
                  </button>
                </div>
              </div>
              
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sustainability;