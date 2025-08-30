import React from 'react';
import { TrendingUp, Calendar, Brain, Target, Award } from 'lucide-react';

const ProgressChart: React.FC = () => {
  const weeklyData = [
    { day: 'Mon', xp: 320, quizzes: 3 },
    { day: 'Tue', xp: 450, quizzes: 4 },
    { day: 'Wed', xp: 280, quizzes: 2 },
    { day: 'Thu', xp: 520, quizzes: 5 },
    { day: 'Fri', xp: 680, quizzes: 6 },
    { day: 'Sat', xp: 380, quizzes: 3 },
    { day: 'Sun', xp: 420, quizzes: 4 }
  ];

  const maxXP = Math.max(...weeklyData.map(d => d.xp));

  const stats = [
    { label: 'Avg. Daily XP', value: '437', icon: <TrendingUp className="h-5 w-5" />, color: 'text-indigo-600 dark:text-indigo-400' },
    { label: 'Total Quizzes', value: '47', icon: <Brain className="h-5 w-5" />, color: 'text-emerald-600 dark:text-emerald-400' },
    { label: 'Best Streak', value: '12 days', icon: <Target className="h-5 w-5" />, color: 'text-amber-600 dark:text-amber-400' },
    { label: 'Accuracy Rate', value: '87%', icon: <Award className="h-5 w-5" />, color: 'text-rose-600 dark:text-rose-400' }
  ];

  return (
    <div className="space-y-8">
      {/* Weekly Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
        <div className="flex items-center space-x-3 mb-8">
          <Calendar className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
          <h3 className="text-xl font-bold text-gray-800 dark:text-white">Weekly Activity</h3>
        </div>

        <div className="grid grid-cols-7 gap-4 mb-6">
          {weeklyData.map((data, index) => (
            <div key={data.day} className="text-center">
              <div className="mb-4">
                <div className="relative h-32 flex items-end justify-center">
                  <div 
                    className="w-8 bg-gradient-to-t from-indigo-500 to-emerald-500 rounded-t-lg transition-all duration-1000 ease-out hover:from-indigo-600 hover:to-emerald-600 cursor-pointer"
                    style={{ height: `${(data.xp / maxXP) * 100}%` }}
                  ></div>
                </div>
                <div className="text-sm font-semibold text-gray-800 dark:text-white mb-1">{data.day}</div>
                <div className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">{data.xp} XP</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{data.quizzes} quizzes</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className={`${stat.color}`}>
                {stat.icon}
              </div>
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">{stat.label}</span>
            </div>
            <div className="text-2xl font-bold text-gray-800 dark:text-white">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Learning Insights */}
      <div className="bg-gradient-to-r from-indigo-50 to-emerald-50 dark:from-indigo-900/20 dark:to-emerald-900/20 rounded-2xl p-8 border border-indigo-200 dark:border-indigo-700">
        <div className="flex items-center space-x-3 mb-6">
          <Brain className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
          <h3 className="text-xl font-bold text-gray-800 dark:text-white">AI Learning Insights</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="p-4 bg-white/60 dark:bg-gray-800/60 rounded-lg">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-2">🎯 Strongest Areas</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li>• Data Structures (92% accuracy)</li>
                <li>• Algorithms (85% accuracy)</li>
                <li>• Web Development (74% accuracy)</li>
              </ul>
            </div>
            
            <div className="p-4 bg-white/60 dark:bg-gray-800/60 rounded-lg">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-2">💡 Improvement Areas</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li>• Machine Learning (43% accuracy)</li>
                <li>• System Design (28% accuracy)</li>
                <li>• Complex algorithms</li>
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-white/60 dark:bg-gray-800/60 rounded-lg">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-2">📈 This Week's Highlights</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li>• Completed 27 quizzes (+15% from last week)</li>
                <li>• Earned 3,060 XP (+840 from last week)</li>
                <li>• Maintained 7-day study streak</li>
              </ul>
            </div>
            
            <div className="p-4 bg-white/60 dark:bg-gray-800/60 rounded-lg">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-2">🎯 Recommended Focus</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Based on your performance, focus on Machine Learning fundamentals. Start with supervised learning concepts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressChart;