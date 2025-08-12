import React from 'react';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Software Developer Intern',
      company: 'TechMertia',
      location: 'Remote',
      duration: 'Apr 2025 – Present',
      type: 'Current',
      achievements: [
        'Built interactive EMS dashboards with Flutter, integrated with Node.js REST APIs to display live system metrics',
        'Reduced system alert latency by 30% through event-driven architecture',
        'Delivered real-time parking alert solution using microservices and API integration'
      ]
    },
    {
      title: 'Software Developer Intern',
      company: 'Wyreflow Technology',
      location: 'Remote',
      duration: 'Oct 2024 – Nov 2024',
      type: 'Completed',
      achievements: [
        'Developed scalable RESTful APIs with Express.js and MongoDB, boosting data retrieval speed by 50%',
        'Implemented JWT authentication, role-based access control, and Redis caching for security and performance',
        'Designed and deployed responsive UIs using React.js and Material UI'
      ]
    },
    {
      title: 'Developer (Sign Language Recognition Project)',
      company: 'National Informatics Center (NCERT)',
      location: 'Shillong',
      duration: 'June 23, 2025 – June 27, 2025',
      type: 'Project',
      achievements: [
        'Developed and deployed a machine learning-powered sign language recognition system using Python, TensorFlow, and OpenCV for real-time gesture detection',
        'Improved accuracy by 15% through advanced model training, data preprocessing, and hyperparameter optimization',
        'Integrated AI outputs with a secure web interface, enabling real-time sign-to-text conversion for accessibility solutions'
      ]
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Current':
        return 'bg-emerald-600';
      case 'Completed':
        return 'bg-blue-600';
      case 'Project':
        return 'bg-purple-600';
      default:
        return 'bg-gray-600';
    }
  };

  return (
    <section id="experience" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Experience</h2>
          <div className="w-20 h-1 bg-blue-400 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="bg-gray-900 rounded-xl p-8 hover:shadow-2xl transition-all duration-300 border border-gray-700 hover:border-blue-500/30"
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <div className="p-3 bg-blue-600 rounded-lg mr-4">
                        <Briefcase size={24} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-1">
                          {exp.title}
                        </h3>
                        <p className="text-blue-400 text-lg font-medium">
                          {exp.company}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-start lg:items-end mt-4 lg:mt-0 space-y-2">
                    <div className={`px-4 py-2 rounded-full text-white text-sm font-semibold ${getTypeColor(exp.type)}`}>
                      {exp.type}
                    </div>
                    <div className="flex items-center text-gray-400 text-sm">
                      <Calendar size={16} className="mr-2" />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center text-gray-400 text-sm">
                      <MapPin size={16} className="mr-2" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {exp.achievements.map((achievement, achIndex) => (
                    <div key={achIndex} className="flex items-start">
                      <ChevronRight size={16} className="text-blue-400 mt-1 mr-3 flex-shrink-0" />
                      <p className="text-gray-300 leading-relaxed">
                        {achievement}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;