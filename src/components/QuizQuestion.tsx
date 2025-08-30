import React from 'react';
import { CheckCircle, XCircle, ArrowRight, Lightbulb, Brain } from 'lucide-react';

interface Question {
  id: string;
  type: 'multiple-choice' | 'true-false' | 'short-answer';
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
}

interface QuizQuestionProps {
  question: Question;
  selectedAnswer: string;
  onAnswerSelect: (answer: string) => void;
  showExplanation: boolean;
  isCorrect: boolean | null;
  onSubmit: () => void;
  onNext: () => void;
  isLastQuestion: boolean;
}

const QuizQuestion: React.FC<QuizQuestionProps> = ({
  question,
  selectedAnswer,
  onAnswerSelect,
  showExplanation,
  isCorrect,
  onSubmit,
  onNext,
  isLastQuestion
}) => {
  const renderAnswerOptions = () => {
    if (question.type === 'multiple-choice' && question.options) {
      return (
        <div className="space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === option;
            const isCorrectAnswer = option === question.correctAnswer;
            
            let buttonStyle = 'border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30';
            
            if (showExplanation) {
              if (isCorrectAnswer) {
                buttonStyle = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400';
              } else if (isSelected && !isCorrectAnswer) {
                buttonStyle = 'border-red-500 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400';
              }
            } else if (isSelected) {
              buttonStyle = 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400';
            }

            return (
              <button
                key={index}
                onClick={() => !showExplanation && onAnswerSelect(option)}
                disabled={showExplanation}
                className={`w-full p-4 text-left border-2 rounded-xl transition-all duration-200 ${buttonStyle} ${!showExplanation ? 'transform hover:scale-105' : ''}`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold ${
                    showExplanation && isCorrectAnswer ? 'bg-emerald-500 border-emerald-500 text-white' :
                    showExplanation && isSelected && !isCorrectAnswer ? 'bg-red-500 border-red-500 text-white' :
                    isSelected ? 'bg-indigo-500 border-indigo-500 text-white' :
                    'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300'
                  }`}>
                    {showExplanation && isCorrectAnswer ? <CheckCircle className="h-4 w-4" /> :
                     showExplanation && isSelected && !isCorrectAnswer ? <XCircle className="h-4 w-4" /> :
                     String.fromCharCode(65 + index)}
                  </div>
                  <span className="text-gray-800 dark:text-white">{option}</span>
                </div>
              </button>
            );
          })}
        </div>
      );
    }

    if (question.type === 'true-false') {
      return (
        <div className="space-y-3">
          {['true', 'false'].map((option) => {
            const isSelected = selectedAnswer === option;
            const isCorrectAnswer = option === question.correctAnswer;
            
            let buttonStyle = 'border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30';
            
            if (showExplanation) {
              if (isCorrectAnswer) {
                buttonStyle = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400';
              } else if (isSelected && !isCorrectAnswer) {
                buttonStyle = 'border-red-500 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400';
              }
            } else if (isSelected) {
              buttonStyle = 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400';
            }

            return (
              <button
                key={option}
                onClick={() => !showExplanation && onAnswerSelect(option)}
                disabled={showExplanation}
                className={`w-full p-4 text-left border-2 rounded-xl transition-all duration-200 ${buttonStyle} ${!showExplanation ? 'transform hover:scale-105' : ''}`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold ${
                    showExplanation && isCorrectAnswer ? 'bg-emerald-500 border-emerald-500 text-white' :
                    showExplanation && isSelected && !isCorrectAnswer ? 'bg-red-500 border-red-500 text-white' :
                    isSelected ? 'bg-indigo-500 border-indigo-500 text-white' :
                    'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300'
                  }`}>
                    {showExplanation && isCorrectAnswer ? <CheckCircle className="h-4 w-4" /> :
                     showExplanation && isSelected && !isCorrectAnswer ? <XCircle className="h-4 w-4" /> :
                     option === 'true' ? 'T' : 'F'}
                  </div>
                  <span className="text-gray-800 dark:text-white capitalize">{option}</span>
                </div>
              </button>
            );
          })}
        </div>
      );
    }

    return (
      <textarea
        value={selectedAnswer}
        onChange={(e) => onAnswerSelect(e.target.value)}
        placeholder="Type your answer here..."
        className="w-full h-32 p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
        disabled={showExplanation}
      />
    );
  };

  return (
    <div className="space-y-8">
      {/* Question Card */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
        <div className="mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white leading-relaxed">
            {question.question}
          </h2>
        </div>

        {renderAnswerOptions()}

        {/* Action Buttons */}
        <div className="flex justify-between items-center mt-8">
          <div className="text-sm text-gray-600 dark:text-gray-300">
            Topic: <span className="font-medium text-indigo-600 dark:text-indigo-400">{question.topic}</span>
          </div>
          
          {!showExplanation ? (
            <button
              onClick={onSubmit}
              disabled={!selectedAnswer}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-emerald-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-emerald-700 transition-all duration-200 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              Submit Answer
            </button>
          ) : (
            <button
              onClick={onNext}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-emerald-700 hover:to-indigo-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              <span>{isLastQuestion ? 'Finish Quiz' : 'Next Question'}</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {/* Explanation */}
      {showExplanation && (
        <div className={`p-6 rounded-2xl border-2 transition-all duration-500 transform translate-y-0 ${
          isCorrect 
            ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-700' 
            : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700'
        }`}>
          <div className="flex items-start space-x-4">
            <div className={`p-2 rounded-lg ${isCorrect ? 'bg-emerald-500' : 'bg-red-500'}`}>
              {isCorrect ? (
                <CheckCircle className="h-6 w-6 text-white" />
              ) : (
                <XCircle className="h-6 w-6 text-white" />
              )}
            </div>
            
            <div className="flex-1">
              <h4 className={`text-lg font-bold mb-2 ${
                isCorrect ? 'text-emerald-800 dark:text-emerald-400' : 'text-red-800 dark:text-red-400'
              }`}>
                {isCorrect ? '🎉 Correct!' : '💡 Not quite right'}
              </h4>
              
              <div className="flex items-start space-x-3">
                <Lightbulb className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {question.explanation}
                </p>
              </div>
              
              {!isCorrect && (
                <div className="mt-4 p-3 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg border border-indigo-200 dark:border-indigo-700">
                  <div className="flex items-start space-x-2">
                    <Brain className="h-4 w-4 text-indigo-500 mt-0.5" />
                    <div className="text-sm text-indigo-700 dark:text-indigo-400">
                      <strong>Correct Answer:</strong> {question.correctAnswer}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizQuestion;