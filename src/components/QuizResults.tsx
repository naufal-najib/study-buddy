import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trophy, Star, RotateCcw, Home, TrendingUp, Brain } from 'lucide-react';
import { useGame } from '../contexts/GameContext';

interface Question {
  id: string;
  question: string;
  correctAnswer: string;
  explanation: string;
  difficulty: string;
  topic: string;
}

interface QuizResultsProps {
  questions: Question[];
  userAnswers: string[];
  score: number;
}

const QuizResults: React.FC<QuizResultsProps> = ({ questions, userAnswers, score }) => {
  const navigate = useNavigate();
  const { addXP } = useGame();
  
  const percentage = Math.round((score / questions.length) * 100);
  const totalXP = score * 100; // Example XP calculation

  const getPerformanceMessage = (percentage: number) => {
    if (percentage >= 90) return { message: '🏆 Outstanding Performance!', color: 'text-amber-500', bgColor: 'from-amber-500/20 to-yellow-500/20' };
    if (percentage >= 80) return { message: '🌟 Great Job!', color: 'text-emerald-500', bgColor: 'from-emerald-500/20 to-teal-500/20' };
    if (percentage >= 70) return { message: '👍 Good Work!', color: 'text-indigo-500', bgColor: 'from-indigo-500/20 to-purple-500/20' };
    if (percentage >= 60) return { message: '📚 Keep Learning!', color: 'text-amber-600', bgColor: 'from-amber-500/20 to-orange-500/20' };
    return { message: '💪 Don\'t Give Up!', color: 'text-red-500', bgColor: 'from-red-500/20 to-pink-500/20' };
  };

  const performance = getPerformanceMessage(percentage);

  React.useEffect(() => {
    // Award XP for completion
    addXP(totalXP);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Results Header */}
        <div className={`bg-gradient-to-r ${performance.bgColor} rounded-2xl p-8 mb-8 border border-gray-200 dark:border-gray-700`}>
          <div className="text-center">
            <div className="inline-flex items-center space-x-3 mb-6">
              <Trophy className={`h-12 w-12 ${performance.color}`} />
              <Brain className="h-12 w-12 text-indigo-500" />
            </div>
            
            <h1 className={`text-3xl md:text-4xl font-bold mb-4 ${performance.color}`}>
              {performance.message}
            </h1>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-800 dark:text-white">{score}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Correct</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-800 dark:text-white">{percentage}%</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Score</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-600 dark:text-amber-400">+{totalXP}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">XP Earned</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{questions.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Total Questions</div>
              </div>
            </div>
          </div>
        </div>

        {/* Question Review */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Question Review</h2>
          
          <div className="space-y-6">
            {questions.map((question, index) => {
              const userAnswer = userAnswers[index];
              const isCorrect = userAnswer === question.correctAnswer;
              
              return (
                <div key={question.id} className={`p-6 rounded-xl border-2 ${
                  isCorrect ? 'border-emerald-200 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-900/20' : 
                  'border-red-200 dark:border-red-700 bg-red-50/50 dark:bg-red-900/20'
                }`}>
                  <div className="flex items-start space-x-4">
                    <div className={`p-2 rounded-lg ${isCorrect ? 'bg-emerald-500' : 'bg-red-500'}`}>
                      {isCorrect ? (
                        <Trophy className="h-5 w-5 text-white" />
                      ) : (
                        <Brain className="h-5 w-5 text-white" />
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Question {index + 1}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          question.difficulty === 'easy' ? 'text-emerald-600 bg-emerald-100 dark:text-emerald-400 dark:bg-emerald-900/30' :
                          question.difficulty === 'medium' ? 'text-amber-600 bg-amber-100 dark:text-amber-400 dark:bg-amber-900/30' :
                          'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/30'
                        }`}>
                          {question.difficulty}
                        </span>
                      </div>
                      
                      <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                        {question.question}
                      </h4>
                      
                      <div className="space-y-2">
                        <div className="text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Your Answer: </span>
                          <span className={isCorrect ? 'text-emerald-600 dark:text-emerald-400 font-medium' : 'text-red-600 dark:text-red-400 font-medium'}>
                            {userAnswer || 'No answer'}
                          </span>
                        </div>
                        
                        {!isCorrect && (
                          <div className="text-sm">
                            <span className="text-gray-600 dark:text-gray-400">Correct Answer: </span>
                            <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                              {question.correctAnswer}
                            </span>
                          </div>
                        )}
                        
                        <div className="mt-3 p-3 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg border border-indigo-200 dark:border-indigo-700">
                          <div className="text-sm text-indigo-700 dark:text-indigo-400">
                            <strong>Explanation:</strong> {question.explanation}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => window.location.reload()}
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            <RotateCcw className="h-5 w-5" />
            <span>Retake Quiz</span>
          </button>
          
          <button
            onClick={() => navigate('/upload')}
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            <span>Upload New Material</span>
            <ArrowRight className="h-5 w-5" />
          </button>
          
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-gray-600 text-white font-semibold rounded-xl hover:bg-gray-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            <Home className="h-5 w-5" />
            <span>Back to Dashboard</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizResults;