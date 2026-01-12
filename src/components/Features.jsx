import React from 'react';
// Make sure these are installed via npm install lucide-react
import { Target, Zap, Layout, Shield, Cpu, Globe, BarChart3, Users, ArrowRight } from 'lucide-react';

const Features = () => {
  const featureList = [
    {
      icon: <Layout className="w-6 h-6 text-blue-600" />,
      title: "Modular Interface",
      description: "Customizable blocks that snap into place, allowing you to build your workspace exactly how you envision it.",
      color: "bg-blue-50"
    },
    {
      icon: <Shield className="w-6 h-6 text-emerald-600" />,
      title: "Enterprise Security",
      description: "Bank-grade encryption and multi-factor authentication protect your sensitive data.",
      color: "bg-emerald-50"
    },
    {
      icon: <Cpu className="w-6 h-6 text-purple-600" />,
      title: "AI Integration",
      description: "Harness the power of machine learning to automate repetitive tasks and surface deep project insights.",
      color: "bg-purple-50"
    }
  ];

  return (
    <section className="w-full py-24 bg-gray-50/50 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-purple-600 font-bold text-sm uppercase tracking-widest mb-3">
            Capabilities
          </h2>
          <p className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Everything you need to scale
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featureList.map((feature, index) => (
            <div 
              key={index}
              className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-12 h-12 ${feature.color} rounded-2xl flex items-center justify-center mb-6`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;