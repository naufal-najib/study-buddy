import React from 'react';
import { Clock, Award, Upload, Swords, CheckCircle } from 'lucide-react';

interface Activity {
  type: 'quiz' | 'upload' | 'battle';
  title: string;
  score?: number;
  xp?: number;
  time: string;
  difficulty?: string;
  questions?: number;
  subject?: string;
  opponent?: string;
}

interface RecentActivityProps {
  activities: Activity[];
}

const RecentActivity: React.FC<RecentActivityProps> = ({ activities }) => {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'quiz': return <CheckCircle className="h-5 w-5 text-emerald-500" />;
      case 'upload': return <Upload className="h-5 w-5 text-indigo-500" />;
      case 'battle': return <Swords className="h-5 w-5 text-amber-500" />;
      default: return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'quiz': return 'border-emerald-200 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-900/20';
      case 'upload': return 'border-indigo-200 dark:border-indigo-700 bg-indigo-50/50 dark:bg-indigo-900/20';
      case 'battle': return 'border-amber-200 dark:border-amber-700 bg-amber-50/50 dark:bg-amber-900/20';
      default: return 'border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/20';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
      <div className="flex items-center space-x-3 mb-6">
        <Clock className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">Recent Activity</h2>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div 
            key={index}
            className={`p-4 rounded-xl border-2 ${getActivityColor(activity.type)} transition-all duration-200 hover:shadow-md`}
          >
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 mt-1">
                {getActivityIcon(activity.type)}
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-1">
                  {activity.title}
                </h4>
                
                <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                  <span className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>{activity.time}</span>
                  </span>
                  
                  {activity.score && (
                    <span className="flex items-center space-x-1 text-emerald-600 dark:text-emerald-400">
                      <Award className="h-3 w-3" />
                      <span>{activity.score}%</span>
                    </span>
                  )}
                  
                  {activity.xp && (
                    <span className="flex items-center space-x-1 text-amber-600 dark:text-amber-400">
                      <span>+{activity.xp} XP</span>
                    </span>
                  )}
                </div>

                {activity.questions && (
                  <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                    Generated {activity.questions} questions from {activity.subject}
                  </div>
                )}

                {activity.opponent && (
                  <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                    Defeated {activity.opponent} in quiz battle
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-6 py-3 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors duration-200 font-medium">
        View All Activity
      </button>
    </div>
  );
};

export default RecentActivity;