import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Brain, Users, Clock, Target, BookOpen } from 'lucide-react';

const QuickActions: React.FC = () => {
  const navigate = useNavigate();

  const actions = [
    {
      icon: <Upload className="h-6 w-6" />,
      title: 'Upload Material',
      description: 'Turn your notes into quizzes',
      gradient: 'from-indigo-500 to-purple-500',
      action: () => navigate('/upload')
    },
    {
      icon: <Brain className="h-6 w-6" />,
      title: 'Quick Quiz',
      description: 'Start adaptive learning',
      gradient: 'from-emerald-500 to-teal-500',
      action: () => navigate('/quiz')
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: 'Battle Friends',
      description: 'Challenge your friends',
      gradient: 'from-amber-500 to-orange-500',
      action: () => navigate('/leaderboard')
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: 'Pomodoro Study',
      description: '25 min focused sessions',
      gradient: 'from-pink-500 to-rose-500',
      action: () => {}
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
      <div className="flex items-center space-x-3 mb-6">
        <Target className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">Quick Actions</h2>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {actions.map((action, index) => (
          <button
            key={index}
            onClick={action.action}
            className="group relative p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-xl border border-gray-200 dark:border-gray-600 hover:border-transparent hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
            <div className="relative">
              <div className={`inline-flex p-3 bg-gradient-to-r ${action.gradient} text-white rounded-lg mb-4 group-hover:scale-110 transition-transform duration-200`}>
                {action.icon}
              </div>
              <h3 className="font-semibold text-gray-800 dark:text-white mb-1">{action.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">{action.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;