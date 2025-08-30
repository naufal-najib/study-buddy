import React, { useState } from 'react';
import { Upload, FileText, Image, Code, Brain, CheckCircle, Loader } from 'lucide-react';
import FileUploadZone from '../components/FileUploadZone';
import GeneratedQuestions from '../components/GeneratedQuestions';

const UploadPage: React.FC = () => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [questions, setQuestions] = useState<any[]>([]);
  const [processComplete, setProcessComplete] = useState(false);

  const handleFileUpload = async (file: File) => {
    setUploadedFile(file);
    setIsProcessing(true);
    
    // Simulate AI processing
    setTimeout(() => {
      const mockQuestions = [
        {
          id: '1',
          type: 'multiple-choice',
          question: 'Based on the uploaded material, what is the time complexity of binary search?',
          options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
          correctAnswer: 'O(log n)',
          difficulty: 'medium',
          topic: 'Algorithms'
        },
        {
          id: '2',
          type: 'true-false',
          question: 'Arrays have dynamic size in most programming languages.',
          correctAnswer: 'false',
          difficulty: 'easy',
          topic: 'Data Structures'
        },
        {
          id: '3',
          type: 'short-answer',
          question: 'Explain the difference between Stack and Queue data structures.',
          correctAnswer: 'Stack follows LIFO (Last In First Out) principle while Queue follows FIFO (First In First Out) principle.',
          difficulty: 'medium',
          topic: 'Data Structures'
        }
      ];
      
      setQuestions(mockQuestions);
      setIsProcessing(false);
      setProcessComplete(true);
    }, 3000);
  };

  const supportedFormats = [
    { icon: <FileText className="h-6 w-6" />, name: 'PDF', desc: 'Documents, textbooks' },
    { icon: <FileText className="h-6 w-6" />, name: 'Word', desc: 'Notes, assignments' },
    { icon: <Image className="h-6 w-6" />, name: 'Images', desc: 'Diagrams, charts' },
    { icon: <Code className="h-6 w-6" />, name: 'Code', desc: 'Programming files' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-3 mb-6">
            <div className="p-3 bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-xl">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white">
              Upload <span className="bg-gradient-to-r from-indigo-600 to-emerald-600 bg-clip-text text-transparent">Learning Material</span>
            </h1>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Upload your study materials and let AI generate personalized quizzes to enhance your learning experience
          </p>
        </div>

        {!processComplete ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Upload Area */}
            <div className="lg:col-span-2">
              <FileUploadZone 
                onFileUpload={handleFileUpload}
                isProcessing={isProcessing}
                uploadedFile={uploadedFile}
              />
              
              {isProcessing && (
                <div className="mt-8 bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center justify-center mb-6">
                    <div className="relative">
                      <Loader className="h-12 w-12 text-indigo-600 animate-spin" />
                      <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-emerald-600 rounded-full opacity-20 animate-pulse"></div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-center text-gray-800 dark:text-white mb-4">
                    AI is Processing Your Material...
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300">
                      <CheckCircle className="h-5 w-5 text-emerald-500" />
                      <span>Analyzing content structure</span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300">
                      <Loader className="h-5 w-5 text-indigo-500 animate-spin" />
                      <span>Generating adaptive questions</span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-400 dark:text-gray-500">
                      <div className="h-5 w-5 border-2 border-gray-300 dark:border-gray-600 rounded-full"></div>
                      <span>Creating explanations</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Supported Formats */}
            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Supported Formats</h3>
                <div className="space-y-3">
                  {supportedFormats.map((format, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <div className="text-indigo-600 dark:text-indigo-400">
                        {format.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-800 dark:text-white text-sm">{format.name}</div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">{format.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-r from-indigo-50 to-emerald-50 dark:from-indigo-900/20 dark:to-emerald-900/20 rounded-2xl p-6 border border-indigo-200 dark:border-indigo-700">
                <div className="flex items-center space-x-3 mb-4">
                  <Zap className="h-6 w-6 text-amber-500" />
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white">AI Features</h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>• Adaptive difficulty based on your performance</li>
                  <li>• Multiple question types (MCQ, T/F, Short Answer)</li>
                  <li>• Detailed explanations with analogies</li>
                  <li>• Smart content analysis and categorization</li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <GeneratedQuestions 
            questions={questions} 
            fileName={uploadedFile?.name || ''} 
            onStartQuiz={() => navigate('/quiz/generated')}
          />
        )}
      </div>
    </div>
  );
};

export default UploadPage;