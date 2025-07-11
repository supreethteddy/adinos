
import React from 'react';
import { Target, Eye, Award, Recycle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const pillars = [
    {
      icon: Award,
      title: 'Performance',
      description: 'Delivering exceptional quality and reliability in every product and service we provide.'
    },
    {
      icon: Target,
      title: 'Innovation',
      description: 'Pioneering new technologies and solutions to meet evolving industry challenges.'
    },
    {
      icon: Recycle,
      title: 'Circularity',
      description: 'Embracing circular economy principles to minimize waste and maximize resource efficiency.'
    },
    {
      icon: Eye,
      title: 'Delivery',
      description: 'Ensuring timely, efficient delivery of solutions that exceed customer expectations.'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 gradient-bg text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">Who We Are</h1>
            <p className="text-xl opacity-90">
              A forward-thinking petroleum company committed to sustainable energy solutions 
              and environmental stewardship.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-adinos-navy mb-6">Our Story</h2>
              <p className="text-lg text-gray-700 mb-6">
                Founded with a vision to transform the petroleum industry, Adinos has grown from a 
                small energy company to a global leader in sustainable petroleum products and services. 
                Our journey began with a simple belief: that energy companies have a responsibility 
                to power progress while protecting our planet.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Over the years, we have built a reputation for excellence, innovation, and reliability. 
                Our team of experts combines decades of industry experience with cutting-edge technology 
                to deliver solutions that meet the highest standards of quality and sustainability.
              </p>
              <p className="text-lg text-gray-700">
                Today, Adinos serves clients across multiple industries, providing them with the 
                energy solutions they need to succeed while contributing to a more sustainable future.
              </p>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Our journey"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-adinos-lightGray">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card className="bg-white shadow-lg">
              <CardContent className="p-8">
                <Eye className="w-12 h-12 text-adinos-green mb-4" />
                <h3 className="text-2xl font-bold text-adinos-navy mb-4">Our Vision</h3>
                <p className="text-gray-700 text-lg">
                  To be the global leader in sustainable petroleum solutions, pioneering innovations 
                  that power economic growth while preserving environmental integrity for future generations.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-white shadow-lg">
              <CardContent className="p-8">
                <Target className="w-12 h-12 text-adinos-green mb-4" />
                <h3 className="text-2xl font-bold text-adinos-navy mb-4">Our Mission</h3>
                <p className="text-gray-700 text-lg">
                  To deliver high-performance, environmentally responsible petroleum products and services 
                  that enable our clients to achieve their goals while contributing to a sustainable, 
                  circular economy.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Pillars */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-adinos-navy mb-4">Our Pillars</h2>
            <p className="text-lg text-gray-600">
              The fundamental principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pillar, index) => (
              <Card key={index} className="hover-scale bg-white shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <pillar.icon className="w-12 h-12 text-adinos-green mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-adinos-navy mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-gray-600">
                    {pillar.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ReLoop Initiative */}
      <section className="py-20 gradient-bg text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8">ReLoop Initiative</h2>
            <p className="text-xl mb-8 opacity-90">
              Our flagship sustainability program transforming waste into valuable resources
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4">Circular Economy</h3>
                <p className="opacity-90">
                  ReLoop transforms traditional linear business models into circular systems, 
                  where waste becomes input for new products, reducing environmental impact 
                  and creating economic value.
                </p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4">Innovation Focus</h3>
                <p className="opacity-90">
                  Through advanced recycling technologies and sustainable processes, 
                  ReLoop demonstrates how the petroleum industry can lead in environmental stewardship 
                  while maintaining operational excellence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Summary */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-adinos-navy mb-8">Leadership Excellence</h2>
            <p className="text-lg text-gray-700 mb-8">
              Our leadership team brings together decades of industry expertise, innovative thinking, 
              and a shared commitment to sustainable business practices. With backgrounds spanning 
              petroleum engineering, environmental science, and business strategy, our leaders 
              guide Adinos toward a future where energy and environmental responsibility go hand in hand.
            </p>
            <p className="text-lg text-gray-700">
              Under their guidance, Adinos continues to set new standards for excellence in the 
              petroleum industry while pioneering solutions for tomorrow's energy challenges.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
