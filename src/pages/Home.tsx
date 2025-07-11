
import React from 'react';
import { ChevronRight, Fuel, Wrench, Beaker, Users, Recycle, Leaf, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const Home = () => {
  const solutions = [
    {
      icon: Fuel,
      title: 'Fuel Solutions',
      description: 'Advanced renewable and conventional fuel solutions for diverse applications.',
    },
    {
      icon: Wrench,
      title: 'Lubricants',
      description: 'High-performance industrial and automotive lubricants for optimal efficiency.',
    },
    {
      icon: Beaker,
      title: 'Specialty Chemicals',
      description: 'Innovative chemical solutions for oil & gas, water treatment, and manufacturing.',
    },
    {
      icon: Users,
      title: 'Technical Consultancy',
      description: 'Expert technical guidance and consulting services for complex challenges.',
    },
  ];

  const sustainability = [
    {
      icon: Recycle,
      title: 'Circular Packaging',
      description: 'Sustainable packaging solutions that minimize environmental impact.',
    },
    {
      icon: Fuel,
      title: 'Base Oil Recycling',
      description: 'Advanced recycling processes for sustainable oil management.',
    },
    {
      icon: Leaf,
      title: 'Biofuels',
      description: 'Clean, renewable fuel alternatives for a greener future.',
    },
    {
      icon: Beaker,
      title: 'Innovation',
      description: 'Cutting-edge research and development in sustainable technologies.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-r from-adinos-navy to-adinos-green">
        <div className="absolute inset-0 hero-overlay"></div>
        
        {/* Background Video/GIF placeholder */}
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Industrial background"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Powering Progress, Sustaining the Planet
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Smart energy, advanced chemicals, and sustainable systems — delivered globally, with purpose.
          </p>
          <Button 
            size="lg" 
            className="bg-adinos-green hover:bg-green-600 text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105"
          >
            Discover Our Solutions
            <ChevronRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Company Intro */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-adinos-navy mb-8">
              Leading the Future of Energy
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              At Adinos, we deliver performance-driven, environmentally conscious solutions that power industries 
              while protecting our planet. Our comprehensive portfolio spans renewable fuels, advanced lubricants, 
              specialty chemicals, and technical consultancy services, all designed to meet the evolving needs of 
              a sustainable future.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              With decades of expertise and a commitment to innovation, we bridge the gap between traditional 
              energy solutions and tomorrow's sustainable technologies.
            </p>
          </div>
        </div>
      </section>

      {/* Our Solutions */}
      <section className="py-20 bg-adinos-lightGray">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-adinos-navy mb-4">Our Solutions</h2>
            <p className="text-lg text-gray-600">
              Comprehensive solutions tailored to your industry needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {solutions.map((solution, index) => (
              <Card key={index} className="hover-scale bg-white shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <solution.icon className="w-12 h-12 text-adinos-green mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-adinos-navy mb-3">
                    {solution.title}
                  </h3>
                  <p className="text-gray-600">
                    {solution.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Global Sourcing */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-adinos-navy mb-6">
                Global Sourcing Excellence
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                We strategically deliver oil and chemical solutions by leveraging technical expertise, 
                global partnerships, and innovative supply chain management. Our worldwide network ensures 
                reliable access to premium products while maintaining the highest quality standards.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                From sourcing raw materials to delivering finished products, we optimize every step 
                of the process to provide cost-effective, sustainable solutions that meet your specific requirements.
              </p>
              <Button className="bg-adinos-navy hover:bg-blue-800 text-white">
                Learn More About Our Network
              </Button>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Global network"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="py-20 gradient-bg text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Sustainability at Our Core</h2>
            <p className="text-lg opacity-90">
              Building a sustainable future through innovative solutions and responsible practices
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sustainability.map((item, index) => (
              <div key={index} className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-6 hover-scale">
                <item.icon className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="opacity-90">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CSR Initiative - Jeevanam */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-adinos-navy mb-8">
              Jeevanam Initiative
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              Our commitment to Corporate Social Responsibility extends beyond business through our 
              Jeevanam initiative, focusing on creating positive impact in communities and environment.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <Heart className="w-12 h-12 text-adinos-green mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-adinos-navy mb-3">Animal Rescue</h3>
                <p className="text-gray-600">
                  Supporting wildlife conservation and animal welfare programs in local communities.
                </p>
              </div>
              <div className="text-center">
                <Users className="w-12 h-12 text-adinos-green mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-adinos-navy mb-3">Community Care</h3>
                <p className="text-gray-600">
                  Empowering communities through education, healthcare, and sustainable development initiatives.
                </p>
              </div>
              <div className="text-center">
                <Leaf className="w-12 h-12 text-adinos-green mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-adinos-navy mb-3">Greenery Projects</h3>
                <p className="text-gray-600">
                  Environmental restoration and green space development for healthier ecosystems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
