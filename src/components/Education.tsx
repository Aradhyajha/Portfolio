import React from 'react';
import { GraduationCap, Calendar } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'B.Tech in Electronics & Communication Engineering',
      institution: 'North Eastern Hill University',
      duration: 'June 2021 – June 2025',
      gpa: '8.82',
      type: 'University'
    },
    {
      degree: 'Class 12th',
      institution: 'Regional Secondary School, Madhubani',
      duration: 'June 2020 – July 2021',
      gpa: '8.0',
      type: 'School'
    }
  ];

  return (
    <section id="education" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Education</h2>
          <div className="w-20 h-1 bg-blue-400 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div
                key={index}
                className="bg-gray-900 rounded-xl p-8 hover:shadow-2xl transition-all duration-300 border border-gray-700 hover:border-blue-500/30"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <div className="p-3 bg-blue-600 rounded-lg mr-4">
                        <GraduationCap size={24} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-1">
                          {edu.degree}
                        </h3>
                        <p className="text-blue-400 text-lg font-medium">
                          {edu.institution}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end mt-4 md:mt-0">
                    <div className="flex items-center text-gray-400 mb-2">
                      <Calendar size={16} className="mr-2" />
                      <span className="text-sm">{edu.duration}</span>
                    </div>
                    <div className="bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      GPA: {edu.gpa}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;