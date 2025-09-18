import React from 'react';

const AboutPage = () => {
  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About CarbonChain</h1>
          <p className="text-xl text-gray-600">Building a sustainable future through blockchain technology</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 mb-6">
              CarbonChain is dedicated to revolutionizing the carbon credit market by providing a transparent, 
              secure, and efficient platform for trading verified carbon credits. We believe that blockchain 
              technology holds the key to creating a more accountable and effective carbon offset ecosystem.
            </p>
            <p className="text-gray-600">
              Our platform connects project developers, credit buyers, and regulatory bodies in a unified 
              marketplace that ensures integrity and promotes environmental sustainability.
            </p>
          </div>
          <div className="bg-green-50 p-8 rounded-xl">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Benefits</h3>
            <ul className="space-y-3">
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                <span className="text-gray-700">Transparent transaction history</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                <span className="text-gray-700">Reduced fraud and double counting</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                <span className="text-gray-700">Lower transaction costs</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                <span className="text-gray-700">Global accessibility</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                <span className="text-gray-700">Real-time verification</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-gray-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">1</div>
              <h3 className="text-lg font-semibold mb-2">Register & Verify</h3>
              <p className="text-gray-600">Create your account and verify your identity to join our platform</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">2</div>
              <h3 className="text-lg font-semibold mb-2">Trade Credits</h3>
              <p className="text-gray-600">Buy, sell, or develop carbon credits on our secure blockchain platform</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">3</div>
              <h3 className="text-lg font-semibold mb-2">Track Impact</h3>
              <p className="text-gray-600">Monitor your environmental impact with transparent reporting tools</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;