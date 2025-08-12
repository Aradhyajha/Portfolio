import React from 'react';
import { Code2, Database, Cloud, Brain } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Code2 className="text-blue-400" size={24} />,
      title: 'Full Stack Development',
      description: 'MERN Stack, Django, and modern web technologies'
    },
    {
      icon: <Database className="text-emerald-400" size={24} />,
      title: 'API & Microservices',
      description: 'REST APIs, authentication, and scalable architecture'
    },
    {
      icon: <Cloud className="text-purple-400" size={24} />,
      title: 'Cloud Deployment',
      description: 'AWS, CI/CD pipelines, and DevOps practices'
    },
    {
      icon: <Brain className="text-orange-400" size={24} />,
      title: 'AI/ML Integration',
      description: 'OpenAI API, LangChain, and intelligent applications'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-400 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800 rounded-2xl p-8 md:p-12 mb-12">
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Results-driven Full Stack Developer with expertise in MERN Stack, Django, REST API 
              Development, Microservices Architecture, and AI/ML Integration. I specialize in building 
              high-performance, scalable, and secure applications with React.js, Node.js, Express.js, 
              MongoDB, AWS, and cloud-native deployments.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Skilled in Agile development, CI/CD pipelines, responsive UI design, and API integration, 
              I consistently deliver measurable results in performance optimization and user experience. 
              My passion lies in creating innovative solutions that bridge the gap between cutting-edge 
              technology and real-world applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-xl p-6 hover:bg-gray-700 transition-colors duration-300"
              >
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-gray-700 rounded-lg mr-4">
                    {highlight.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white">
                    {highlight.title}
                  </h3>
                </div>
                <p className="text-gray-400">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;