import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Recycle, ArrowUpDown, Droplets, Heart, CheckCircle2, Gift, FileText, Truck, Sparkles } from 'lucide-react';

const Sustainability = () => {
  const reloopCircularFeatures = [
    {
      icon: Gift,
      title: 'Earn While You Return',
      description: 'Receive savings or credits when you return used packaging — sustainability that pays back.',
    },
    {
      icon: FileText,
      title: 'Certified Circular Partner',
      description: 'Be recognized for doing the right thing. Our program honors clients who commit to responsible reuse.',
    },
    {
      icon: CheckCircle2,
      title: 'Track Your Impact',
      description: 'See how many drums you\'ve returned — and the carbon footprint you\'ve helped reduce.',
    },
    {
      icon: Truck,
      title: 'Smart Reverse Logistics',
      description: 'We streamline pickups and return routes to reduce your effort and environmental load.',
    },
    {
      icon: Sparkles,
      title: 'Cleaned. Checked. Reused.',
      description: 'Every container is carefully inspected and restored — safe, compliant, and ready for its next journey.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white to-green-300 bg-clip-text text-transparent">
                Sustainability at the Core
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-green-100">
              Moving Industry, Respecting Earth
            </p>
            <p className="text-lg mb-8 max-w-3xl mx-auto leading-relaxed">
              At Adinos, we don't just create fuel and chemical solutions — we create impact. Sustainability drives our innovation, our partnerships, and our commitment to circularity, clean energy, and community care.
            </p>
          </div>
        </div>
      </section>

      {/* ReLoop Introduction */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <Recycle className="h-16 w-16 text-green-600 mr-4" />
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800">
                ♻️ Adinos ReLoop — Circular Thinking. In Motion.
              </h2>
            </div>
            <div className="prose prose-lg mx-auto text-slate-700 leading-relaxed">
              <p className="text-xl mb-6">
                At Adinos, sustainability isn't just a commitment — it's a mindset.
              </p>
              <p className="mb-6">
                Adinos ReLoop is our circularity platform built to minimize waste, regenerate resources, and build a smarter, cleaner industrial future.
              </p>
              <p className="text-lg font-medium text-green-700">
                We bring this vision to life through two powerful pillars:
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Circular Packaging */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center mb-6">
                <Recycle className="h-12 w-12 text-green-600 mr-4" />
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800">
                  🛢️ Adinos ReLoop = Circular Packaging
                </h2>
              </div>
              <p className="text-lg text-slate-700 leading-relaxed max-w-4xl mx-auto">
                We recover used MS and HDPE drums and IBCs from customers, then clean, inspect, and restore them to meet high safety and compliance standards. This simple yet powerful act keeps packaging out of landfills, reduces demand for virgin materials, and rewards customers for participating in responsible reuse.
              </p>
            </div>

            <div className="mb-12">
              <h3 className="text-2xl font-bold text-slate-800 text-center mb-8">
                How ReLoop Makes a Difference
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {reloopCircularFeatures.map((feature, index) => (
                  <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white border-green-200">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <feature.icon className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="text-lg font-bold text-slate-800 mb-3">{feature.title}</h4>
                      <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Base Oil Recovery */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center mb-6">
                <ArrowUpDown className="h-12 w-12 text-blue-600 mr-4" />
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
                  🔁 Adinos ReLoop = Base Oil Recovery & Regeneration
                </h2>
              </div>
            </div>

            <div className="prose prose-lg mx-auto text-slate-700 leading-relaxed text-center">
              <p className="mb-6">
                Used base oils don't have to go to waste. At Adinos, we recover and re-refine these valuable resources using advanced filtration and treatment methods.
              </p>
              <p className="mb-6">
                The result? High-quality, performance-ready base oils that help reduce carbon emissions, conserve natural resources, and extend the life of hydrocarbon materials.
              </p>
              <p className="text-lg font-medium text-blue-700">
                Through this closed-loop process, we transform used oil into a new opportunity — reducing dependency on virgin oil and making sustainability a smart operational choice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why It Matters - ReLoop */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8">
              🧭 Why It Matters
            </h2>
            <div className="prose prose-lg mx-auto text-slate-700 leading-relaxed">
              <p className="text-xl mb-6">
                Every reused container. Every drop of reclaimed oil.
              </p>
              <p className="text-lg font-medium text-green-700">
                Each step in our circular loop reduces waste, lowers carbon impact, and moves us closer to a regenerative future — where doing better for the planet also means doing better for business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Jeevanam Section */}
      <section className="py-20 bg-gradient-to-br from-yellow-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center mb-6">
                <Heart className="h-16 w-16 text-yellow-600 mr-4" />
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
                  💛 Jeevanam — Life with Dignity. Compassion in Action.
                </h2>
              </div>
            </div>

            <div className="mb-12">
              <h3 className="text-2xl font-bold text-yellow-700 text-center mb-8">
                The Heart of Adinos
              </h3>
              <div className="prose prose-lg mx-auto text-slate-700 leading-relaxed">
                <p className="mb-6">
                  At Adinos, responsibility doesn't end with sustainability — it begins with humanity.
                </p>
                <p className="mb-6">
                  Jeevanam, our CSR initiative, is the soul of our journey — a quiet, unwavering promise to care for those who are unseen, unheard, and often forgotten.
                </p>
                <p className="mb-6 text-lg font-medium">
                  We walk beside the vulnerable — not to fix, but simply to be there.
                </p>
                <div className="text-center mb-6">
                  <p className="italic text-amber-700">
                    A warm meal for someone in need. A gentle rescue for an animal in pain.
                  </p>
                  <p className="italic text-amber-700">
                    A sapling planted in dry earth. A final goodbye for a soul with no one else.
                  </p>
                </div>
                <p className="text-center font-medium">
                  No spotlight. No noise. Just quiet presence where it's needed most.
                </p>
              </div>
            </div>

            <div className="text-center">
              <h3 className="text-2xl font-bold text-yellow-700 mb-6">
                🧭 Why It Matters
              </h3>
              <div className="prose prose-lg mx-auto text-slate-700 leading-relaxed">
                <p className="mb-6">
                  Because true progress isn't just measured in products or profits — it's measured in how gently we care for one another along the way.
                </p>
                <p className="mb-6">
                  Jeevanam is not an initiative — it's a way of being.
                </p>
                <p className="text-lg font-medium text-yellow-700">
                  A quiet reminder that even in an industrial world, compassion still matters. That dignity, kindness, and presence are the most human things we can offer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-green-900 to-emerald-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join Us in Building a Sustainable Future
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Together, we can create a world where industry thrives in harmony with nature, and where every action contributes to a cleaner, more compassionate tomorrow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-green-900 hover:bg-gray-100">
              Learn About ReLoop
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Partner With Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sustainability;