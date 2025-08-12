import React from 'react';
import { Trophy, Target, Users, GitBranch } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      icon: <Target className="text-blue-400" size={32} />,
      title: 'Problem Solving Excellence',
      description: 'Solved 500+ problems on LeetCode and 715+ on Coding Ninjas',
      stats: '1215+ Problems Solved',
      color: 'blue'
    },
    {
      icon: <Trophy className="text-yellow-400" size={32} />,
      title: 'Top 5% Performer',
      description: 'Ranked in top 5% in JavaScript and React.js competitive challenges',
      stats: 'Top 5% Global Ranking',
      color: 'yellow'
    },
    {
      icon: <Users className="text-emerald-400" size={32} />,
      title: 'Tech Speaker',
      description: 'Delivered talks at GDG events on Full Stack Development, AI/ML Integration, and Cloud Deployment',
      stats: 'Multiple Tech Talks',
      color: 'emerald'
    },
    {
      icon: <GitBranch className="text-purple-400" size={32} />,
      title: 'Open Source Contributor',
      description: 'Contributed to open-source projects including AI-powered tools and real-time chat applications',
      stats: 'Active Contributor',
      color: 'purple'
    }
  ];

  const getBackgroundColor = (color: string) => {
    switch (color) {
      case 'blue':
        return 'bg-blue-600/10 border-blue-500/20';
      case 'yellow':
        return 'bg-yellow-600/10 border-yellow-500/20';
      case 'emerald':
        return 'bg-emerald-600/10 border-emerald-500/20';
      case 'purple':
        return 'bg-purple-600/10 border-purple-500/20';
      default:
        return 'bg-gray-600/10 border-gray-500/20';
    }
  };

  return (
    <section id="achievements" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Achievements</h2>
          <div className="w-20 h-1 bg-blue-400 mx-auto"></div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`bg-gray-900 rounded-xl p-8 hover:shadow-2xl transition-all duration-300 border ${getBackgroundColor(achievement.color)} hover:transform hover:-translate-y-1`}
              >
                <div className="flex items-center mb-6">
                  <div className="p-4 bg-gray-800 rounded-lg mr-6">
                    {achievement.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {achievement.title}
                    </h3>
                    <div className="px-3 py-1 bg-gray-700 rounded-full inline-block">
                      <span className="text-sm font-semibold text-blue-400">
                        {achievement.stats}
                      </span>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-300 leading-relaxed">
                  {achievement.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                Continuous Learning & Growth
              </h3>
              <p className="text-gray-200 text-lg">
                Passionate about staying updated with the latest technologies and contributing to the developer community through knowledge sharing and open-source contributions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;