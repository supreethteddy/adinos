
import React from 'react';
import { Fuel, Wrench, Beaker, Users, Recycle, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Products = () => {
  const products = [
    {
      icon: Fuel,
      title: 'Fuel Solutions',
      description: 'Comprehensive range of renewable and conventional fuel solutions designed for optimal performance and environmental compliance.',
      features: [
        'Renewable diesel and biodiesel blends',
        'High-performance aviation fuels',
        'Marine fuel solutions',
        'Custom fuel additives'
      ],
      image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: Wrench,
      title: 'Lubricants',
      description: 'Advanced lubricant technologies for industrial and automotive applications, engineered for maximum efficiency and equipment protection.',
      features: [
        'Industrial gear oils',
        'Automotive engine oils',
        'Hydraulic fluids',
        'Specialty greases'
      ],
      image: 'https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: Beaker,
      title: 'Specialty Chemicals',
      description: 'Innovative chemical solutions for oil & gas operations, water treatment, and manufacturing processes.',
      features: [
        'Drilling fluids and additives',
        'Water treatment chemicals',
        'Process chemicals',
        'Custom formulations'
      ],
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: Users,
      title: 'Consultancy Services',
      description: 'Expert technical consulting and engineering services to optimize operations and implement sustainable solutions.',
      features: [
        'Process optimization',
        'Environmental compliance',
        'Technology integration',
        'Sustainability planning'
      ],
      image: 'https://images.unsplash.com/photo-1500673922987-e212871fec22?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: Recycle,
      title: 'Recycled Oils & Circular Products',
      description: 'Sustainable circular economy solutions including recycled base oils and reprocessed petroleum products.',
      features: [
        'Recycled base oils',
        'Reprocessed lubricants',
        'Waste oil recovery',
        'Circular packaging solutions'
      ],
      image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 gradient-bg text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">Our Products & Services</h1>
            <p className="text-xl opacity-90">
              Comprehensive solutions engineered for performance, sustainability, and innovation
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {products.map((product, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <Card className="bg-white shadow-lg border-0">
                    <CardHeader>
                      <div className="flex items-center mb-4">
                        <product.icon className="w-8 h-8 text-adinos-green mr-3" />
                        <CardTitle className="text-2xl text-adinos-navy">{product.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 mb-6 text-lg">
                        {product.description}
                      </p>
                      
                      <div className="mb-6">
                        <h4 className="font-semibold text-adinos-navy mb-3">Key Features:</h4>
                        <ul className="space-y-2">
                          {product.features.map((feature, featureIndex) => (
                            <li key={featureIndex} className="flex items-start">
                              <ChevronRight className="w-4 h-4 text-adinos-green mr-2 mt-1 flex-shrink-0" />
                              <span className="text-gray-700">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <Button className="bg-adinos-green hover:bg-green-600 text-white">
                        Learn More
                        <ChevronRight className="ml-2 w-4 h-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </div>
                
                <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <img 
                    src={product.image}
                    alt={product.title}
                    className="rounded-lg shadow-lg w-full h-80 object-cover hover-scale"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-adinos-lightGray">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-adinos-navy mb-6">
              Ready to Explore Our Solutions?
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              Contact our team of experts to discuss how our products and services 
              can meet your specific requirements and sustainability goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-adinos-navy hover:bg-blue-800 text-white">
                Request Consultation
              </Button>
              <Button size="lg" variant="outline" className="border-adinos-green text-adinos-green hover:bg-adinos-green hover:text-white">
                Download Catalog
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
