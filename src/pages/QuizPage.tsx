import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, Brain, Zap, CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import { useGame } from '../contexts/GameContext';
import QuizQuestion from '../components/QuizQuestion';
import QuizResults from '../components/QuizResults';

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

const QuizPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addXP } = useGame();
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [quizComplete, setQuizComplete] = useState(false);
  const [score, setScore] = useState(0);

  // Mock quiz data
  const [questions] = useState<Question[]>([
    {
      id: '1',
      type: 'multiple-choice',
      question: 'Apa itu Big O Notation dalam algoritma?',
      options: [
        'Notasi untuk mengukur ukuran file',
        'Notasi untuk menganalisis kompleksitas waktu dan ruang algoritma',
        'Notasi untuk menghitung jumlah variabel',
        'Notasi untuk mengukur kecepatan processor'
      ],
      correctAnswer: 'Notasi untuk menganalisis kompleksitas waktu dan ruang algoritma',
      explanation: 'Big O Notation adalah cara matematis untuk menggambarkan efisiensi algoritma dalam hal waktu dan penggunaan memori seiring bertambahnya ukuran input.',
      difficulty: 'medium',
      topic: 'Data Structures'
    },
    {
      id: '2',
      type: 'true-false',
      question: 'Binary Search Tree selalu memiliki struktur yang seimbang.',
      correctAnswer: 'false',
      explanation: 'Binary Search Tree tidak selalu seimbang. BST bisa menjadi tidak seimbang (skewed) jika data diinsert secara berurutan, membuat performanya menurun menjadi O(n).',
      difficulty: 'easy',
      topic: 'Data Structures'
    },
    {
      id: '3',
      type: 'multiple-choice',
      question: 'Kompleksitas waktu untuk operasi search pada Hash Table yang baik adalah:',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      correctAnswer: 'O(1)',
      explanation: 'Hash Table yang well-designed memiliki kompleksitas waktu O(1) untuk operasi search, insert, dan delete dalam average case karena direct indexing melalui hash function.',
      difficulty: 'hard',
      topic: 'Data Structures'
    }
  ]);

  useEffect(() => {
    if (timeLeft > 0 && !showExplanation && !quizComplete) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, showExplanation, quizComplete]);

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer);
  };

  const handleSubmitAnswer = () => {
    const correct = selectedAnswer === questions[currentQuestion].correctAnswer;
    setIsCorrect(correct);
    setShowExplanation(true);
    
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestion] = selectedAnswer;
    setUserAnswers(newAnswers);

    if (correct) {
      setScore(score + 1);
      // Award XP based on difficulty
      const xpReward = questions[currentQuestion].difficulty === 'easy' ? 50 : 
                      questions[currentQuestion].difficulty === 'medium' ? 100 : 150;
      addXP(xpReward);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer('');
      setShowExplanation(false);
      setIsCorrect(null);
      setTimeLeft(60);
    } else {
      setQuizComplete(true);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-emerald-600 bg-emerald-100 dark:text-emerald-400 dark:bg-emerald-900/30';
      case 'medium': return 'text-amber-600 bg-amber-100 dark:text-amber-400 dark:bg-amber-900/30';
      case 'hard': return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/30';
      default: return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/30';
    }
  };

  if (quizComplete) {
    return <QuizResults questions={questions} userAnswers={userAnswers} score={score} />;
  }

  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Quiz Header */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Brain className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                <span className="text-lg font-semibold text-gray-800 dark:text-white">
                  Data Structures Quiz
                </span>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(question.difficulty)}`}>
                {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400">
                <Clock className="h-5 w-5" />
                <span className="font-mono text-lg">{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="flex items-center space-x-4 mb-4">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-500 ease-out"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
            </span>
          </div>
        </div>

        {/* Question Card */}
        <QuizQuestion 
          question={question}
          selectedAnswer={selectedAnswer}
          onAnswerSelect={handleAnswerSelect}
          showExplanation={showExplanation}
          isCorrect={isCorrect}
          onSubmit={handleSubmitAnswer}
          onNext={handleNextQuestion}
          isLastQuestion={currentQuestion === questions.length - 1}
        />
      </div>
    </div>
  );
};

export default QuizPage;