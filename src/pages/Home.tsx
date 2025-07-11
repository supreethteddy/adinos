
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
    <div className="overflow-hidden">
      {/* Hero Section with Parallax */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-adinos-navy via-blue-800 to-adinos-green">
        <div className="absolute inset-0 hero-overlay animate-pulse"></div>
        
        {/* Background with Parallax Effect */}
        <div className="absolute inset-0 opacity-20">
          <img 
            src="/lovable-uploads/231ab981-06e0-4c14-bc3a-bdccacc5e372.png"
            alt="Adinos sustainability"
            className="w-full h-full object-cover animate-fade-in"
          />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-green-100 to-green-200 bg-clip-text text-transparent animate-[fade-in_1s_ease-out]">
            Powering Progress, Sustaining the Planet
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 animate-[fade-in_1.5s_ease-out]">
            Smart energy, advanced chemicals, and sustainable systems — delivered globally, with purpose.
          </p>
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-adinos-green to-green-600 hover:from-green-600 hover:to-adinos-green text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-500 hover:scale-110 hover:shadow-2xl animate-[fade-in_2s_ease-out] transform"
          >
            Discover Our Solutions
            <ChevronRight className="ml-2 w-5 h-5 animate-bounce" />
          </Button>
        </div>

        {/* Floating Elements */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight className="w-8 h-8 text-white rotate-90" />
        </div>
      </section>

      {/* Company Intro with Image */}
      <section className="py-20 bg-gradient-to-r from-white via-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-adinos-green/5 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-[slide-in-left_1s_ease-out]">
              <h2 className="text-4xl font-bold text-adinos-navy mb-8 bg-gradient-to-r from-adinos-navy to-blue-600 bg-clip-text text-transparent">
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
            <div className="animate-[slide-in-right_1s_ease-out]">
              <img 
                src="/lovable-uploads/3a979b47-58b8-42a4-9f10-7c0fc64c5ad3.png"
                alt="Adinos facility"
                className="rounded-lg shadow-2xl w-full h-96 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Solutions with Enhanced Animation */}
      <section className="py-20 bg-gradient-to-br from-adinos-lightGray via-white to-adinos-lightGray relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-adinos-navy/5 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 animate-[fade-in_1s_ease-out]">
            <h2 className="text-4xl font-bold text-adinos-navy mb-4 bg-gradient-to-r from-adinos-navy via-blue-700 to-adinos-green bg-clip-text text-transparent">
              Our Solutions
            </h2>
            <p className="text-lg text-gray-600">
              Comprehensive solutions tailored to your industry needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {solutions.map((solution, index) => (
              <Card 
                key={index} 
                className="hover-scale bg-gradient-to-br from-white to-gray-50 shadow-lg hover:shadow-2xl transition-all duration-500 border-0 hover:border-adinos-green/20 animate-[fade-in_1s_ease-out] group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="relative mb-4">
                    <solution.icon className="w-12 h-12 text-adinos-green mx-auto group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-adinos-green/10 rounded-full blur-xl group-hover:bg-adinos-green/20 transition-all duration-300"></div>
                  </div>
                  <h3 className="text-xl font-semibold text-adinos-navy mb-3 group-hover:text-adinos-green transition-colors duration-300">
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

      {/* Global Sourcing with Fuel Station Image */}
      <section className="py-20 bg-gradient-to-r from-white via-green-50/30 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-adinos-green/5 via-transparent to-adinos-navy/5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-[slide-in-left_1s_ease-out]">
              <img 
                src="/lovable-uploads/6d7f4c96-4250-409c-ade1-47e0941ead7a.png"
                alt="Adinos fuel station"
                className="rounded-lg shadow-2xl w-full h-96 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="animate-[slide-in-right_1s_ease-out]">
              <h2 className="text-4xl font-bold text-adinos-navy mb-6 bg-gradient-to-r from-adinos-navy to-adinos-green bg-clip-text text-transparent">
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
              <Button className="bg-gradient-to-r from-adinos-navy to-blue-700 hover:from-blue-700 hover:to-adinos-navy text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                Learn More About Our Network
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Section with Enhanced Gradients */}
      <section className="py-20 bg-gradient-to-br from-adinos-navy via-blue-800 to-adinos-green text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 animate-[fade-in_1s_ease-out]">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white via-green-100 to-white bg-clip-text text-transparent">
              Sustainability at Our Core
            </h2>
            <p className="text-lg opacity-90">
              Building a sustainable future through innovative solutions and responsible practices
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sustainability.map((item, index) => (
              <div 
                key={index} 
                className="text-center bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-sm rounded-lg p-6 hover-scale group border border-white/10 hover:border-white/30 transition-all duration-500 animate-[fade-in_1s_ease-out]"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="relative mb-4">
                  <item.icon className="w-12 h-12 mx-auto group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-white/10 rounded-full blur-xl group-hover:bg-white/20 transition-all duration-300"></div>
                </div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-green-200 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CSR Initiative - Jeevanam with Team Image */}
      <section className="py-20 bg-gradient-to-r from-white via-blue-50/30 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-adinos-green/5 via-transparent to-adinos-navy/5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-12 animate-[fade-in_1s_ease-out]">
              <img 
                src="/lovable-uploads/4db54b4f-a05f-4fd8-aa54-ac82617aecf6.png"
                alt="Adinos team"
                className="rounded-lg shadow-2xl w-full h-64 object-cover hover:scale-105 transition-transform duration-500 mb-8"
              />
            </div>
            
            <h2 className="text-4xl font-bold text-adinos-navy mb-8 bg-gradient-to-r from-adinos-navy via-blue-700 to-adinos-green bg-clip-text text-transparent animate-[fade-in_1s_ease-out]">
              Jeevanam Initiative
            </h2>
            <p className="text-lg text-gray-700 mb-8 animate-[fade-in_1.2s_ease-out]">
              Our commitment to Corporate Social Responsibility extends beyond business through our 
              Jeevanam initiative, focusing on creating positive impact in communities and environment.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center group animate-[fade-in_1s_ease-out]" style={{ animationDelay: '0.2s' }}>
                <div className="relative mb-4">
                  <Heart className="w-12 h-12 text-adinos-green mx-auto group-hover:scale-110 transition-all duration-300" />
                  <div className="absolute inset-0 bg-adinos-green/10 rounded-full blur-xl group-hover:bg-adinos-green/20 transition-all duration-300"></div>
                </div>
                <h3 className="text-xl font-semibold text-adinos-navy mb-3 group-hover:text-adinos-green transition-colors duration-300">
                  Animal Rescue
                </h3>
                <p className="text-gray-600">
                  Supporting wildlife conservation and animal welfare programs in local communities.
                </p>
              </div>
              <div className="text-center group animate-[fade-in_1s_ease-out]" style={{ animationDelay: '0.4s' }}>
                <div className="relative mb-4">
                  <Users className="w-12 h-12 text-adinos-green mx-auto group-hover:scale-110 transition-all duration-300" />
                  <div className="absolute inset-0 bg-adinos-green/10 rounded-full blur-xl group-hover:bg-adinos-green/20 transition-all duration-300"></div>
                </div>
                <h3 className="text-xl font-semibold text-adinos-navy mb-3 group-hover:text-adinos-green transition-colors duration-300">
                  Community Care
                </h3>
                <p className="text-gray-600">
                  Empowering communities through education, healthcare, and sustainable development initiatives.
                </p>
              </div>
              <div className="text-center group animate-[fade-in_1s_ease-out]" style={{ animationDelay: '0.6s' }}>
                <div className="relative mb-4">
                  <Leaf className="w-12 h-12 text-adinos-green mx-auto group-hover:scale-110 transition-all duration-300" />
                  <div className="absolute inset-0 bg-adinos-green/10 rounded-full blur-xl group-hover:bg-adinos-green/20 transition-all duration-300"></div>
                </div>
                <h3 className="text-xl font-semibold text-adinos-navy mb-3 group-hover:text-adinos-green transition-colors duration-300">
                  Greenery Projects
                </h3>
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
