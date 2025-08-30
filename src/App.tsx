import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { GameProvider } from './contexts/GameContext';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import QuizPage from './pages/QuizPage';
import UploadPage from './pages/UploadPage';
import ProgressPage from './pages/ProgressPage';
import LeaderboardPage from './pages/LeaderboardPage';
import Navbar from './components/Navbar';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <GameProvider>
          <Router>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/dashboard" element={
                  <>
                    <Navbar />
                    <Dashboard />
                  </>
                } />
                <Route path="/quiz/:id?" element={
                  <>
                    <Navbar />
                    <QuizPage />
                  </>
                } />
                <Route path="/upload" element={
                  <>
                    <Navbar />
                    <UploadPage />
                  </>
                } />
                <Route path="/progress" element={
                  <>
                    <Navbar />
                    <ProgressPage />
                  </>
                } />
                <Route path="/leaderboard" element={
                  <>
                    <Navbar />
                    <LeaderboardPage />
                  </>
                } />
              </Routes>
            </div>
          </Router>
        </GameProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;