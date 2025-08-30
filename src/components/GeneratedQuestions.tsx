import React from 'react';
import { Brain, CheckCircle, Clock, Target, ArrowRight } from 'lucide-react';

interface GeneratedQuestionsProps {
  questions: any[];
  fileName: string;
  onStartQuiz: () => void;
}

const GeneratedQuestions: React.FC<GeneratedQuestionsProps> = ({ questions, fileName, onStartQuiz }) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-emerald-600 bg-emerald-100 dark:text-emerald-400 dark:bg-emerald-900/30';
      case 'medium': return 'text-amber-600 bg-amber-100 dark:text-amber-400 dark:bg-amber-900/30';
      case 'hard': return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/30';
      default: return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/30';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'multiple-choice': return '📝';
      case 'true-false': return '✅';
      case 'short-answer': return '💭';
      default: return '❓';
    }
  };

  return (
    <div className="space-y-8">
      {/* Success Header */}
      <div className="bg-gradient-to-r from-emerald-500 to-indigo-500 rounded-2xl p-1 shadow-2xl">
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8">
          <div className="text-center">
            <div className="inline-flex items-center space-x-3 mb-4">
              <CheckCircle className="h-12 w-12 text-emerald-500" />
              <Brain className="h-12 w-12 text-indigo-500" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
              🎉 Questions Generated Successfully!
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-2">
              AI has analyzed <span className="font-semibold text-indigo-600 dark:text-indigo-400">{fileName}</span>
            </p>
            <p className="text-gray-500 dark:text-gray-400">
              Created {questions.length} adaptive questions ready for your learning session
            </p>
          </div>
        </div>
      </div>

      {/* Questions Preview */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
        <div className="flex items-center space-x-3 mb-6">
          <Target className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
          <h3 className="text-xl font-bold text-gray-800 dark:text-white">Generated Questions Preview</h3>
        </div>

        <div className="space-y-4 mb-8">
          {questions.map((question, index) => (
            <div key={question.id} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-200 dark:border-gray-600">
              <div className="flex items-start space-x-4">
                <div className="text-2xl">{getTypeIcon(question.type)}</div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Q{index + 1}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(question.difficulty)}`}>
                      {question.difficulty}
                    </span>
                    <span className="text-xs text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900/30 px-2 py-1 rounded-full">
                      {question.topic}
                    </span>
                  </div>
                  <h4 className="font-semibold text-gray-800 dark:text-white mb-2">
                    {question.question}
                  </h4>
                  {question.options && (
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {question.options.length} answer choices
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quiz Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="text-center p-4 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl">
            <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{questions.length}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Questions</div>
          </div>
          <div className="text-center p-4 bg-emerald-50 dark:bg-emerald-900/30 rounded-xl">
            <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {questions.filter(q => q.difficulty === 'easy').length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Easy</div>
          </div>
          <div className="text-center p-4 bg-amber-50 dark:bg-amber-900/30 rounded-xl">
            <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
              {questions.filter(q => q.difficulty === 'medium').length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Medium</div>
          </div>
          <div className="text-center p-4 bg-red-50 dark:bg-red-900/30 rounded-xl">
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">
              {questions.filter(q => q.difficulty === 'hard').length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Hard</div>
          </div>
        </div>

        {/* Start Quiz Button */}
        <div className="text-center">
          <button
            onClick={onStartQuiz}
            className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-emerald-600 to-indigo-600 text-white text-lg font-bold rounded-2xl hover:from-emerald-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-emerald-500/25"
          >
            <span>🚀 Start Adaptive Quiz</span>
            <ArrowRight className="h-6 w-6" />
          </button>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-4">
            Estimated time: {questions.length * 2} minutes • Earn up to {questions.length * 100} XP
          </p>
        </div>
      </div>
    </div>
  );
};

export default GeneratedQuestions;