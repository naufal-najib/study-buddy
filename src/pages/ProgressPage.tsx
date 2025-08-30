import React, { useState } from 'react';
import { Trophy, Star, Target, TrendingUp, Brain, Zap } from 'lucide-react';
import { useGame } from '../contexts/GameContext';
import SkillTree from '../components/SkillTree';
import BadgeGrid from '../components/BadgeGrid';
import ProgressChart from '../components/ProgressChart';

const ProgressPage: React.FC = () => {
  const { xp, level, badges } = useGame();
  const [activeTab, setActiveTab] = useState<'skills' | 'badges' | 'stats'>('skills');

  const skillsProgress = [
    { id: 'algorithms', name: 'Algorithms', progress: 85, level: 8, color: 'from-indigo-500 to-purple-500' },
    { id: 'data-structures', name: 'Data Structures', progress: 92, level: 9, color: 'from-emerald-500 to-teal-500' },
    { id: 'databases', name: 'Databases', progress: 67, level: 6, color: 'from-amber-500 to-orange-500' },
    { id: 'web-dev', name: 'Web Development', progress: 74, level: 7, color: 'from-pink-500 to-rose-500' },
    { id: 'machine-learning', name: 'Machine Learning', progress: 43, level: 4, color: 'from-violet-500 to-purple-500' },
    { id: 'system-design', name: 'System Design', progress: 28, level: 2, color: 'from-cyan-500 to-blue-500' }
  ];

  const tabs = [
    { id: 'skills', label: 'Skill Tree', icon: <Target className="h-5 w-5" /> },
    { id: 'badges', label: 'Achievements', icon: <Trophy className="h-5 w-5" /> },
    { id: 'stats', label: 'Analytics', icon: <TrendingUp className="h-5 w-5" /> }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            Your Learning <span className="bg-gradient-to-r from-indigo-600 to-emerald-600 bg-clip-text text-transparent">Progress</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Track your journey and unlock new achievements
          </p>
        </div>

        {/* Level Progress Card */}
        <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 rounded-2xl p-1 mb-8 shadow-2xl">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {level}
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-amber-400 rounded-full flex items-center justify-center">
                    <Star className="h-3 w-3 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Level {level}</h3>
                  <p className="text-gray-600 dark:text-gray-300">Advanced Learner</p>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{xp.toLocaleString()}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Total XP</div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-300">Progress to Level {level + 1}</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-medium">
                  {xp - (level - 1) * 1000} / {level * 1000 - (level - 1) * 1000} XP
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-1000 ease-out"
                  style={{ width: `${((xp - (level - 1) * 1000) / (level * 1000 - (level - 1) * 1000)) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'skills' && (
          <SkillTree skills={skillsProgress} />
        )}

        {activeTab === 'badges' && (
          <BadgeGrid badges={badges} />
        )}

        {activeTab === 'stats' && (
          <ProgressChart />
        )}
      </div>
    </div>
  );
};

export default ProgressPage;