import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      skills: ['JavaScript', 'Python', 'Java', 'C++', 'HTML5', 'CSS3'],
      color: 'blue'
    },
    {
      title: 'Frontend',
      skills: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Material UI'],
      color: 'emerald'
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Express.js', 'Django', 'REST APIs', 'Microservices'],
      color: 'purple'
    },
    {
      title: 'Database & Cloud',
      skills: ['MongoDB', 'MySQL', 'Firebase', 'AWS Lambda', 'AWS EC2', 'AWS S3'],
      color: 'orange'
    },
    {
      title: 'AI/ML',
      skills: ['OpenAI API', 'LangChain', 'NumPy', 'Pandas', 'scikit-learn', 'TensorFlow', 'OpenCV'],
      color: 'pink'
    },
    {
      title: 'DevOps & Tools',
      skills: ['Git', 'Docker', 'Postman', 'GitHub Actions', 'Jenkins', 'Kubernetes'],
      color: 'cyan'
    },
    {
      title: 'Testing',
      skills: ['Jest', 'Mocha', 'Cypress'],
      color: 'yellow'
    },
    {
      title: 'Authentication',
      skills: ['JWT', 'OAuth2', 'Passport.js'],
      color: 'red'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-600 hover:bg-blue-700',
      emerald: 'bg-emerald-600 hover:bg-emerald-700',
      purple: 'bg-purple-600 hover:bg-purple-700',
      orange: 'bg-orange-600 hover:bg-orange-700',
      pink: 'bg-pink-600 hover:bg-pink-700',
      cyan: 'bg-cyan-600 hover:bg-cyan-700',
      yellow: 'bg-yellow-600 hover:bg-yellow-700',
      red: 'bg-red-600 hover:bg-red-700'
    };
    return colors[color as keyof typeof colors] || 'bg-gray-600 hover:bg-gray-700';
  };

  return (
    <section id="skills" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Technical Skills</h2>
          <div className="w-20 h-1 bg-blue-400 mx-auto"></div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {skillCategories.map((category, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-xl p-6 hover:shadow-2xl transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-white mb-4 text-center">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className={`px-3 py-2 rounded-full text-white text-sm font-medium transition-colors duration-300 ${getColorClasses(category.color)}`}
                    >
                      {skill}
                    </span>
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

export default Skills;