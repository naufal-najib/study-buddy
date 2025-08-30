import React, { useState } from 'react';
import { Trophy, Medal, Crown, Zap, Users, Globe } from 'lucide-react';

interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  xp: number;
  level: number;
  streak: number;
  badges: number;
}

const LeaderboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'global' | 'friends' | 'weekly'>('global');

  const globalLeaderboard: LeaderboardEntry[] = [
    { rank: 1, name: 'Sarah Kim', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400', xp: 15420, level: 15, streak: 23, badges: 28 },
    { rank: 2, name: 'Mike Johnson', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400', xp: 14230, level: 14, streak: 18, badges: 25 },
    { rank: 3, name: 'Emma Chen', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400', xp: 13890, level: 13, streak: 31, badges: 22 },
    { rank: 4, name: 'David Lopez', avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=400', xp: 12150, level: 12, streak: 12, badges: 19 },
    { rank: 5, name: 'You (Alex Chen)', avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=400', xp: 11840, level: 12, streak: 7, badges: 15 }
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="h-6 w-6 text-amber-500" />;
      case 2: return <Medal className="h-6 w-6 text-gray-400" />;
      case 3: return <Medal className="h-6 w-6 text-amber-600" />;
      default: return <div className="w-6 h-6 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300">{rank}</div>;
    }
  };

  const getRankStyle = (rank: number) => {
    switch (rank) {
      case 1: return 'from-amber-500/20 to-yellow-500/20 border-amber-300 dark:border-amber-600';
      case 2: return 'from-gray-400/20 to-gray-500/20 border-gray-300 dark:border-gray-600';
      case 3: return 'from-amber-600/20 to-orange-500/20 border-amber-400 dark:border-amber-700';
      default: return 'from-white to-gray-50 dark:from-gray-800 dark:to-gray-800 border-gray-200 dark:border-gray-700';
    }
  };

  const tabs = [
    { id: 'global', label: 'Global', icon: <Globe className="h-5 w-5" /> },
    { id: 'friends', label: 'Friends', icon: <Users className="h-5 w-5" /> },
    { id: 'weekly', label: 'This Week', icon: <Zap className="h-5 w-5" /> }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-3 mb-6">
            <div className="relative">
              <Trophy className="h-10 w-10 text-amber-500" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full animate-pulse"></div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white">
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Leaderboard</span>
            </h1>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            See how you rank among fellow learners worldwide
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center space-x-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-indigo-600 to-emerald-600 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Leaderboard */}
        <div className="space-y-4">
          {globalLeaderboard.map((entry, index) => (
            <div 
              key={entry.rank}
              className={`relative p-6 bg-gradient-to-r ${getRankStyle(entry.rank)} rounded-2xl border-2 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}
            >
              <div className="flex items-center space-x-6">
                {/* Rank */}
                <div className="flex-shrink-0">
                  {getRankIcon(entry.rank)}
                </div>

                {/* Avatar & Name */}
                <div className="flex items-center space-x-4 flex-1">
                  <img 
                    src={entry.avatar} 
                    alt={entry.name}
                    className="w-14 h-14 rounded-full border-3 border-white dark:border-gray-700 shadow-lg"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white">
                      {entry.name}
                      {entry.name.includes('You') && (
                        <span className="ml-2 px-2 py-1 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 text-xs rounded-full">
                          You
                        </span>
                      )}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                      <span>Level {entry.level}</span>
                      <span>•</span>
                      <span>{entry.streak} day streak</span>
                      <span>•</span>
                      <span>{entry.badges} badges</span>
                    </div>
                  </div>
                </div>

                {/* XP */}
                <div className="text-right">
                  <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                    {entry.xp.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">XP</div>
                </div>
              </div>

              {/* Rank 1-3 special effects */}
              {entry.rank <= 3 && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              )}
            </div>
          ))}
        </div>

        {/* Challenge Friends */}
        <div className="mt-12 bg-gradient-to-r from-emerald-50 to-indigo-50 dark:from-emerald-900/20 dark:to-indigo-900/20 rounded-2xl p-8 border border-emerald-200 dark:border-emerald-700">
          <div className="text-center">
            <div className="inline-flex items-center space-x-3 mb-4">
              <Users className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Challenge Your Friends</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              Invite friends to compete in quiz battles and climb the leaderboard together
            </p>
            <button className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-emerald-700 hover:to-indigo-700 transition-all duration-200 transform hover:scale-105 shadow-lg">
              ⚔️ Start Battle
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardPage;