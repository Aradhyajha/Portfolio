import React from 'react';
import { ExternalLink, Github, Code2 } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'AI-Based Personalized Study Assistant',
      description: 'Final Year Project built with MERN Stack and OpenAI API to deliver AI-powered adaptive learning experiences. Features scalable backend on MongoDB Atlas with optimized REST APIs and authentication.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'OpenAI API', 'JWT'],
      category: 'AI/ML',
      status: 'In Development'
    },
    {
      title: 'RBAC System – Role-Based Access Control',
      description: 'Secure backend architecture with Express.js, JWT, MongoDB, and middleware-based role permissions. Implemented microservices for modular and scalable access control.',
      technologies: ['Express.js', 'MongoDB', 'JWT', 'Microservices', 'Redis'],
      category: 'Backend',
      status: 'Completed'
    },
    {
      title: 'iNotebook – Encrypted Note System',
      description: 'Built with MERN stack and AES encryption for secure data storage. Integrated authentication and CRUD operations with optimized RESTful APIs.',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'AES Encryption', 'REST API'],
      category: 'Full Stack',
      status: 'Completed'
    },
    {
      title: 'Sneakers E-Commerce Store',
      description: 'Full-featured backend with Express.js, MongoDB, and Stripe API for secure online payments. Created an admin dashboard for inventory and order management with React.js.',
      technologies: ['React.js', 'Express.js', 'MongoDB', 'Stripe API', 'Material UI'],
      category: 'E-Commerce',
      status: 'Completed'
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'AI/ML':
        return 'bg-purple-600';
      case 'Backend':
        return 'bg-blue-600';
      case 'Full Stack':
        return 'bg-emerald-600';
      case 'E-Commerce':
        return 'bg-orange-600';
      default:
        return 'bg-gray-600';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-emerald-600';
      case 'In Development':
        return 'bg-yellow-600';
      default:
        return 'bg-gray-600';
    }
  };

  return (
    <section id="projects" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Projects</h2>
          <div className="w-20 h-1 bg-blue-400 mx-auto"></div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-xl p-8 hover:shadow-2xl transition-all duration-300 hover:transform hover:-translate-y-1 border border-gray-700 hover:border-blue-500/30"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="p-3 bg-blue-600 rounded-lg mr-4">
                      <Code2 size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">
                        {project.title}
                      </h3>
                      <div className="flex items-center space-x-2">
                        <span className={`px-3 py-1 rounded-full text-white text-xs font-semibold ${getCategoryColor(project.category)}`}>
                          {project.category}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-white text-xs font-semibold ${getStatusColor(project.status)}`}>
                          {project.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-gray-300 leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-gray-700 text-blue-400 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center space-x-4">
                  <button className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-300">
                    <Github size={16} className="mr-2" />
                    Code
                  </button>
                  <button className="flex items-center px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors duration-300">
                    <ExternalLink size={16} className="mr-2" />
                    Demo
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;