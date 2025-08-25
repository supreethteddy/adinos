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
    icon: Zap,
    title: "Energy & Climate",
    description: "Reduce energy consumption and greenhouse gas emissions through cleaner processes and renewable energy adoption.",
    gradient: "from-yellow-500 to-orange-600"
  }, {
    icon: Recycle,
    title: "Circular Packaging & Oil Recovery",
    description: "Reuse and recycle industrial drums, containers, and base oils to minimize waste and conserve resources.",
    gradient: "from-green-500 to-emerald-600"
  }, {
    icon: Droplets,
    title: "Water",
    description: "Lower water consumption through recycling, reuse, and efficient process design.",
    gradient: "from-blue-500 to-cyan-600"
  }, {
    icon: Trash,
    title: "Waste",
    description: "Minimize waste generation by maximizing recycling, reusing materials, and moving toward zero-waste operations.",
    gradient: "from-purple-500 to-violet-600"
  }, {
    icon: Truck,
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
      <div className="fixed inset-0 z-0">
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
        <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 via-transparent to-emerald-600/20" />
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-85" style={{
        backgroundImage: 'url(/lovable-uploads/7e832e35-499d-4021-9b7d-96d7e87dbae7.png)'
      }}>
          <div className="absolute inset-0 bg-gradient-to-br from-green-900/80 via-emerald-900/75 to-teal-900/80"></div>
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-green-400/30 to-transparent animate-pulse"></div>
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent animate-pulse" style={{
          animationDelay: '1s'
        }}></div>
          <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-teal-400/25 to-transparent animate-pulse" style={{
          animationDelay: '2s'
        }}></div>
        </div>
        
        <div className="relative h-screen flex items-center z-10">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto text-center text-white">
            <div className="flex items-center justify-center mb-8">
              <Leaf className="w-12 h-12 text-green-400 mr-4 animate-pulse" />
              <div className="w-16 h-1 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse"></div>
              <Globe className="w-10 h-10 text-emerald-400 mx-6 animate-pulse" style={{
              animationDelay: '0.5s'
            }} />
              <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full animate-pulse" style={{
              animationDelay: '1s'
            }}></div>
              <Heart className="w-12 h-12 text-teal-400 ml-4 animate-pulse" style={{
              animationDelay: '1.5s'
            }} />
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-8 leading-tight animate-fade-in">
              <span className="text-white">
                Sustainability at the Core
              </span>
            </h1>
            <h2 className="text-2xl md:text-3xl mb-8 text-white font-semibold animate-fade-in" style={{
            animationDelay: '0.3s'
          }}>
              — Advancing Industry, Honoring Earth
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-4xl mx-auto leading-relaxed text-white animate-fade-in" style={{
            animationDelay: '0.6s'
          }}>
              At Adinos, we don't just deliver fuel and chemical solutions — we create lasting impact. 
              Sustainability shapes every innovation, partnership, and commitment we make toward circularity, 
              clean energy, and meaningful community engagement.
            </p>
            
            <div className="flex justify-center animate-fade-in" style={{
            animationDelay: '0.9s'
          }}>
              <Button size="lg" className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-emerald-600 hover:to-green-500 text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-white/20">
                <Leaf className="mr-2 w-5 h-5" />
                Explore Our Impact
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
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
                🌍 Mission 2030 – Sustainability Goals
              </h2>
            </div>
          </div>

          <div className="max-w-6xl mx-auto">
            {/* Top row - 3 cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {missionGoals.slice(0, 3).map((goal, index) => (
                <Card key={index} className={`group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg overflow-hidden animate-fade-in hover:scale-105`} style={{
                  animationDelay: `${index * 0.2}s`
                }}>
                  <CardContent className="p-8 text-center h-full">
                    <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${goal.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <goal.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-adinos-navy mb-4 group-hover:text-green-600 transition-colors">
                      {goal.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {goal.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {/* Bottom row - 2 cards centered */}
            <div className="flex justify-center">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl">
                {missionGoals.slice(3, 5).map((goal, index) => (
                  <Card key={index + 3} className={`group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg overflow-hidden animate-fade-in hover:scale-105`} style={{
                    animationDelay: `${(index + 3) * 0.2}s`
                  }}>
                    <CardContent className="p-8 text-center h-full">
                      <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${goal.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                        <goal.icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-adinos-navy mb-4 group-hover:text-green-600 transition-colors">
                        {goal.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {goal.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ReLoop Section - Completely Redesigned */}
      <section id="reloop" data-animate className={`py-32 bg-gradient-to-br from-slate-900 via-green-900 to-emerald-900 text-white relative overflow-hidden transition-all duration-1000 transform ${isVisible.reloop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-green-400/10 to-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-blue-400/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-r from-emerald-400/5 to-teal-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            
            {/* Hero Header */}
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-xl px-8 py-4 rounded-full border border-green-400/30 shadow-2xl mb-12 animate-fade-in">
                <Recycle className="w-8 h-8 text-green-400 animate-spin-slow" />
                <span className="text-xl font-semibold bg-gradient-to-r from-green-300 to-emerald-300 bg-clip-text text-transparent">
                  Circular Innovation Platform
                </span>
                <Recycle className="w-8 h-8 text-emerald-400 animate-spin-slow" style={{animationDelay: '1s'}} />
              </div>
              
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-12 animate-fade-in" style={{animationDelay: '0.2s'}}>
                <span className="bg-gradient-to-r from-white via-green-200 to-emerald-300 bg-clip-text text-transparent">
                  ♻️ Adinos ReLoop
                </span>
                <br />
                <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium bg-gradient-to-r from-green-300 to-cyan-300 bg-clip-text text-transparent">
                  Circular Innovation in Motion
                </span>
              </h2>
              
              <div className="max-w-4xl mx-auto mb-16 animate-fade-in" style={{animationDelay: '0.4s'}}>
                <p className="text-2xl md:text-3xl font-medium text-green-200 mb-8 leading-relaxed">
                  Sustainability is more than a promise; it's a guiding mindset.
                </p>
                <p className="text-lg text-green-100 leading-relaxed">
                  Adinos ReLoop is our circular economy platform designed to minimize waste, regenerate resources, 
                  and build a smarter, cleaner industrial future. This vision unfolds through two transformative pillars:
                </p>
              </div>
            </div>

            {/* ReLoop Visual Showcase */}
            <div className="flex justify-center mb-24 animate-fade-in" style={{animationDelay: '0.6s'}}>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-green-400 via-emerald-500 to-cyan-500 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
                <div className="relative bg-gradient-to-br from-slate-800/90 to-green-900/90 backdrop-blur-xl rounded-3xl p-12 border border-green-400/30 shadow-2xl hover:scale-105 transition-all duration-500">
                  <img 
                    src="/lovable-uploads/671c8e3b-a361-456e-bb78-b448648062f2.png" 
                    alt="ReLoop - Circular Innovation in Motion" 
                    className="w-full max-w-lg h-64 object-contain opacity-95 hover:opacity-100 transition-opacity duration-300 mx-auto" 
                  />
                  <div className="mt-8 text-center">
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-green-300 bg-clip-text text-transparent mb-3">
                      ReLoop Platform
                    </h3>
                    <p className="text-green-200 text-lg">Transforming Industrial Sustainability</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Two Pillars - Modern Card Layout */}
            <div className="grid lg:grid-cols-2 gap-12 mb-16">
              
              {/* Pillar 1: Circular Packaging */}
              <div className="group animate-fade-in" style={{animationDelay: '0.8s'}}>
                <div className="relative h-full">
                  <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-emerald-500 rounded-3xl blur-lg opacity-25 group-hover:opacity-50 transition-opacity duration-500"></div>
                  <div className="relative bg-gradient-to-br from-slate-800/80 to-green-900/80 backdrop-blur-xl rounded-3xl p-8 border border-green-400/20 shadow-2xl h-full hover:scale-105 transition-all duration-500">
                    
                    <div className="text-center mb-8">
                      <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center shadow-lg">
                        <span className="text-3xl">🛢️</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-green-300 to-emerald-300 bg-clip-text text-transparent">
                          Circular Packaging — Redefining Reuse
                        </span>
                      </h3>
                      <p className="text-green-100 leading-relaxed mb-4">
                        We recover, clean, inspect, and restore used MS and HDPE drums and IBCs from our customers 
                        to the highest safety and compliance standards.
                      </p>
                      <p className="text-lg font-medium text-green-200">
                        This simple yet powerful act diverts waste from landfills, reduces demand for virgin materials, 
                        and rewards customers who join us on this sustainable journey.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-xl font-bold text-white text-center mb-6">
                        How ReLoop Creates Value:
                      </h4>
                      {[
                        { icon: '🔁', title: 'Earn While You Return', desc: 'Savings and credits for responsible reuse.' },
                        { icon: '📜', title: 'Certified Circular Partner', desc: 'Recognition for your commitment to sustainability.' },
                        { icon: '🌱', title: 'Track Your Impact', desc: 'Transparent insights into your returned containers and carbon footprint reduction.' },
                        { icon: '🚛', title: 'Smart Reverse Logistics', desc: 'Streamlined pickups that reduce your effort and environmental impact.' },
                        { icon: '✨', title: 'Cleaned. Checked. Ready for Reuse', desc: 'Safe, compliant packaging prepared for its next lifecycle.' }
                      ].map((item, index) => (
                        <div key={index} className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-300">
                          <div className="flex items-start gap-4">
                            <span className="text-2xl flex-shrink-0">{item.icon}</span>
                            <div>
                              <h5 className="font-semibold text-green-300 mb-2">{item.title}</h5>
                              <p className="text-green-100 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Pillar 2: Base Oil Recovery */}
              <div className="group animate-fade-in" style={{animationDelay: '1s'}}>
                <div className="relative h-full">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-3xl blur-lg opacity-25 group-hover:opacity-50 transition-opacity duration-500"></div>
                  <div className="relative bg-gradient-to-br from-slate-800/80 to-blue-900/80 backdrop-blur-xl rounded-3xl p-8 border border-blue-400/20 shadow-2xl h-full hover:scale-105 transition-all duration-500">
                    
                    <div className="text-center mb-8">
                      <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-blue-400 to-cyan-500 flex items-center justify-center shadow-lg">
                        <span className="text-3xl">🔁</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-6">
                        <span className="bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
                          Base Oil Recovery & Regeneration — Closing the Loop
                        </span>
                      </h3>
                      <p className="text-blue-100 leading-relaxed mb-6">
                        Used base oils become valuable again through our advanced recovery and re-refining technologies. 
                        The outcome? Premium-quality base oils that reduce carbon emissions, conserve natural resources, 
                        and extend the life cycle of vital hydrocarbon materials.
                      </p>
                    </div>

                    <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl p-6 border border-blue-400/30 mb-8">
                      <p className="text-xl font-medium text-blue-200 mb-3 text-center">
                        Our closed-loop process transforms waste into opportunity
                      </p>
                      <p className="text-blue-100 text-center">
                        Reducing reliance on virgin oil and making sustainability a strategic operational advantage.
                      </p>
                    </div>
                    
                    <div className="grid gap-4">
                      {[
                        { icon: Droplets, title: 'Advanced Recovery', desc: 'State-of-the-art re-refining technologies', color: 'blue' },
                        { icon: Leaf, title: 'Carbon Reduction', desc: 'Significant emissions savings', color: 'green' },
                        { icon: Shield, title: 'Premium Quality', desc: 'Meets highest industry standards', color: 'purple' }
                      ].map((item, index) => (
                        <div key={index} className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-300">
                          <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${
                              item.color === 'blue' ? 'from-blue-400 to-blue-500' :
                              item.color === 'green' ? 'from-green-400 to-green-500' :
                              'from-purple-400 to-purple-500'
                            } flex items-center justify-center flex-shrink-0`}>
                              <item.icon className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <h5 className={`font-semibold mb-1 ${
                                item.color === 'blue' ? 'text-blue-300' :
                                item.color === 'green' ? 'text-green-300' :
                                'text-purple-300'
                              }`}>{item.title}</h5>
                              <p className="text-gray-100 text-sm">{item.desc}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Circular Packaging */}
      <section id="packaging" data-animate className={`py-24 bg-gradient-to-br from-green-50 to-emerald-50 relative overflow-hidden transition-all duration-1000 transform ${isVisible.packaging ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
        <div className="absolute inset-0 bg-gradient-to-r from-green-400/5 via-transparent to-emerald-400/5"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center mb-8">
                <div className="relative">
                  <Recycle className="h-16 w-16 text-green-600 animate-spin-slow" />
                  <div className="absolute inset-0 bg-green-400/20 rounded-full blur-lg animate-pulse"></div>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-adinos-navy ml-6">
                  🛢️ Circular Packaging — Redefining Reuse
                </h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed max-w-5xl mx-auto mb-8">
                We recover, clean, inspect, and restore used MS and HDPE drums and IBCs from our customers 
                to the highest safety and compliance standards.
              </p>
              <p className="text-xl font-medium text-green-700">
                This simple yet powerful act diverts waste from landfills, reduces demand for virgin materials, 
                and rewards customers who join us on this sustainable journey.
              </p>
            </div>

            <div className="mb-16">
              <h3 className="text-3xl font-bold text-adinos-navy text-center mb-12">
                How ReLoop Creates Value:
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {reloopCircularFeatures.map((feature, index) => <Card key={index} className={`group hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 bg-white border-0 shadow-lg overflow-hidden animate-fade-in`} style={{
                animationDelay: `${index * 0.15}s`
              }}>
                    <CardContent className="p-8 text-center h-full">
                      <div className="relative mb-6">
                        <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 scale-150"></div>
                        <div className="relative w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                          <feature.icon className="h-8 w-8 text-white" />
                        </div>
                      </div>
                      <h4 className="text-lg font-bold text-adinos-navy mb-4 group-hover:text-green-600 transition-colors">
                        •	🔁 {feature.title}
                      </h4>
                      <p className="text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Base Oil Recovery */}
      <section id="baseOil" data-animate className={`py-24 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white relative overflow-hidden transition-all duration-1000 transform ${isVisible.baseOil ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-transparent to-indigo-600/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent animate-pulse"></div>
          <div className="absolute bottom-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-400/20 to-transparent animate-pulse" style={{
          animationDelay: '1s'
        }}></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center mb-8">
                <div className="relative">
                  <Droplets className="h-16 w-16 text-blue-400 animate-pulse" />
                  <div className="absolute inset-0 bg-blue-400/20 rounded-full blur-lg animate-pulse"></div>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold ml-6">
                  🔁 Base Oil Recovery & Regeneration — Closing the Loop
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-400/20 to-indigo-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 group-hover:bg-white/20 transition-all duration-300">
                    <p className="text-lg leading-relaxed text-blue-100">
                      Used base oils become valuable again through our advanced recovery and re-refining technologies. 
                      The outcome? Premium-quality base oils that reduce carbon emissions, conserve natural resources, 
                      and extend the life cycle of vital hydrocarbon materials.
                    </p>
                  </div>
                </div>
                
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-indigo-400/20 to-purple-500/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 group-hover:bg-white/20 transition-all duration-300">
                    <p className="text-xl font-medium text-blue-200">
                      Our closed-loop process transforms waste into opportunity — reducing reliance on virgin oil 
                      and making sustainability a strategic operational advantage.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                  <h3 className="text-2xl font-bold mb-6 text-center text-blue-200">Process Benefits</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-blue-100">Advanced filtration & treatment</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                        <Shield className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-blue-100">Premium quality standards</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-600 rounded-full flex items-center justify-center">
                        <Leaf className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-blue-100">Reduced carbon footprint</span>
                    </div>
                  </div>
                </div>
              </div>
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
                🧭 Why It Matters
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
                  🧭 Why It Matters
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
          
          <h2 className="text-3xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-white via-green-200 to-emerald-300 bg-clip-text text-transparent">
            Join Us in Building a Sustainable Future
          </h2>
          <p className="text-xl mb-12 max-w-4xl mx-auto text-green-100 leading-relaxed">
            Together, we can create a world where industry thrives in harmony with nature, 
            and where every action contributes to a cleaner, more compassionate tomorrow.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-white to-green-100 text-green-900 hover:from-green-100 hover:to-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-green-400/20">
              <Recycle className="mr-2 w-5 h-5" />
              Learn About ReLoop
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl backdrop-blur-sm">
              <Heart className="mr-2 w-5 h-5" />
              Partner With Us
            </Button>
          </div>
        </div>
      </section>
    </div>;
};
export default Sustainability;