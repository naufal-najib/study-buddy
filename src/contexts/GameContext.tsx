import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  progress?: number;
}

interface GameContextType {
  xp: number;
  level: number;
  streak: number;
  badges: Badge[];
  addXP: (amount: number) => void;
  updateStreak: () => void;
  earnBadge: (badgeId: string) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [xp, setXP] = useState(2840);
  const [level, setLevel] = useState(12);
  const [streak, setStreak] = useState(7);
  const [badges, setBadges] = useState<Badge[]>([
    {
      id: 'first-quiz',
      name: 'First Steps',
      description: 'Complete your first quiz',
      icon: '🎯',
      earned: true
    },
    {
      id: 'streak-7',
      name: 'Week Warrior',
      description: 'Maintain a 7-day streak',
      icon: '🔥',
      earned: true
    },
    {
      id: 'quiz-master',
      name: 'Quiz Master',
      description: 'Score 100% on 10 quizzes',
      icon: '🏆',
      earned: false,
      progress: 60
    },
    {
      id: 'social-learner',
      name: 'Social Learner',
      description: 'Win 5 multiplayer battles',
      icon: '⚔️',
      earned: false,
      progress: 20
    }
  ]);

  const addXP = (amount: number) => {
    const newXP = xp + amount;
    setXP(newXP);
    
    // Level up calculation (every 1000 XP)
    const newLevel = Math.floor(newXP / 1000) + 1;
    if (newLevel > level) {
      setLevel(newLevel);
    }
  };

  const updateStreak = () => {
    setStreak(prev => prev + 1);
  };

  const earnBadge = (badgeId: string) => {
    setBadges(prev => prev.map(badge => 
      badge.id === badgeId ? { ...badge, earned: true } : badge
    ));
  };

  return (
    <GameContext.Provider value={{
      xp,
      level,
      streak,
      badges,
      addXP,
      updateStreak,
      earnBadge
    }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
};