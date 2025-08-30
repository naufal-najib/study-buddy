import React from 'react';

interface QuickStatsCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  gradient: string;
  change: string;
}

const QuickStatsCard: React.FC<QuickStatsCardProps> = ({ title, value, icon, gradient, change }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 bg-gradient-to-r ${gradient} rounded-lg text-white group-hover:scale-110 transition-transform duration-200`}>
          {icon}
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-800 dark:text-white">{value}</div>
          <div className="text-sm text-gray-600 dark:text-gray-300">{title}</div>
        </div>
      </div>
      <div className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
        {change}
      </div>
    </div>
  );
};

export default QuickStatsCard;