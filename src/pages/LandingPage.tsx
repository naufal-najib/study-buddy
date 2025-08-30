import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, Zap, Trophy, Users, Upload, Target, Moon, Sun } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import LoginModal from '../components/LoginModal';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const { isAuthenticated } = useAuth();
  const [showLogin, setShowLogin] = useState(false);

  const features = [
    {
      icon: <Upload className="h-8 w-8" />,
      title: 'Upload Materi Otomatis',
      description: 'Upload PDF, Word, atau teks dan AI akan menghasilkan soal kuis yang dipersonalisasi'
    },
    {
      icon: <Brain className="h-8 w-8" />,
      title: 'Adaptive Difficulty',
      description: 'AI menyesuaikan tingkat kesulitan berdasarkan performa belajar Anda secara real-time'
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: 'Multimedia Quiz',
      description: 'Soal dari gambar, grafik, kode program, dan diagram dengan penjelasan mendalam'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Social Challenge',
      description: 'Battle quiz dengan teman dan kompetisi global di leaderboard'
    },
    {
      icon: <Trophy className="h-8 w-8" />,
      title: 'Progress Map',
      description: 'Visualisasi pencapaian seperti RPG skill tree dengan badge dan reward'
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Habit Integration',
      description: 'Pomodoro mode dan spaced repetition untuk kebiasaan belajar berkelanjutan'
    }
  ];

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate('/dashboard');
    } else {
      setShowLogin(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-emerald-50 dark:from-gray-900 dark:via-indigo-900/20 dark:to-emerald-900/20">
      {/* Header */}
      <header className="relative z-10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Brain className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-emerald-600 bg-clip-text text-transparent">
              AI Study Buddy
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-800 transition-all duration-200"
            >
              {isDark ? <Sun className="h-5 w-5 text-amber-500" /> : <Moon className="h-5 w-5 text-indigo-600" />}
            </button>
            <button
              onClick={handleGetStarted}
              className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg hover:from-indigo-700 hover:to-indigo-800 transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              {isAuthenticated ? 'Dashboard' : 'Mulai Belajar'}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-6 py-20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="relative inline-block mb-8">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-emerald-600 bg-clip-text text-transparent">
                Belajar Cerdas
              </span>
              <br />
              <span className="text-gray-800 dark:text-white">dengan AI</span>
            </h1>
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full animate-pulse opacity-20"></div>
          </div>
          
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
            Platform pembelajaran adaptif yang memadukan AI dan gamifikasi untuk membuat belajar lebih efektif, seru, dan personal
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button
              onClick={handleGetStarted}
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-lg font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-indigo-500/25"
            >
              🚀 Mulai Petualangan Belajar
            </button>
            
            <button className="px-8 py-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-indigo-600 dark:text-indigo-400 text-lg font-semibold rounded-xl border-2 border-indigo-200 dark:border-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-all duration-300">
              📺 Lihat Demo
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            {[
              { value: '50K+', label: 'Pelajar Aktif' },
              { value: '1M+', label: 'Soal Generated' },
              { value: '98%', label: 'Success Rate' },
              { value: '4.9★', label: 'User Rating' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-20 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-6">
              Fitur <span className="bg-gradient-to-r from-emerald-600 to-indigo-600 bg-clip-text text-transparent">Revolusioner</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Teknologi AI terdepan yang mengubah cara Anda belajar
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group relative p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-emerald-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative">
                  <div className="inline-flex p-3 bg-gradient-to-r from-indigo-500 to-emerald-500 text-white rounded-xl mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-6">
              Siap Menjadi <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Learner</span> Terbaik?
            </h2>
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full animate-bounce opacity-20"></div>
          </div>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
            Bergabung dengan ribuan pelajar yang sudah merasakan revolusi belajar dengan AI Study Buddy
          </p>

          <button
            onClick={handleGetStarted}
            className="px-12 py-6 bg-gradient-to-r from-emerald-500 to-indigo-600 text-white text-xl font-bold rounded-2xl hover:from-emerald-600 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-emerald-500/25"
          >
            🎓 Mulai Sekarang - Gratis!
          </button>
        </div>
      </section>

      {/* Login Modal */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </div>
  );
};

export default LandingPage;