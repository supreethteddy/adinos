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
  return <div className="min-h-screen overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-green-400/10 to-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{
        animationDelay: '0s'
      }}></div>
        <div className="absolute top-96 right-20 w-96 h-96 bg-gradient-to-r from-blue-400/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{
        animationDelay: '2s'
      }}></div>
        <div className="absolute bottom-32 left-1/3 w-64 h-64 bg-gradient-to-r from-emerald-400/10 to-teal-500/10 rounded-full blur-3xl animate-pulse" style={{
        animationDelay: '4s'
      }}></div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/7e832e35-499d-4021-9b7d-96d7e87dbae7.png"
            alt="Sustainability and environmental protection"
            className="w-full h-full object-cover brightness-110 contrast-105"
          />
          {/* Gradient overlay for text readability - lighter for better image visibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-adinos-navy/70 via-adinos-navy/40 to-transparent"></div>
        </div>
        
        {/* Content with Professional Text Background */}
        <div className="relative h-screen flex items-center z-10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl">
              <div className="mb-8">
                {/* Compact Transparent Text Container */}
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 lg:p-8 border border-white/10 max-w-xl">
                  <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20 mb-4">
                    <Leaf className="w-4 h-4 text-white" />
                    <span className="text-xs font-semibold text-white">Sustainability</span>
                  </div>
                  
                  <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 leading-tight">
                    <span className="bg-gradient-to-r from-white via-adinos-green to-cyan-400 bg-clip-text text-transparent drop-shadow-2xl">
                      Progress with Purpose
                    </span>
                  </h1>
                  
                  <h2 className="text-base md:text-lg lg:text-xl mb-4 text-white font-medium drop-shadow-lg">
                    Advancing Industry, Honoring Earth
                  </h2>
                  
                  <p className="text-sm md:text-base leading-relaxed mb-6 text-white font-medium drop-shadow-2xl" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.8), 0 0 20px rgba(255,255,255,0.3)' }}>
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {missionGoals.slice(0, 3).map((goal, index) => {
                const cardStyles = [
                  // Energy & Climate - Gradient with glow (rectangular)
                  {
                    container: "w-32 h-32 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-yellow-400/20 via-orange-400/30 to-yellow-600/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-2xl border-2 border-yellow-400/30 group-hover:shadow-yellow-400/50",
                    image: "w-20 h-20 object-contain filter drop-shadow-lg"
                  },
                  // Circular Packaging - Rotating border effect
                  {
                    container: "w-32 h-32 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-emerald-400/20 via-green-400/30 to-emerald-600/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-2xl border-2 border-emerald-400/40 group-hover:shadow-emerald-400/50 relative before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-r before:from-emerald-400 before:to-green-400 before:opacity-0 group-hover:before:opacity-20 before:transition-opacity before:duration-500",
                    image: "w-20 h-20 object-contain filter drop-shadow-lg relative z-10"
                  },
                  // Water - Ripple effect (rectangular)
                  {
                    container: "w-32 h-32 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-400/20 via-cyan-400/30 to-blue-600/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-2xl border-2 border-blue-400/30 group-hover:shadow-blue-400/50 relative overflow-hidden before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-r before:from-transparent before:via-blue-300/30 before:to-transparent before:scale-0 group-hover:before:scale-150 before:transition-transform before:duration-700",
                    image: "w-20 h-20 object-contain filter drop-shadow-lg relative z-10"
                  }
                ];
                
                return (
                  <Card key={index} className={`group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg overflow-hidden animate-fade-in hover:scale-105 bg-gradient-to-br from-white via-gray-50/80 to-white`} style={{
                    animationDelay: `${index * 0.2}s`
                  }}>
                    <CardContent className="p-8 text-center h-full">
                      <div className={cardStyles[index].container}>
                        <img 
                          src={goal.image} 
                          alt={goal.title} 
                          className={cardStyles[index].image}
                        />
                      </div>
                      <h3 className="text-xl font-bold text-adinos-navy mb-4 group-hover:text-green-600 transition-colors">
                        {goal.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {goal.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            
            {/* Bottom row - 2 cards centered */}
            <div className="flex justify-center">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl">
                {missionGoals.slice(3, 5).map((goal, index) => {
                  const cardStyles = [
                    // Waste - Hexagonal with pulse
                    {
                      container: "w-32 h-32 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-400/20 via-violet-400/30 to-purple-600/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-2xl border-2 border-purple-400/30 group-hover:shadow-purple-400/50 relative before:absolute before:inset-2 before:rounded-xl before:bg-gradient-to-br before:from-purple-300/20 before:to-violet-300/20 before:animate-pulse",
                      image: "w-20 h-20 object-contain filter drop-shadow-lg relative z-10"
                    },
                    // Green Supply Chain - Organic shape with shadow
                    {
                      container: "w-32 h-32 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-teal-400/20 via-green-400/30 to-teal-600/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-2xl border-2 border-teal-400/30 group-hover:shadow-teal-400/50 transform group-hover:rotate-2",
                      image: "w-20 h-20 object-contain filter drop-shadow-xl relative z-10 group-hover:rotate-[-2deg] transition-transform duration-500"
                    }
                  ];
                  
                  return (
                    <Card key={index + 3} className={`group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg overflow-hidden animate-fade-in hover:scale-105 bg-gradient-to-br from-white via-gray-50/80 to-white`} style={{
                      animationDelay: `${(index + 3) * 0.2}s`
                    }}>
                      <CardContent className="p-8 text-center h-full">
                        <div className={cardStyles[index].container}>
                          <img 
                            src={goal.image} 
                            alt={goal.title} 
                            className={cardStyles[index].image}
                          />
                        </div>
                        <h3 className="text-xl font-bold text-adinos-navy mb-4 group-hover:text-green-600 transition-colors">
                          {goal.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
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

      {/* Adinos ReLoop Section */}
      <section id="reloop" data-animate className={`py-24 bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 text-white relative overflow-hidden transition-all duration-1000 transform ${isVisible.reloop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 via-transparent to-emerald-600/20"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            {/* Header Section with Logo */}
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 mb-8">
                <Recycle className="w-6 h-6 text-green-400 animate-spin-slow" />
                <span className="text-lg font-medium text-green-300">Circular Innovation</span>
              </div>
              
              {/* Title with Logo */}
              <div className="flex flex-col lg:flex-row items-center justify-center gap-8 mb-8">
                <div className="lg:flex-1 text-center lg:text-right">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                    <span className="bg-gradient-to-r from-white to-green-300 bg-clip-text text-transparent">
                      ♻️ Adinos ReLoop —
                      <br />
                      Circular Innovation in Motion
                    </span>
                  </h2>
                </div>
                
                {/* ReLoop Logo */}
                <div className="flex-shrink-0">
                  <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 hover:scale-105">
                    <img src="/lovable-uploads/4fb5fe05-b8c1-447a-9af9-aac60bb32665.png" alt="ReLoop Platform Logo" className="w-64 h-40 object-contain opacity-95 hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>
              </div>
              
              <p className="text-xl md:text-2xl text-green-200 mb-8 max-w-4xl mx-auto font-medium leading-relaxed">
                Sustainability is more than a promise; it's a guiding mindset.
              </p>
              
              <p className="text-lg text-green-100 leading-relaxed max-w-5xl mx-auto mb-12">
                Adinos ReLoop is our circular economy platform designed to minimize waste, regenerate resources, 
                and build a smarter, cleaner industrial future.
                <br />
                <span className="font-bold">This vision unfolds through two transformative pillars:</span>
              </p>
            </div>

            {/* Section 1: Circular Packaging */}
            <div className="mb-20">
              <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 overflow-hidden">
                <CardContent className="p-8 lg:p-12">
                  <div className="text-center mb-12">
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">  Circular Packaging — Redefining Reuse</h3>
                    <div className="max-w-4xl mx-auto">
                      <p className="text-lg text-green-100 leading-relaxed mb-6">
                        We recover, clean, inspect, and restore used MS and HDPE drums and IBCs from our customers 
                        to the highest safety and compliance standards.
                      </p>
                      <p className="text-lg text-green-200 font-medium leading-relaxed">
                        This simple yet powerful act diverts waste from landfills, reduces demand for virgin materials, 
                        and rewards customers who join us on this sustainable journey.
                      </p>
                    </div>
                  </div>

                  {/* Value Cards */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-white text-center mb-8">How ReLoop Creates Value:</h4>
                    {/* Top row - 3 cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                      <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                        <CardContent className="p-6 text-center">
                          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center">
                            <Gift className="w-8 h-8 text-white" />
                          </div>
                          <h5 className="text-xl font-bold text-white mb-3">🔁 Earn While You Return</h5>
                          <p className="text-green-200">Savings and credits for responsible reuse.</p>
                        </CardContent>
                      </Card>

                      <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                        <CardContent className="p-6 text-center">
                          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center">
                            <FileText className="w-8 h-8 text-white" />
                          </div>
                          <h5 className="text-xl font-bold text-white mb-3">📜 Certified Circular Partner</h5>
                          <p className="text-green-200">Recognition for your commitment to sustainability.</p>
                        </CardContent>
                      </Card>

                      <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                        <CardContent className="p-6 text-center">
                          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 flex items-center justify-center">
                            <Leaf className="w-8 h-8 text-white" />
                          </div>
                          <h5 className="text-xl font-bold text-white mb-3">🌱 Track Your Impact</h5>
                          <p className="text-green-200">Transparent insights into your returned containers and carbon footprint reduction.</p>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Bottom row - 2 cards centered */}
                    <div className="flex justify-center">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
                        <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                          <CardContent className="p-6 text-center">
                            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-400 to-cyan-500 flex items-center justify-center">
                              <Truck className="w-8 h-8 text-white" />
                            </div>
                            <h5 className="text-xl font-bold text-white mb-3">🚛 Smart Reverse Logistics</h5>
                            <p className="text-green-200">Streamlined pickups that reduce your effort and environmental impact.</p>
                          </CardContent>
                        </Card>

                        <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                          <CardContent className="p-6 text-center">
                            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center">
                              <Sparkles className="w-8 h-8 text-white" />
                            </div>
                            <h5 className="text-xl font-bold text-white mb-3">✨ Cleaned. Checked. Ready for Reuse</h5>
                            <p className="text-green-200">Safe, compliant packaging prepared for its next lifecycle.</p>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Section 2: Base Oil Recovery & Regeneration */}
            <div className="mb-12">
              <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 overflow-hidden">
                <CardContent className="p-8 lg:p-12">
                  <div className="text-center mb-12">
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">  Base Oil Recovery & Regeneration — Closing the Loop</h3>
                    <div className="max-w-4xl mx-auto">
                      <p className="text-lg text-blue-100 leading-relaxed mb-6">
                        Used base oils become valuable again through our advanced recovery and re-refining technologies. 
                        The outcome? Premium-quality base oils that reduce carbon emissions, conserve natural resources, 
                        and extend the life cycle of vital hydrocarbon materials.
                      </p>
                      <p className="text-lg text-blue-200 font-medium leading-relaxed">
                        Our closed-loop process transforms waste into opportunity — reducing reliance on virgin oil 
                        and making sustainability a strategic operational advantage.
                      </p>
                    </div>
                  </div>

                  {/* Sustainability Impact Cards */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-white text-center mb-8">Sustainability Impact</h4>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                      <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                        <CardContent className="p-6 text-center">
                          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-red-400 to-pink-500 flex items-center justify-center">
                            <Recycle className="w-8 h-8 text-white" />
                          </div>
                          <h5 className="text-xl font-bold text-white mb-3">♻️ Waste Reduction</h5>
                          <p className="text-blue-200">Transforming waste into valuable resources</p>
                        </CardContent>
                      </Card>

                      <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                        <CardContent className="p-6 text-center">
                          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center">
                            <Leaf className="w-8 h-8 text-white" />
                          </div>
                          <h5 className="text-xl font-bold text-white mb-3">🌱 Carbon Reduction</h5>
                          <p className="text-blue-200">Minimizing environmental footprint</p>
                        </CardContent>
                      </Card>

                      <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                        <CardContent className="p-6 text-center">
                          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-400 to-cyan-500 flex items-center justify-center">
                            <Droplets className="w-8 h-8 text-white" />
                          </div>
                          <h5 className="text-xl font-bold text-white mb-3">🔄 Resource Recovery</h5>
                          <p className="text-blue-200">Maximizing material lifecycle value</p>
                        </CardContent>
                      </Card>

                      <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                        <CardContent className="p-6 text-center">
                          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center">
                            <Zap className="w-8 h-8 text-white" />
                          </div>
                          <h5 className="text-xl font-bold text-white mb-3">⚡ Operational Advantage</h5>
                          <p className="text-blue-200">Strategic sustainability benefits</p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>


      {/* Why It Matters - ReLoop */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto text-center">
            <div className="flex items-center justify-center mb-8">
              <Globe className="w-12 h-12 text-emerald-600 mr-4 animate-pulse" />
              <h2 className="text-3xl md:text-4xl font-bold text-adinos-navy">
                Why It Matters
              </h2>
            </div>
            
            <div className="space-y-8">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-emerald-400/20 to-teal-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative p-8 rounded-xl bg-white/80 backdrop-blur-sm border border-emerald-200 group-hover:bg-white/90 transition-all duration-300">
                  <p className="text-2xl font-bold text-emerald-700 mb-4">
                    Every container reused. Every drop reclaimed.
                  </p>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Each action in our circular ecosystem drives down waste, lowers carbon impact, 
                    and moves us toward a regenerative future — where sustainability is synonymous with smart business.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Jeevanam Section */}
      <section id="jeevanam" data-animate className={`py-24 bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 relative overflow-hidden transition-all duration-1000 transform ${isVisible.jeevanam ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
        <div className="absolute inset-0 bg-gradient-to-r from-amber-400/5 via-transparent to-orange-400/5"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center mb-8">
                <div className="flex items-center gap-4">
                  <TreePine className="w-10 h-10 text-amber-600 animate-pulse" />
                  <Heart className="h-16 w-16 text-yellow-600 animate-pulse" style={{
                  animationDelay: '0.5s'
                }} />
                  <Flower2 className="w-10 h-10 text-orange-600 animate-pulse" style={{
                  animationDelay: '1s'
                }} />
                </div>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-adinos-navy mb-6">
                💛 Jeevanam — Compassion in Action, Life with Dignity
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto">
                At Adinos, responsibility goes beyond sustainability — it begins with humanity.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div className="space-y-8">
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400/20 to-amber-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6 rounded-xl bg-white/80 backdrop-blur-sm border border-yellow-200 group-hover:bg-white/90 transition-all duration-300">
                    <p className="text-lg text-gray-700 leading-relaxed">
                      Jeevanam, our CSR initiative, embodies our unwavering dedication to uplifting those who are unseen, unheard, and vulnerable.
                    </p>
                  </div>
                </div>
                
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-amber-400/20 to-orange-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6 rounded-xl bg-white/80 backdrop-blur-sm border border-amber-200 group-hover:bg-white/90 transition-all duration-300">
                    <p className="text-lg text-gray-700 leading-relaxed font-medium italic">
                      We stand beside them, not to fix, but to support with presence and care:
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="bg-gradient-to-br from-white/80 to-yellow-50/80 backdrop-blur-lg rounded-2xl p-8 border border-yellow-200/50 shadow-xl">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-amber-600 rounded-full flex items-center justify-center">
                        <Heart className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-gray-700">A warm meal for someone in need.</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full flex items-center justify-center">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-gray-700">A gentle rescue for an animal in distress.</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                        <TreePine className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-gray-700">A sapling planted in barren earth.</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-600 rounded-full flex items-center justify-center">
                        <Flower2 className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-gray-700">A dignified farewell for a forgotten soul.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center space-y-8">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-orange-400/20 to-red-400/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative p-8 rounded-xl bg-white/80 backdrop-blur-sm border border-orange-200 group-hover:bg-white/90 transition-all duration-300">
                  <p className="text-lg text-gray-700 leading-relaxed font-medium">
                    No fanfare. No spotlight. Just genuine compassion where it's needed most.
                  </p>
                </div>
              </div>
              
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-amber-700">
                  Why It Matters
                </h3>
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400/20 to-amber-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6 rounded-xl bg-white/80 backdrop-blur-sm border border-yellow-200 group-hover:bg-white/90 transition-all duration-300">
                    <p className="text-xl font-medium text-amber-700">
                      True progress isn't just measured in profits or products — it's measured in how kindly we care for one another.
                    </p>
                  </div>
                </div>
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-amber-400/20 to-orange-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6 rounded-xl bg-white/80 backdrop-blur-sm border border-amber-200 group-hover:bg-white/90 transition-all duration-300">
                    <p className="text-lg text-gray-700 leading-relaxed">Jeevanam is more than an initiative; it's a way of being.
 A reminder that even in an industrial world, compassion remains the most human and powerful force.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 via-transparent to-emerald-600/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-green-400/30 to-transparent animate-pulse"></div>
          <div className="absolute bottom-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent animate-pulse" style={{
          animationDelay: '1s'
        }}></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex items-center justify-center mb-8">
            <Leaf className="w-12 h-12 text-green-400 mr-4 animate-pulse" />
            <Globe className="w-16 h-16 text-emerald-400 animate-pulse" style={{
            animationDelay: '0.5s'
          }} />
            <Heart className="w-12 h-12 text-teal-400 ml-4 animate-pulse" style={{
            animationDelay: '1s'
          }} />
          </div>
          
          <div className="flex justify-center mb-8">
            <img src="/lovable-uploads/bf2887f2-1927-49ea-ab0c-b9548d64efc7.png" alt="Hands holding Earth - building a sustainable future together" className="w-48 h-48 md:w-64 md:h-64 object-cover rounded-full shadow-2xl hover:scale-105 transition-transform duration-300" />
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-white via-green-200 to-emerald-300 bg-clip-text text-transparent leading-snug md:leading-tight pb-1 inline-block">
            Join Us in Building a Sustainable Future
          </h2>
          <p className="text-xl mb-12 max-w-4xl mx-auto text-green-100 leading-relaxed">
            Together, we can create a world where industry thrives in harmony with nature, 
            and where every action contributes to a cleaner, more compassionate tomorrow.
          </p>
        </div>
      </section>
    </div>;
};
export default Sustainability;