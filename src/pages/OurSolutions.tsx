import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Fuel, Cog, Beaker, Building, Leaf, Zap, CheckCircle2, ArrowRight } from 'lucide-react';

const OurSolutions = () => {
  const solutions = [
    {
      id: 'fuel-solutions',
      icon: Fuel,
      title: 'Fuel Solutions',
      description: 'Advanced biofuels and high performance additives engineered for cleaner energy',
      gradient: 'from-blue-500 to-cyan-500',
      categories: [
        {
          name: 'Renewable Fuels',
          intro: 'At Adinos, we craft biofuels that serve more than energy — they serve the planet. Designed to lower emissions and reduce carbon footprint, our fuels help industries move forward sustainably, without compromising performance.',
          products: [
            {
              name: 'NeoFuel — B100 Biodiesel',
              icon: '🌱',
              description: 'A clean-burning, renewable fuel that significantly reduces harmful emissions and supports carbon-conscious operations across industrial and commercial sectors.',
              benefits: ['Helps lower carbon footprint', 'Reduces NOx, CO₂, and particulate matter', 'Ideal for transport, mining & power generation']
            },
            {
              name: 'NeuDiesel — Distilled Premium Biodiesel',
              icon: '❄️',
              description: 'A high-purity, low-moisture biodiesel formulated for cleaner combustion and low-emission performance, even in colder climates or demanding environments.',
              benefits: ['Reduced emissions, cleaner burn', 'Excellent cold flow & storage stability', 'Suitable for high-performance applications']
            }
          ]
        },
        {
          name: 'Fuel Additives',
          intro: 'At Adinos, our fuel additives are engineered to enhance performance, extend fuel life, and support cleaner combustion. Whether you\'re operating in extreme climates, managing large fleets, or storing fuels long term, our solutions are built for reliability, safety, and sustainability.',
          products: [
            {
              name: 'Performance & Efficiency Enhancers',
              items: [
                'Boostane-X – Cetane Improver (Diesel)',
                'BOOSTRON – Octane Booster (Gasoline)',
                'Dynafuel M – Multi-functional Biodegradable Additive'
              ]
            },
            {
              name: 'Cold Flow & Stability Solutions',
              items: [
                'Zyfrost – CFPP Improver',
                'Oxiguard Series – Antioxidants for Fuel Stability'
              ]
            },
            {
              name: 'Protection & System Integrity',
              items: [
                'Triboost – Lubricity Additive',
                'CorroShield – Corrosion Inhibitor',
                'Demulsol – Demulsifier',
                'Condistat – Conductivity Improver'
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'lubricant-solutions',
      icon: Cog,
      title: 'Lubricant Solutions',
      description: 'High-performance formulations for every application — engineered for durability, efficiency, and sustainability',
      gradient: 'from-green-500 to-emerald-500',
      categories: [
        {
          name: 'Heavy Duty Diesel Engine Oils (HDDO)',
          products: [
            {
              name: 'Engenova Series',
              grades: ['CKX CK-4 10W-40', 'CKX CK-4 15W-40', 'CIX CI-4+ 10W-40', 'CIX CI-4+ 15W-40'],
              applications: 'On-road and off-road diesel engines, heavy trucks, construction equipment, agricultural machinery, and gensets',
              benefits: ['Superior wear protection for extended engine life', 'High thermal and oxidation stability', 'Maintains engine cleanliness', 'Helps reduce emissions and improves fuel economy']
            }
          ]
        },
        {
          name: 'Industrial Lubricants',
          products: [
            {
              name: 'Hydraulic Oils (Hydrranex Series)',
              grades: ['HLP 46/68', 'HVLP 46/68'],
              applications: 'Hydraulic systems in factories, presses, injection molding, and construction equipment'
            },
            {
              name: 'Gear Oils (Gearon XP Series)',
              grades: ['CLP 320', 'CLP 150'],
              applications: 'Industrial gearboxes, enclosed gears, and circulating systems'
            }
          ]
        },
        {
          name: 'Metalworking Fluids',
          products: [
            {
              name: 'Machinex ZM – Semi Synthetic Coolant',
              applications: 'CNC machining, lathe work, milling, and grinding operations'
            },
            {
              name: 'Cutnex SS – Straight Cutting Oil',
              applications: 'Tapping, drilling, broaching, gear cutting, and high-speed machining'
            }
          ]
        }
      ]
    },
    {
      id: 'industrial-chemicals',
      icon: Beaker,
      title: 'Industrial & Specialty Chemicals',
      description: 'Advanced additives for performance & reliability',
      gradient: 'from-purple-500 to-violet-500',
      intro: 'At Adinos, we engineer and supply specialty additives that drive measurable improvements in fuels, lubricants, and process fluids. Each formulation is developed to meet stringent global standards, ensuring consistent quality and superior operational results.',
      applications: ['Blending and formulation of engine oils, hydraulic fluids, and industrial lubricants', 'Additive packages for fuels to enhance stability, detergency, and wear protection', 'Specialty inputs for OEMs and high performance industrial operations'],
      keyProducts: [
        { name: 'Viscora', type: 'VI Improver (OCP-based)', benefits: 'Optimizes viscosity–temperature behavior; maintains stable lubrication in a wide range of operating conditions' },
        { name: 'Viscotec', type: 'VI Improver (PMA-based)', benefits: 'Exceptional shear stability; enhances cold start flow and maintains performance under severe stress' },
        { name: 'LABSA', type: 'Detergent/Surfactant', benefits: 'Delivers superior detergency and emulsification; maintains engine cleanliness and system efficiency' },
        { name: 'Antioxidants Series', type: 'Fuel & Lube Stabilizers', benefits: 'Prevents oxidation and sludge formation; extends fluid service life' }
      ]
    },
    {
      id: 'petroleum-products',
      icon: Building,
      title: 'Petroleum Products',
      description: 'Global sourcing for petroleum excellence',
      gradient: 'from-orange-500 to-red-500',
      intro: 'Adinos brings you a curated portfolio of petroleum components that form the backbone of premium fuels and lubricants. Leveraging our international network and technical oversight, we ensure every shipment meets the highest quality benchmarks.',
      applications: ['Base stock supply for lubricant blending', 'Intermediate feedstocks for specialty chemical production', 'Blending components for industrial and commercial fuels'],
      keyProducts: [
        { name: 'Base Oils (Group I & II)', type: 'SN 150 / SN 500', benefits: 'High purity, oxidative stability, ideal for a broad range of lubricants; available in re-refined options to support circular economy goals' },
        { name: 'Fuel Oil Components', type: 'Blending Stocks', benefits: 'Enhance diesel and industrial fuel performance; backed by rigorous testing and certification' },
        { name: 'Performance Intermediates', type: 'Specialty Hydrocarbons', benefits: 'Custom solutions for additive manufacturing and advanced processing needs' }
      ]
    }
  ];

  return (
    <div className="min-h-screen">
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

      {/* Solutions Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {solutions.map((solution, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 bg-gradient-to-br from-white to-gray-50">
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 rounded-lg bg-gradient-to-r ${solution.gradient} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <solution.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{solution.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{solution.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Solutions */}
      {solutions.map((solution, solutionIndex) => (
        <section key={solution.id} className={`py-20 ${solutionIndex % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <div className={`w-20 h-20 rounded-lg bg-gradient-to-r ${solution.gradient} flex items-center justify-center mx-auto mb-6`}>
                  <solution.icon className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mb-4">{solution.title}</h2>
                <p className="text-xl text-slate-600">{solution.description}</p>
              </div>

              {solution.intro && (
                <div className="mb-12">
                  <p className="text-lg text-slate-700 leading-relaxed max-w-4xl mx-auto text-center">
                    {solution.intro}
                  </p>
                </div>
              )}

              {solution.applications && (
                <div className="mb-12">
                  <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">🔬 Applications</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    {solution.applications.map((app, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle2 className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                        <p className="text-slate-700">{app}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {solution.keyProducts && (
                <div className="mb-12">
                  <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">🔑 Key Products</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {solution.keyProducts.map((product, index) => (
                      <Card key={index} className="border-l-4 border-l-blue-500">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-3">
                            <h4 className="font-bold text-slate-800">{product.name}</h4>
                            <Badge variant="outline">{product.type}</Badge>
                          </div>
                          <p className="text-slate-600 text-sm">{product.benefits}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {solution.categories && (
                <div className="space-y-12">
                  {solution.categories.map((category, categoryIndex) => (
                    <div key={categoryIndex}>
                      <h3 className="text-2xl font-bold text-slate-800 mb-6">{category.name}</h3>
                      {category.intro && (
                        <p className="text-lg text-slate-700 leading-relaxed mb-8">{category.intro}</p>
                      )}
                      
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {category.products.map((product, productIndex) => (
                          <Card key={productIndex} className="hover:shadow-lg transition-shadow duration-300">
                            <CardHeader>
                              <CardTitle className="flex items-center space-x-2">
                                {product.icon && <span className="text-2xl">{product.icon}</span>}
                                <span className="text-lg">{product.name}</span>
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              {product.description && (
                                <p className="text-slate-600 mb-4">{product.description}</p>
                              )}
                              {product.applications && (
                                <div className="mb-4">
                                  <h5 className="font-semibold text-slate-800 mb-2">Applications:</h5>
                                  <p className="text-sm text-slate-600">{product.applications}</p>
                                </div>
                              )}
                              {product.benefits && (
                                <div className="mb-4">
                                  <h5 className="font-semibold text-slate-800 mb-2">Benefits:</h5>
                                  <ul className="space-y-1">
                                    {product.benefits.map((benefit, benefitIndex) => (
                                      <li key={benefitIndex} className="flex items-start space-x-2 text-sm">
                                        <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                        <span className="text-slate-600">{benefit}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              {product.grades && (
                                <div>
                                  <h5 className="font-semibold text-slate-800 mb-2">Available Grades:</h5>
                                  <div className="flex flex-wrap gap-2">
                                    {product.grades.map((grade, gradeIndex) => (
                                      <Badge key={gradeIndex} variant="secondary" className="text-xs">
                                        {grade}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              )}
                              {product.items && (
                                <ul className="space-y-2">
                                  {product.items.map((item, itemIndex) => (
                                    <li key={itemIndex} className="flex items-start space-x-2 text-sm">
                                      <ArrowRight className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                      <span className="text-slate-600">{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      ))}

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