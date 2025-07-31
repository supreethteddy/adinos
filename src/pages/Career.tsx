import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Users, Lightbulb, Globe, Heart } from 'lucide-react';

const Career = () => {
  const values = [
    {
      icon: Users,
      title: 'Collaborative Excellence',
      description: 'Work with passionate professionals who share a commitment to innovation and sustainability.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation & Growth',
      description: 'Contribute to cutting-edge solutions that shape the future of energy and chemicals.',
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description: 'Make a difference on a worldwide scale through sustainable industrial solutions.',
    },
    {
      icon: Heart,
      title: 'Purpose-Driven Work',
      description: 'Be part of something meaningful that balances progress with environmental responsibility.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent">
                Join the Momentum at Adinos
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Where Purpose Meets Progress
            </p>
            <p className="text-lg mb-8 max-w-3xl mx-auto leading-relaxed">
              At Adinos, we're not just building a company — we're building a sustainable future. Join our team of innovators, problem-solvers, and change-makers who are committed to creating solutions that power industries while respecting the planet.
            </p>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              Why Choose Adinos?
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Be part of a team that's redefining what it means to be a responsible industry leader.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {values.map((value, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 bg-gradient-to-br from-white to-gray-50">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{value.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8">
              Our Culture
            </h2>
            <div className="prose prose-lg mx-auto text-slate-700 leading-relaxed">
              <p className="text-xl mb-6">
                At Adinos, we believe that the best work happens when people feel valued, challenged, and inspired.
              </p>
              <div className="grid md:grid-cols-2 gap-8 text-left">
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">Innovation First</h3>
                  <p className="mb-6">
                    We encourage creative thinking and provide the resources and support needed to turn great ideas into reality.
                  </p>
                  
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">Sustainability Mindset</h3>
                  <p>
                    Every decision we make considers its impact on the environment and future generations.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">Continuous Learning</h3>
                  <p className="mb-6">
                    We invest in our people's growth through training, mentorship, and opportunities to expand their skills.
                  </p>
                  
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">Work-Life Balance</h3>
                  <p>
                    We understand that great work requires a healthy balance between professional and personal life.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions Placeholder */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8">
              Current Opportunities
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              We're always looking for talented individuals who share our passion for sustainable innovation. While we may not have specific openings listed right now, we're interested in hearing from exceptional candidates.
            </p>
            
            <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-4">
                  Think You'd Be a Great Fit?
                </h3>
                <p className="text-lg text-slate-700 mb-6">
                  We're always interested in connecting with talented professionals who align with our values and vision. Send us your CV and tell us why you'd like to be part of the Adinos family.
                </p>
                
                <div className="flex items-center justify-center space-x-3 text-blue-700 font-semibold">
                  <Mail className="h-6 w-6" />
                  <span className="text-xl">connect@adinosnewgen.com</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-indigo-900 to-purple-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Make an Impact?
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Join us in creating a future where industry and sustainability work hand in hand. Your next career move could be the one that changes everything.
          </p>
          <Button 
            size="lg" 
            className="bg-white text-indigo-900 hover:bg-gray-100"
            onClick={() => window.location.href = 'mailto:connect@adinosnewgen.com?subject=Career Inquiry - Adinos'}
          >
            <Mail className="mr-2 h-5 w-5" />
            Get in Touch
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Career;