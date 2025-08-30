import React from 'react';
import { Target, Lock, CheckCircle, Star } from 'lucide-react';

interface Skill {
  id: string;
  name: string;
  progress: number;
  level: number;
  color: string;
}

interface SkillTreeProps {
  skills: Skill[];
}

const SkillTree: React.FC<SkillTreeProps> = ({ skills }) => {
  const getSkillIcon = (progress: number) => {
    if (progress >= 90) return <Star className="h-6 w-6 text-white" />;
    if (progress >= 70) return <CheckCircle className="h-6 w-6 text-white" />;
    if (progress >= 30) return <Target className="h-6 w-6 text-white" />;
    return <Lock className="h-6 w-6 text-white" />;
  };

  const getSkillStatus = (progress: number) => {
    if (progress >= 90) return { status: 'Mastered', statusColor: 'text-amber-500' };
    if (progress >= 70) return { status: 'Advanced', statusColor: 'text-emerald-500' };
    if (progress >= 30) return { status: 'Learning', statusColor: 'text-indigo-500' };
    return { status: 'Locked', statusColor: 'text-gray-500' };
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {skills.map((skill, index) => {
        const { status, statusColor } = getSkillStatus(skill.progress);
        
        return (
          <div 
            key={skill.id}
            className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
          >
            {/* Skill Header */}
            <div className="flex items-center space-x-4 mb-6">
              <div className={`relative p-4 bg-gradient-to-r ${skill.color} rounded-xl group-hover:scale-110 transition-transform duration-200`}>
                {getSkillIcon(skill.progress)}
                {skill.progress >= 90 && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-amber-400 rounded-full flex items-center justify-center">
                    <Star className="h-3 w-3 text-white" />
                  </div>
                )}
              </div>
              
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-1">
                  {skill.name}
                </h3>
                <div className="flex items-center space-x-2">
                  <span className={`text-sm font-medium ${statusColor}`}>
                    {status}
                  </span>
                  <span className="text-gray-400">•</span>
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    Level {skill.level}
                  </span>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Progress</span>
                <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{skill.progress}%</span>
              </div>
              <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out`}
                  style={{ width: `${skill.progress}%` }}
                ></div>
              </div>
            </div>

            {/* Next Milestone */}
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-300">Next Level</span>
                <span className="text-sm font-medium text-gray-800 dark:text-white">
                  {100 - skill.progress}% to Level {skill.level + 1}
                </span>
              </div>
            </div>

            {/* Hover Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"></div>
          </div>
        );
      })}
    </div>
  );
};

export default SkillTree;