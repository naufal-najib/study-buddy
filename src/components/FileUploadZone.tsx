import React, { useCallback } from 'react';
import { Upload, FileText, Image, Code, CheckCircle } from 'lucide-react';

interface FileUploadZoneProps {
  onFileUpload: (file: File) => void;
  isProcessing: boolean;
  uploadedFile: File | null;
}

const FileUploadZone: React.FC<FileUploadZoneProps> = ({ onFileUpload, isProcessing, uploadedFile }) => {
  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      onFileUpload(files[0]);
    }
  }, [onFileUpload]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onFileUpload(files[0]);
    }
  };

  const getFileIcon = (fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'pdf': return <FileText className="h-8 w-8 text-red-500" />;
      case 'doc':
      case 'docx': return <FileText className="h-8 w-8 text-blue-500" />;
      case 'jpg':
      case 'jpeg':
      case 'png':
      case 'gif': return <Image className="h-8 w-8 text-green-500" />;
      case 'js':
      case 'ts':
      case 'py':
      case 'java':
      case 'cpp': return <Code className="h-8 w-8 text-purple-500" />;
      default: return <FileText className="h-8 w-8 text-gray-500" />;
    }
  };

  if (uploadedFile && !isProcessing) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
        <div className="text-center">
          <div className="inline-flex items-center space-x-3 p-6 bg-emerald-50 dark:bg-emerald-900/30 rounded-2xl border border-emerald-200 dark:border-emerald-700 mb-6">
            <CheckCircle className="h-8 w-8 text-emerald-500" />
            <div className="text-left">
              <h3 className="text-lg font-bold text-emerald-800 dark:text-emerald-400">File Uploaded Successfully!</h3>
              <p className="text-sm text-emerald-600 dark:text-emerald-500">Ready to generate AI questions</p>
            </div>
          </div>
          
          <div className="flex items-center justify-center space-x-4 mb-6">
            {getFileIcon(uploadedFile.name)}
            <div className="text-left">
              <div className="font-semibold text-gray-800 dark:text-white">{uploadedFile.name}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
              </div>
            </div>
          </div>

          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            Upload Another File
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      className="relative bg-white dark:bg-gray-800 rounded-2xl p-12 shadow-lg border-3 border-dashed border-gray-300 dark:border-gray-600 hover:border-indigo-400 dark:hover:border-indigo-500 transition-all duration-300 group cursor-pointer"
    >
      <input
        type="file"
        onChange={handleFileInput}
        accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,.js,.ts,.py,.java,.cpp"
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        disabled={isProcessing}
      />
      
      <div className="text-center">
        <div className="inline-flex p-4 bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
          <Upload className="h-12 w-12 text-white" />
        </div>
        
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
          Drop your study materials here
        </h3>
        
        <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-md mx-auto">
          Upload PDF, Word documents, images, or code files and let AI create personalized quizzes for you
        </p>

        <div className="flex items-center justify-center space-x-6 text-sm text-gray-500 dark:text-gray-400 mb-6">
          <div className="flex items-center space-x-2">
            <FileText className="h-4 w-4" />
            <span>PDF, DOC</span>
          </div>
          <div className="flex items-center space-x-2">
            <Image className="h-4 w-4" />
            <span>Images</span>
          </div>
          <div className="flex items-center space-x-2">
            <Code className="h-4 w-4" />
            <span>Code Files</span>
          </div>
        </div>

        <button
          disabled={isProcessing}
          className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-emerald-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-emerald-700 transition-all duration-200 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Choose Files
        </button>
      </div>
    </div>
  );
};

export default FileUploadZone;