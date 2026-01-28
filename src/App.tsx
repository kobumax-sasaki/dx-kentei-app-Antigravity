import { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Quiz } from './pages/Quiz';
import { Result } from './pages/Result';
import { Syllabus } from './pages/Syllabus';
import { useQuiz } from './hooks/useQuiz';
import { useHistory } from './hooks/useHistory';
import { saveSession, loadSession, clearSession, hasSession } from './utils/storage';
import questionsData from './data/questions.json';
import type { Question } from './types';

// Cast JSON data to typed array
const allQuestions = questionsData as Question[];

function App() {
  const [screen, setScreen] = useState<'home' | 'quiz' | 'result' | 'syllabus'>('home');
  const [mode, setMode] = useState<'practice' | 'exam'>('practice');
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [timeLeft, setTimeLeft] = useState<number | null>(null); // Seconds
  const [sessionExists, setSessionExists] = useState(false);

  // Check session on mount or screen change
  useEffect(() => {
    setSessionExists(hasSession());
  }, [screen]);

  const { history, saveResult } = useHistory();
  const {
    currentIndex,
    currentQuestion,
    totalQuestions,
    isFinished,
    answers,
    submitAnswer,
    restoreQuizState,
    timeUp,
    restartQuiz,
    calculateScore
  } = useQuiz(activeQuestions, mode);

  // Resume Quiz
  const handleResume = () => {
    const session = loadSession();
    if (session) {
      setMode(session.mode);
      setActiveQuestions(session.questions);
      setTimeLeft(session.timeLeft);
      restoreQuizState(session.currentIndex, session.answers);
      setScreen('quiz');
    }
  };

  // Suspend Quiz
  const handleSuspend = () => {
    if (mode === 'exam') {
      saveSession({
        mode,
        questions: activeQuestions,
        currentIndex,
        answers,
        timeLeft,
        timestamp: Date.now()
      });
      setSessionExists(true);
      // Go to result screen based on user request (Show checklist)
      setScreen('result');
    } else {
      setScreen('home');
    }
  };

  // Quit Quiz (Finish Early)
  const handleQuit = () => {
    // Treat as finished but don't save to history (or maybe separate logic).
    // For now, clear session and show result as requested.
    clearSession();
    setSessionExists(false);
    setScreen('result');
  };

  // Initialize quiz when starting
  const handleStart = (selectedMode: 'practice' | 'exam') => {
    clearSession();
    setSessionExists(false);

    setMode(selectedMode);
    setTimeLeft(selectedMode === 'exam' ? 60 * 60 : null); // 60 minutes for exam

    // Determine target count
    const targetCount = selectedMode === 'exam' ? 120 : 60;

    // Shuffle base questions
    const items = [...allQuestions].sort(() => 0.5 - Math.random());

    // Generate questions by looping if needed
    const questions: Question[] = [];
    while (questions.length < targetCount) {
      questions.push(...items);
    }

    setActiveQuestions(questions.slice(0, targetCount));

    restartQuiz();
    setScreen('quiz');
  };

  // Timer Effect
  useEffect(() => {
    if (screen !== 'quiz' || mode !== 'exam' || timeLeft === null) return;

    if (timeLeft <= 0) {
      timeUp();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [screen, mode, timeLeft, timeUp]);

  // Handle quiz finish
  useEffect(() => {
    if (isFinished && screen === 'quiz') {
      const score = calculateScore();
      saveResult({
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        score,
        total: totalQuestions,
        mode
      });
      clearSession();
      setSessionExists(false);
      setScreen('result');
    }
  }, [isFinished, screen, calculateScore, saveResult, totalQuestions, mode]);

  const handleRetry = () => {
    handleStart(mode);
  };

  return (
    <Layout>
      {screen === 'home' && (
        <Home
          history={history}
          onStart={handleStart}
          onResume={sessionExists ? handleResume : undefined}
          onSyllabus={() => setScreen('syllabus')}
        />
      )}

      {screen === 'syllabus' && (
        <Syllabus onBack={() => setScreen('home')} />
      )}

      {screen === 'quiz' && currentQuestion && (
        <Quiz
          question={currentQuestion}
          currentIndex={currentIndex}
          totalQuestions={totalQuestions}
          onAnswer={submitAnswer}
          timeLeft={timeLeft}
          onSuspend={mode === 'exam' ? handleSuspend : undefined}
          onQuit={handleQuit}
        />
      )}

      {screen === 'result' && (
        <Result
          score={calculateScore()}
          total={totalQuestions}
          questions={activeQuestions}
          allQuestions={allQuestions}
          userAnswers={answers}
          onRetry={handleRetry}
          onHome={() => setScreen('home')}
        />
      )}
    </Layout>
  );
}

export default App;
