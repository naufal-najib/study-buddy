import React from 'react';
import { Calendar, Flame, Target } from 'lucide-react';

interface StudyStreakProps {
  streak: number;
}

const StudyStreak: React.FC<StudyStreakProps> = ({ streak }) => {
  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const streakData = [true, true, true, true, true, true, true]; // Mock data

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Flame className="h-6 w-6 text-orange-500" />
          <h3 className="text-lg font-bold text-gray-800 dark:text-white">Study Streak</h3>
        </div>
        <div className="flex items-center space-x-2 text-orange-500">
          <span className="text-2xl font-bold">{streak}</span>
          <span className="text-sm">days</span>
        </div>
      </div>

      {/* Streak Calendar */}
      <div className="grid grid-cols-7 gap-2 mb-6">
        {daysOfWeek.map((day, index) => (
          <div key={day} className="text-center">
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-2">{day}</div>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              streakData[index] 
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white' 
                : 'bg-gray-200 dark:bg-gray-700'
            }`}>
              {streakData[index] && <Flame className="h-4 w-4" />}
            </div>
          </div>
        ))}
      </div>

      {/* Streak Goal */}
      <div className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-xl p-4 border border-orange-200 dark:border-orange-700">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-gray-800 dark:text-white">Goal: 30 Day Streak</span>
          <Target className="h-4 w-4 text-orange-500" />
        </div>
        <div className="w-full h-2 bg-orange-200 dark:bg-orange-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-500"
            style={{ width: `${(streak / 30) * 100}%` }}
          ></div>
        </div>
        <div className="text-xs text-orange-600 dark:text-orange-400 mt-2">
          {30 - streak} days to unlock "Fire Master" badge
        </div>
      </div>
    </div>
  );
};

export default StudyStreak;