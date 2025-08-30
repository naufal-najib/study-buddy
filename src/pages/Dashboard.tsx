import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useGame } from '../contexts/GameContext';
import { Brain, Zap, Calendar, Target, TrendingUp, Users } from 'lucide-react';
import QuickStatsCard from '../components/QuickStatsCard';
import RecentActivity from '../components/RecentActivity';
import StudyStreak from '../components/StudyStreak';
import QuickActions from '../components/QuickActions';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { xp, level, streak, badges } = useGame();

  const nextLevelXP = level * 1000;
  const currentLevelXP = (level - 1) * 1000;
  const progressPercent = ((xp - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;

  const stats = [
    {
      title: 'Total XP',
      value: xp.toLocaleString(),
      icon: <Zap className="h-6 w-6" />,
      gradient: 'from-amber-500 to-orange-500',
      change: '+240 today'
    },
    {
      title: 'Level',
      value: level.toString(),
      icon: <Target className="h-6 w-6" />,
      gradient: 'from-indigo-500 to-purple-500',
      change: `${Math.round(progressPercent)}% to next`
    },
    {
      title: 'Study Streak',
      value: `${streak} days`,
      icon: <Calendar className="h-6 w-6" />,
      gradient: 'from-emerald-500 to-teal-500',
      change: 'Keep it up!'
    },
    {
      title: 'Badges Earned',
      value: badges.filter(b => b.earned).length.toString(),
      icon: <Trophy className="h-6 w-6" />,
      gradient: 'from-pink-500 to-rose-500',
      change: `${badges.length - badges.filter(b => b.earned).length} remaining`
    }
  ];

  const recentActivities = [
    {
      type: 'quiz',
      title: 'Completed Data Structures Quiz',
      score: 85,
      xp: 120,
      time: '2 hours ago',
      difficulty: 'Medium'
    },
    {
      type: 'upload',
      title: 'Uploaded Algorithm Notes',
      questions: 15,
      time: '5 hours ago',
      subject: 'Computer Science'
    },
    {
      type: 'battle',
      title: 'Won Battle vs Sarah',
      score: 92,
      xp: 200,
      time: '1 day ago',
      opponent: 'Sarah Johnson'
    }
  ];

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-2">
                Welcome back, <span className="bg-gradient-to-r from-indigo-600 to-emerald-600 bg-clip-text text-transparent">{user.name}!</span>
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Ready to continue your learning journey?
              </p>
            </div>
            
            <div className="hidden md:flex items-center space-x-4">
              <img 
                src={user.avatar} 
                alt={user.name}
                className="w-16 h-16 rounded-full border-4 border-indigo-200 dark:border-indigo-600"
              />
              <div className="text-right">
                <div className="text-sm font-medium text-gray-600 dark:text-gray-300">Level {level}</div>
                <div className="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-500 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {xp - currentLevelXP} / {nextLevelXP - currentLevelXP} XP
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <QuickStatsCard key={index} {...stat} />
            ))}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            <QuickActions />
            <RecentActivity activities={recentActivities} />
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            <StudyStreak streak={streak} />
            
            {/* Today's Challenge */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-800 dark:text-white">Daily Challenge</h3>
                <div className="flex items-center space-x-1 text-amber-500">
                  <Trophy className="h-4 w-4" />
                  <span className="text-sm font-medium">+500 XP</span>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl p-4 border border-amber-200 dark:border-amber-700">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                    🎯
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white">Algorithm Master</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Complete 5 algorithm quizzes</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex-1 mr-4">
                    <div className="w-full h-2 bg-amber-200 dark:bg-amber-800 rounded-full overflow-hidden">
                      <div className="w-3/5 h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-500"></div>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-amber-600 dark:text-amber-400">3/5</span>
                </div>
              </div>
            </div>

            {/* Recent Badges */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
              <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Recent Achievements</h3>
              <div className="space-y-3">
                {badges.filter(b => b.earned).slice(0, 3).map((badge, index) => (
                  <div key={badge.id} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <div className="text-2xl">{badge.icon}</div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800 dark:text-white text-sm">{badge.name}</h4>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{badge.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;