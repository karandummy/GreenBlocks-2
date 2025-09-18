import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Shield, Building, ChevronRight } from 'lucide-react';

const HomePage = () => {
  const features = [
    {
      icon: <Leaf className="h-12 w-12 text-green-600" />,
      title: "Carbon Credit Trading",
      description: "Trade verified carbon credits on a secure blockchain platform with full transparency and traceability."
    },
    {
      icon: <Shield className="h-12 w-12 text-blue-600" />,
      title: "Regulatory Compliance",
      description: "Built-in compliance tools ensure all transactions meet international carbon credit standards."
    },
    {
      icon: <Building className="h-12 w-12 text-purple-600" />,
      title: "Project Development",
      description: "Support sustainable projects from development to credit generation with our comprehensive platform."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              The Future of Carbon Trading
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-green-100">
              Transparent, secure, and efficient carbon credit marketplace powered by blockchain technology
            </p>
            <div className="space-x-4">
              <Link
                to="/register"
                className="bg-white text-green-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
              >
                Get Started
              </Link>
              <Link
                to="/about"
                className="border-2 border-white text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-white hover:text-green-600 transition-colors inline-block"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose CarbonChain?
            </h2>
            <p className="text-xl text-gray-600">
              Experience the next generation of carbon credit trading
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">{feature.title}</h3>
                <p className="text-gray-600 text-center">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Join the Revolution?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Start trading carbon credits on the most advanced blockchain platform
          </p>
          <Link
            to="/register"
            className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors inline-flex items-center"
          >
            Register Now <ChevronRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;