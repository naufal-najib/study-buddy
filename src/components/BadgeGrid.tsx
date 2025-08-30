import React from 'react';

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  progress?: number;
}

interface BadgeGridProps {
  badges: Badge[];
}

const BadgeGrid: React.FC<BadgeGridProps> = ({ badges }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {badges.map((badge) => (
        <div 
          key={badge.id}
          className={`relative p-6 rounded-2xl border-2 shadow-lg transition-all duration-300 transform hover:-translate-y-1 ${
            badge.earned 
              ? 'bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 border-amber-300 dark:border-amber-600 shadow-amber-200/50' 
              : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 opacity-75'
          }`}
        >
          {/* Badge Icon */}
          <div className="text-center mb-6">
            <div className={`relative inline-flex items-center justify-center w-20 h-20 rounded-full text-4xl ${
              badge.earned 
                ? 'bg-gradient-to-r from-amber-400 to-yellow-500 shadow-lg transform scale-110' 
                : 'bg-gray-200 dark:bg-gray-700 grayscale'
            } transition-all duration-300`}>
              {badge.icon}
              
              {badge.earned && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full animate-pulse opacity-30"></div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                    <span className="text-xs text-white">✓</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Badge Info */}
          <div className="text-center">
            <h3 className={`text-lg font-bold mb-2 ${
              badge.earned ? 'text-gray-800 dark:text-white' : 'text-gray-500 dark:text-gray-400'
            }`}>
              {badge.name}
            </h3>
            <p className={`text-sm mb-4 ${
              badge.earned ? 'text-gray-600 dark:text-gray-300' : 'text-gray-400 dark:text-gray-500'
            }`}>
              {badge.description}
            </p>

            {/* Progress for unearned badges */}
            {!badge.earned && badge.progress !== undefined && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500 dark:text-gray-400">Progress</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-medium">{badge.progress}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-500"
                    style={{ width: `${badge.progress}%` }}
                  ></div>
                </div>
              </div>
            )}

            {/* Earned timestamp */}
            {badge.earned && (
              <div className="text-xs text-amber-600 dark:text-amber-400 font-medium">
                Unlocked 2 days ago
              </div>
            )}
          </div>

          {/* Earned badge glow effect */}
          {badge.earned && (
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400/20 to-yellow-500/20 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
          )}
        </div>
      ))}
    </div>
  );
};

export default BadgeGrid;