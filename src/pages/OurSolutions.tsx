import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Fuel, Cog, Beaker, Building, Leaf, Zap, CheckCircle2, ArrowRight, 
  Droplet, Snowflake, Shield, Thermometer, Factory, Globe, Wrench,
  FlaskConical, Battery, Truck, Settings, Sparkles, Star
} from 'lucide-react';

// Enhanced Floating Particles Component
const FloatingParticles = () => {
  const particles = Array.from({ length: 10 }, (_, i) => ({
    id: i,
    size: Math.random() * 5 + 2,
    initialX: Math.random() * 100,
    initialY: Math.random() * 100,
    duration: Math.random() * 30 + 25,
    delay: Math.random() * 6,
    opacity: Math.random() * 0.2 + 0.1,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-gradient-to-r from-blue-500/10 to-green-500/10 backdrop-blur-sm"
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
    </div>
  );
};

// Enhanced Interactive Background Effects
const InteractiveBackground = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  React.useEffect(() => {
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
      <div 
        className="absolute w-76 h-76 bg-gradient-to-r from-blue-500/6 to-green-500/6 rounded-full blur-3xl transition-all duration-1000 ease-out"
        style={{
          left: `${mousePosition.x - 9}%`,
          top: `${mousePosition.y - 9}%`,
          transform: 'translate(-50%, -50%)',
        }}
      />
      <div className="absolute top-0 right-0 w-[440px] h-[440px] bg-gradient-to-bl from-purple-500/4 to-indigo-500/4 blur-2xl animate-[morph_22s_ease-in-out_infinite]" />
      <div className="absolute bottom-0 left-0 w-[520px] h-[520px] bg-gradient-to-tr from-green-500/4 to-emerald-500/4 blur-2xl animate-[morph_26s_ease-in-out_infinite]" style={{ animationDelay: '5s' }} />
    </div>
  );
};

const OurSolutions = () => {
  return (
    <div className="min-h-screen relative">
      {/* Enhanced Background Systems */}
      <FloatingParticles />
      <InteractiveBackground />
      
      {/* Enhanced Animated Backgrounds */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-full blur-3xl animate-[float-large_23s_ease-in-out_infinite]" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-96 right-20 w-84 h-84 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-full blur-3xl animate-[float-large_29s_ease-in-out_infinite]" style={{ animationDelay: '3s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-60 h-60 bg-gradient-to-r from-purple-500/10 to-violet-500/10 rounded-full blur-3xl animate-[float-large_26s_ease-in-out_infinite]" style={{ animationDelay: '6s' }}></div>
      </div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent">
                Our Solutions
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Advanced Products. Global Expertise. Sustainable Innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content with Tabs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="fuel-solutions" className="max-w-7xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 mb-8">
              <TabsTrigger value="fuel-solutions">Fuel Solutions</TabsTrigger>
              <TabsTrigger value="fuel-additives">Fuel Additives</TabsTrigger>
              <TabsTrigger value="lubricants">Lubricants</TabsTrigger>
              <TabsTrigger value="chemicals">Chemicals</TabsTrigger>
              <TabsTrigger value="petroleum">Petroleum</TabsTrigger>
            </TabsList>

            {/* Fuel Solutions Tab */}
            <TabsContent value="fuel-solutions" className="space-y-12">
              <div className="text-center mb-12">
                <div className="w-20 h-20 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-6">
                  <Leaf className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">🌱 Renewable Fuels</h2>
                <p className="text-xl text-slate-600 max-w-4xl mx-auto">
                  At Adinos, we craft biofuels that serve more than energy — they serve the planet. Designed to lower emissions and reduce carbon footprint, our renewable fuels help industries move forward sustainably, without compromising on performance, reliability, or compliance.
                </p>
              </div>

              <div className="text-center mb-8">
                <p className="text-lg text-slate-700">
                  We offer two specialized biodiesel products that meet stringent global standards and are tailored for diverse industrial and commercial applications.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                {/* NeoFuel Card */}
                <Card className="border-l-4 border-l-green-500 hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3">
                      <span className="text-3xl">✅</span>
                      <div>
                        <h3 className="text-2xl font-bold text-slate-800">1. NeoFuel — B100 Biodiesel</h3>
                        <p className="text-slate-600 font-normal mt-2">A clean-burning, 100% renewable biodiesel that significantly reduces harmful emissions and supports carbon-conscious operations.</p>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-2">Key Benefits:</h4>
                        <ul className="space-y-2">
                          {[
                            'Helps lower overall carbon footprint',
                            'Reduces NOx, CO₂, and particulate matter',
                            'Compatible with most diesel engines',
                            'Ideal for transport, mining, and power generation'
                          ].map((benefit, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <CheckCircle2 className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                              <span className="text-slate-600 text-sm">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-2">Typical Applications:</h4>
                        <p className="text-slate-600 text-sm">Fleets, heavy equipment, stationary engines, gensets in warmer climates</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* NeuDiesel Card */}
                <Card className="border-l-4 border-l-blue-500 hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3">
                      <span className="text-3xl">❄️</span>
                      <div>
                        <h3 className="text-2xl font-bold text-slate-800">2. NeuDiesel — Distilled Premium Biodiesel</h3>
                        <p className="text-slate-600 font-normal mt-2">A high-purity, distilled biodiesel developed for optimal combustion and superior performance — even in cold or demanding environments.</p>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-2">Key Benefits:</h4>
                        <ul className="space-y-2">
                          {[
                            'Lower moisture content, cleaner burn',
                            'Excellent cold flow properties',
                            'Extended shelf life and storage stability',
                            'Suitable for high-performance applications'
                          ].map((benefit, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <CheckCircle2 className="h-4 w-4 text-blue-500 mt-1 flex-shrink-0" />
                              <span className="text-slate-600 text-sm">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-2">Typical Applications:</h4>
                        <p className="text-slate-600 text-sm">Remote power stations, colder geographies, marine, critical backup power</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Technical Overview */}
              <Card className="bg-gradient-to-br from-blue-50 to-green-50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FlaskConical className="h-6 w-6 text-blue-600" />
                    <span>🧪 Technical Overview</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-700 mb-4">Our biodiesels are produced using sustainable feedstocks like:</p>
                  <ul className="list-disc list-inside space-y-1 mb-4 text-slate-600">
                    <li>Used cooking oil (UCO)</li>
                    <li>Vegetable oils</li>
                    <li>Animal fats</li>
                  </ul>
                  <p className="text-slate-700">
                    Through advanced transesterification and multi-stage distillation, we ensure consistent quality and compliance with international fuel specifications, resulting in low sulfur content, better ignition quality, and cleaner emissions.
                  </p>
                </CardContent>
              </Card>

              {/* Certifications & Standards */}
              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Badge className="bg-blue-100 text-blue-800">📄</Badge>
                      <span>Certifications & Standards</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-700 mb-4">Our renewable fuels are manufactured and tested in accordance with:</p>
                    <ul className="space-y-2">
                      {[
                        'EN 14214 – European biodiesel standard',
                        'ASTM D6751 – US biodiesel standard',
                        'IS 15607:2005 – Indian biodiesel spec (if applicable)',
                        'OEM Compatibility – Validated for most diesel engines with or without modifications'
                      ].map((standard, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <CheckCircle2 className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                          <span className="text-slate-600 text-sm">{standard}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Globe className="h-6 w-6 text-green-600" />
                      <span>🌍 Sustainability Impact</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-700 mb-4">Switching to Adinos biodiesel supports real-world environmental progress:</p>
                    <ul className="space-y-2">
                      {[
                        '🌿 Up to 85% reduction in CO₂ emissions compared to fossil diesel',
                        '🌳 Every 1,000 liters used = saving ~2.7 tons of CO₂ (equivalent to planting 40 trees)',
                        '🔄 Made from 100% renewable & recycled sources'
                      ].map((impact, index) => (
                        <li key={index} className="text-slate-600 text-sm">{impact}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Use Cases by Industry */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Factory className="h-6 w-6 text-orange-600" />
                    <span>🏭 Use Cases by Industry</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      'Logistics & Transport: Cleaner fleets, better ESG scores',
                      'Power & Utilities: Reliable energy for remote or off-grid sites',
                      'Mining & Construction: Lower emissions, reduced maintenance',
                      'Marine & Backup Power: Consistent cold flow & storage stability'
                    ].map((useCase, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 text-sm">{useCase}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Fuel Additives Tab */}
            <TabsContent value="fuel-additives" className="space-y-8">
              <div className="text-center mb-12">
                <div className="w-20 h-20 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-6">
                  <Droplet className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Fuel Additives</h2>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {/* Performance & Efficiency Enhancers */}
                <Card className="border-l-4 border-l-green-500">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Zap className="h-6 w-6 text-green-600" />
                      <span>💡 Performance & Efficiency Enhancers</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {[
                        { name: 'Boostane-X – Cetane Improver (Diesel)', desc: 'Enhances ignition quality and combustion efficiency, helping reduce emissions and improve fuel economy.' },
                        { name: 'BOOSTRON – Octane Booster (Gasoline)', desc: 'Increases octane number to prevent knocking and improve power output in high-performance engines.' },
                        { name: 'Dynafuel M – Multi-functional Biodegradable Additive', desc: 'A green, all-in-one additive that boosts lubricity, improves combustion, and extends storage life.' }
                      ].map((product, index) => (
                        <li key={index} className="space-y-1">
                          <h4 className="font-semibold text-slate-800 text-sm">{product.name}</h4>
                          <p className="text-slate-600 text-xs">{product.desc}</p>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Cold Flow & Stability Solutions */}
                <Card className="border-l-4 border-l-blue-500">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Snowflake className="h-6 w-6 text-blue-600" />
                      <span>❄️ Cold Flow & Stability Solutions</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {[
                        { name: 'Zyfrost – CFPP Improver', desc: 'Prevents gelling in diesel and biodiesel at low temperatures, ensuring smooth flow and reliable cold starts.' },
                        { name: 'Oxiguard Series – Antioxidants for Fuel Stability', desc: 'Protects diesel, biodiesel, and gasoline from oxidation, sludge formation, and degradation during storage. Variants: Oxiguard D (Diesel), Oxiguard B (Biodiesel), Oxiguard G (Gasoline)' },
                        { name: 'PourPoint-X – Pour Point Depressant (PPD)', desc: 'Lowers the pour point of fuels to prevent wax crystallization and solidification, ensuring fluidity and operability in extremely cold climates.' }
                      ].map((product, index) => (
                        <li key={index} className="space-y-1">
                          <h4 className="font-semibold text-slate-800 text-sm">{product.name}</h4>
                          <p className="text-slate-600 text-xs">{product.desc}</p>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Protection & System Integrity */}
                <Card className="border-l-4 border-l-orange-500">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Shield className="h-6 w-6 text-orange-600" />
                      <span>🛡 Protection & System Integrity</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {[
                        { name: 'Triboost – Lubricity Additive', desc: 'Enhances fuel lubricity to protect injectors and fuel system components, especially in ULSD environments.' },
                        { name: 'CorroShield – Corrosion Inhibitor', desc: 'Prevents rust and corrosion in storage tanks and pipelines, ensuring long-term system integrity (Gasoline & Diesel compatible).' },
                        { name: 'Demulsol – Demulsifier', desc: 'Quickly separates water from fuel to prevent microbial growth and corrosion — critical for fuel purity in humid conditions.' },
                        { name: 'Condistat – Conductivity Improver', desc: 'Restores electrical conductivity in ultra-low sulfur fuels to prevent static discharge during fuel transfer and storage.' },
                        { name: 'Bioguard – Fuel Microbicide', desc: 'Effectively controls microbial contamination in fuel tanks and pipelines, preventing fouling, corrosion, and filter blockages for reliable system operation.' },
                        { name: 'CleanFuel – Deposit Control Additive', desc: 'Keeps injectors and combustion chambers clean by minimizing deposit buildup, ensuring optimal combustion, improved fuel efficiency, and reduced emissions.' }
                      ].map((product, index) => (
                        <li key={index} className="space-y-1">
                          <h4 className="font-semibold text-slate-800 text-sm">{product.name}</h4>
                          <p className="text-slate-600 text-xs">{product.desc}</p>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Lubricant Solutions Tab */}
            <TabsContent value="lubricants" className="space-y-8">
              <div className="text-center mb-12">
                <div className="w-20 h-20 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center mx-auto mb-6">
                  <Cog className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">🛢️ Lubricant Solutions</h2>
                <p className="text-xl text-slate-600 max-w-4xl mx-auto">
                  Adinos offers a full spectrum of lubricant solutions designed to maximize equipment life, improve operational efficiency, and support sustainability across industries. Our products meet rigorous standards for performance and reliability.
                </p>
              </div>

              <div className="space-y-12">
                {/* HDDO Section */}
                <Card className="border-l-4 border-l-blue-600">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Truck className="h-6 w-6 text-blue-600" />
                      <span>🚛 HDDO – Heavy Duty Diesel Engine Oils</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-3">Applications:</h4>
                        <ul className="space-y-2 mb-4">
                          <li className="flex items-start space-x-2">
                            <CheckCircle2 className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                            <span className="text-slate-600 text-sm">Designed for on road and off road diesel engines, heavy trucks, construction equipment, agricultural machinery, and gensets.</span>
                          </li>
                          <li className="flex items-start space-x-2">
                            <CheckCircle2 className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                            <span className="text-slate-600 text-sm">Suitable for fleets operating under high loads, long drain intervals, and varying climates.</span>
                          </li>
                        </ul>
                        <h4 className="font-semibold text-slate-800 mb-3">Key Benefits:</h4>
                        <ul className="space-y-2">
                          {[
                            'Superior wear protection for extended engine life.',
                            'High thermal and oxidation stability for longer oil life.',
                            'Maintains engine cleanliness and reduces deposits.',
                            'Helps reduce emissions and improves fuel economy.'
                          ].map((benefit, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <CheckCircle2 className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                              <span className="text-slate-600 text-sm">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-3">Grades Available:</h4>
                        <div className="space-y-2">
                          {[
                            'Engenova CKX / Powerdrive – CK 4, 10W 40',
                            'Engenova CKX – CK 4, 15W 40',
                            'Engenova CIX – CI 4+, 10W 40',
                            'Engenova CIX – CI 4+, 15W 40'
                          ].map((grade, index) => (
                            <Badge key={index} variant="outline" className="mr-2 mb-2 text-xs">
                              {grade}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Grid of Other Lubricant Categories */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Transmission & Axle Oils */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">⚙️ Transmission & Axle Oils (Transcore Series)</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Applications:</h5>
                        <p className="text-slate-600 text-xs mb-3">Manual transmissions, axles, and differentials in commercial vehicles, buses, and construction machinery. Designed for high pressure, heavy load environments.</p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Key Benefits:</h5>
                        <ul className="space-y-1">
                          {['Smooth gear shifting and reduced friction', 'Outstanding protection against scuffing and wear', 'Extended component life and reliable performance'].map((benefit, index) => (
                            <li key={index} className="text-slate-600 text-xs">• {benefit}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Grades Available:</h5>
                        <div className="flex flex-wrap gap-1">
                          {['GL 4, SAE 90', 'GL 4, SAE 140', 'GL 4, 80W 90', 'GL 5, 85W 140', 'GL 5, 85W 90'].map((grade, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">{grade}</Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Hydraulic Oils */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">💧 Hydraulic Oils (Torquon)</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Applications:</h5>
                        <p className="text-slate-600 text-xs mb-3">Hydraulic systems in construction, mining, and industrial equipment. Designed for high load and high temperature environments.</p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Key Benefits:</h5>
                        <ul className="space-y-1">
                          {['Excellent anti wear protection for pumps and components', 'High oxidation stability to extend service intervals', 'Maintains viscosity and performance across temperature ranges'].map((benefit, index) => (
                            <li key={index} className="text-slate-600 text-xs">• {benefit}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Grade:</h5>
                        <Badge variant="secondary" className="text-xs">TO 4, 10W</Badge>
                      </div>
                    </CardContent>
                  </Card>

                  {/* UTTO */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">🚜 UTTO – Universal Tractor Transmission Oils (Trionex)</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Applications:</h5>
                        <p className="text-slate-600 text-xs mb-3">Agricultural tractors and off highway equipment with combined transmission, hydraulics, and wet brake systems.</p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Key Benefits:</h5>
                        <ul className="space-y-1">
                          {['Versatile multi purpose performance', 'Reduces brake chatter and noise', 'Protects components from wear and rust'].map((benefit, index) => (
                            <li key={index} className="text-slate-600 text-xs">• {benefit}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Grades Available:</h5>
                        <Badge variant="secondary" className="text-xs">GL 4, 10W 30 / 80W</Badge>
                      </div>
                    </CardContent>
                  </Card>

                  {/* ATF */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">🔄 Automatic Transmission Fluids (Tranzion Series)</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Applications:</h5>
                        <p className="text-slate-600 text-xs mb-3">Automatic transmissions in commercial vehicles, passenger cars, and equipment.</p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Key Benefits:</h5>
                        <ul className="space-y-1">
                          {['Smooth shifting with excellent oxidation resistance', 'Protects seals and components for longer service life'].map((benefit, index) => (
                            <li key={index} className="text-slate-600 text-xs">• {benefit}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Grades Available:</h5>
                        <div className="space-y-1">
                          <Badge variant="secondary" className="text-xs">DEX III – Tranzion DX III</Badge>
                          <Badge variant="secondary" className="text-xs">DEX IV – Tranzion DX IV</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Industrial Hydraulic Oils */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">🔧 Industrial Hydraulic Oils (Hydrranex Series)</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Applications:</h5>
                        <p className="text-slate-600 text-xs mb-3">Hydraulic systems in factories, presses, injection molding, and construction equipment.</p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Key Benefits:</h5>
                        <ul className="space-y-1">
                          {['Excellent wear protection and thermal stability', 'Maintains performance under heavy loads and high temperatures'].map((benefit, index) => (
                            <li key={index} className="text-slate-600 text-xs">• {benefit}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Grades Available:</h5>
                        <div className="space-y-1">
                          <Badge variant="secondary" className="text-xs">Hydrranex EPZ – HLP 46/68</Badge>
                          <Badge variant="secondary" className="text-xs">Hydrranex HVZ – HVLP 46/68</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Gear Oils */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">⚙️ Industrial Gear Oils (Gearon XP Series)</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Applications:</h5>
                        <p className="text-slate-600 text-xs mb-3">Industrial gearboxes, enclosed gears, and circulating systems.</p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Key Benefits:</h5>
                        <ul className="space-y-1">
                          {['High load carrying capacity and anti scuff protection', 'Resists oxidation and sludge formation for extended drain intervals'].map((benefit, index) => (
                            <li key={index} className="text-slate-600 text-xs">• {benefit}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Grades Available:</h5>
                        <div className="space-y-1">
                          <Badge variant="secondary" className="text-xs">Gearon XP – CLP 320</Badge>
                          <Badge variant="secondary" className="text-xs">Gearon XP – CLP 150</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Additional Sections */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Metalworking Fluids */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">🛠️ Metalworking Fluids</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Machinex ZM – Semi Synthetic Coolant</h5>
                        <p className="text-slate-600 text-xs mb-2">Applications: CNC machining, lathe work, milling, and grinding operations.</p>
                        <p className="text-slate-600 text-xs">Delivers optimal balance of cooling and lubrication for precision work. Low foam formulation for uninterrupted operations.</p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Cutnex SS – Straight Cutting Oil</h5>
                        <p className="text-slate-600 text-xs mb-2">Applications: Tapping, drilling, broaching, gear cutting, and high speed machining.</p>
                        <p className="text-slate-600 text-xs">Neat oil with high pressure additives for tough operations. Reduces tool wear and heat generation.</p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Emission Control Fluid */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">🌫 Emission Control Fluid</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-2 text-sm">Adinex Blue – AUS 32 / AdBlue (Diesel Exhaust Fluid)</h5>
                        <p className="text-slate-600 text-xs mb-2">Applications: Selective Catalytic Reduction (SCR) systems in diesel vehicles and equipment.</p>
                        <ul className="space-y-1">
                          {['Significantly reduces NOx emissions to meet stringent emission standards', 'ISO 22241 compliant formulation ensures system compatibility', 'Maintains long term reliability of SCR and emission control systems'].map((benefit, index) => (
                            <li key={index} className="text-slate-600 text-xs">• {benefit}</li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Re-Refined Base Oils */}
                  <Card className="lg:col-span-2">
                    <CardHeader>
                      <CardTitle className="text-lg">🔁 Re Refined Base Oils (RRBO)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-600 text-sm mb-4">Sourced through advanced re refining processes, these high purity base oils offer cost effective, sustainable alternatives for modern lubricants.</p>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <h5 className="font-semibold text-slate-800 mb-2 text-sm">🟩 BASEtrAX – Group I (SN 150 / SN 500)</h5>
                          <p className="text-slate-600 text-xs mb-2">Applications: General purpose lubricants and process oils. Suitable for automotive, industrial, and metalworking formulations.</p>
                          <ul className="space-y-1">
                            {['Excellent oxidative stability for extended service life', 'Reliable performance across wide applications', 'Significantly lower environmental impact compared to virgin base oils'].map((benefit, index) => (
                              <li key={index} className="text-slate-600 text-xs">• {benefit}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h5 className="font-semibold text-slate-800 mb-2 text-sm">🟩 Rovonix – Group II (SN 500)</h5>
                          <p className="text-slate-600 text-xs mb-2">Applications: Premium lubricant blending for automotive and industrial use. Ideal for high performance formulations demanding purity and stability.</p>
                          <ul className="space-y-1">
                            {['Enhanced purity and color stability for consistent quality', 'Lower sulphur content ensuring improved performance', 'Sustainable choice supporting circular economy initiatives'].map((benefit, index) => (
                              <li key={index} className="text-slate-600 text-xs">• {benefit}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Industrial & Specialty Chemicals Tab */}
            <TabsContent value="chemicals" className="space-y-8">
              <div className="text-center mb-12">
                <div className="w-20 h-20 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-6">
                  <Beaker className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">🧪 Industrial & Specialty Chemicals</h2>
                <h3 className="text-xl text-slate-600 mb-4">Advanced Additives for Performance & Reliability</h3>
              </div>

              <Card className="bg-gradient-to-br from-purple-50 to-pink-50 mb-8">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-slate-800 mb-4">🌟 Elevating Performance Through Advanced Chemistry</h3>
                  <p className="text-slate-700 mb-6">
                    At Adinos, we engineer and supply high-performance specialty additives that deliver tangible benefits across fuels, lubricants, and industrial fluids. Our solutions are developed to meet and exceed international standards — ensuring enhanced efficiency, protection, and sustainability for your systems and formulations.
                  </p>
                  <p className="text-slate-700">
                    Whether you're blending engine oils, stabilizing fuels, or optimizing process fluids, Adinos delivers cutting-edge chemistry you can trust.
                  </p>
                </CardContent>
              </Card>

              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>🔬 Applications:</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {[
                      'Formulation of lubricants: Engine oils, hydraulic fluids, greases, and transmission oils',
                      'Fuel optimization: Additives for stability, detergency, cold flow, and corrosion protection',
                      'Process fluids: Inputs for metalworking, manufacturing, and high-performance operations',
                      'OEM and industrial systems: Tailored solutions for demanding operational environments'
                    ].map((application, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                        <span className="text-slate-600">{application}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>🧪 Key Product Portfolio:</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="border-b-2 border-slate-200">
                          <th className="text-left p-3 font-semibold text-slate-800">Product</th>
                          <th className="text-left p-3 font-semibold text-slate-800">Type</th>
                          <th className="text-left p-3 font-semibold text-slate-800">Key Benefits</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { product: 'Viscora', type: 'VI Improver (OCP-based)', benefits: 'Enhances viscosity-temperature performance for multi-grade lubricants' },
                          { product: 'Viscotec', type: 'VI Improver (PMA-based)', benefits: 'Offers shear stability and cold flow performance under extreme conditions' },
                          { product: 'LABSA', type: 'Detergent / Surfactant', benefits: 'Maintains system cleanliness and improves emulsification in formulations' },
                          { product: 'Antioxidant Series', type: 'Fuel & Lube Stabilizers', benefits: 'Prevents oxidation, extends fluid life, and resists sludge formation' },
                          { product: 'PourFlow', type: 'Pour Point Depressant (PPD)', benefits: 'Enables smooth flow at low temperatures; critical for winter-grade formulations' },
                          { product: 'TBNmax', type: 'TBN Booster', benefits: 'Reinforces base number in engine oils; prolongs oil drain intervals' },
                          { product: 'CorroShield', type: 'Corrosion Inhibitor', benefits: 'Protects metal components in fuel, oil, and storage systems' },
                          { product: 'Foam-X', type: 'Defoamer', benefits: 'Eliminates foam in lubricants and hydraulics; ensures consistent performance' },
                          { product: 'MetalBlock', type: 'Metal Deactivator', benefits: 'Inhibits catalytic oxidation by neutralizing reactive metals' },
                          { product: 'FricShield', type: 'Anti-wear Additive', benefits: 'Minimizes friction and wear; extends component life under high load' },
                          { product: 'DetroClean', type: 'Deposit Control Agent', benefits: 'Prevents deposit and varnish formation in high-performance diesel applications' },
                          { product: 'SealSaver', type: 'Seal Conditioner', benefits: 'Maintains elasticity and longevity of seals and gaskets in mechanical systems' }
                        ].map((row, index) => (
                          <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                            <td className="p-3 font-semibold text-slate-800">{row.product}</td>
                            <td className="p-3">
                              <Badge variant="outline" className="text-xs">{row.type}</Badge>
                            </td>
                            <td className="p-3 text-slate-600 text-sm">{row.benefits}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-blue-50">
                <CardHeader>
                  <CardTitle>✅ Why Choose Adinos Specialty Additives:</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {[
                      'Proven formulations aligned with API, ASTM, and ISO standards',
                      'Technical expertise for custom blending and solution design',
                      'Multi-sector applicability across automotive, industrial, energy, and manufacturing',
                      'Sustainably developed to support performance, protection, and operational longevity'
                    ].map((reason, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                        <span className="text-slate-700">{reason}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Petroleum Products Tab */}
            <TabsContent value="petroleum" className="space-y-8">
              <div className="text-center mb-12">
                <div className="w-20 h-20 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center mx-auto mb-6">
                  <Building className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Petroleum Products</h2>
                <h3 className="text-xl text-slate-600 mb-4">"The Foundation Behind Every High-Performance Fuel & Lubricant"</h3>
              </div>

              <Card className="bg-gradient-to-br from-orange-50 to-red-50 mb-8">
                <CardContent className="p-8">
                  <p className="text-slate-700 text-lg">
                    At Adinos, we provide carefully sourced, high-quality petroleum components that form the essential base for premium fuels, lubricants, and specialty chemicals. With rigorous quality control and global supply chain expertise, our petroleum products deliver the reliability and consistency required to drive your operations forward sustainably.
                  </p>
                </CardContent>
              </Card>

              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>Core Applications</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {[
                      'Base stock supply for advanced lubricant formulations',
                      'Intermediate feedstocks critical for specialty chemical production',
                      'High-grade blending components for industrial and commercial fuels'
                    ].map((application, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                        <span className="text-slate-600">{application}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>Key Offerings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="border-b-2 border-slate-200">
                          <th className="text-left p-3 font-semibold text-slate-800">Product</th>
                          <th className="text-left p-3 font-semibold text-slate-800">Type</th>
                          <th className="text-left p-3 font-semibold text-slate-800">Key Benefits</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { 
                            product: 'Base Oils (Group I & II)', 
                            type: 'SN 150 / SN 500', 
                            benefits: 'High purity and oxidative stability; ideal for broad lubricant use; also available as sustainable re-refined options supporting circular economy goals.' 
                          },
                          { 
                            product: 'Fuel Oil Components', 
                            type: 'Blending Stocks', 
                            benefits: 'Enhance diesel and industrial fuel performance; backed by rigorous testing and certification.' 
                          },
                          { 
                            product: 'Performance Intermediates', 
                            type: 'Specialty Hydrocarbons', 
                            benefits: 'Custom solutions for additive manufacturing and advanced processing needs.' 
                          }
                        ].map((row, index) => (
                          <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                            <td className="p-3 font-semibold text-slate-800">{row.product}</td>
                            <td className="p-3">
                              <Badge variant="outline" className="text-xs">{row.type}</Badge>
                            </td>
                            <td className="p-3 text-slate-600 text-sm">{row.benefits}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-50 to-green-50">
                <CardHeader>
                  <CardTitle>Our Commitment</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {[
                      {
                        title: 'Stringent Quality Assurance:',
                        desc: 'Every batch undergoes rigorous testing to meet global standards, ensuring consistent, reliable performance.'
                      },
                      {
                        title: 'Sustainability Focus:',
                        desc: 'Offering re-refined base oils and eco-conscious products that align with global circular economy initiatives.'
                      },
                      {
                        title: 'Global Supply Chain Excellence:',
                        desc: 'Leveraging our international network to provide timely deliveries that meet your specifications exactly.'
                      }
                    ].map((commitment, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                        <div>
                          <span className="font-semibold text-slate-800">{commitment.title}</span>
                          <span className="text-slate-700"> {commitment.desc}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 p-4 bg-white rounded-lg border-l-4 border-l-blue-500">
                    <p className="text-slate-700 font-medium">
                      At Adinos, our petroleum products underpin your success by delivering uncompromising quality and sustainability, fueling performance at every level.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-slate-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Explore Our Solutions?
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Let's discuss how our advanced products and expertise can power your operations forward with purpose, precision, and sustainability.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-900 hover:bg-gray-100">
              Request Consultation
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Download Catalog
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurSolutions;