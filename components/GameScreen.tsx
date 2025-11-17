import React, { useState, useEffect, useCallback } from 'react';
import { Level, Question } from '../types';
import { generateQuestionForLevel } from '../utils/gameLogic';

interface GameScreenProps {
  level: Level;
  timeLimit: number;
  onGameEnd: (score: { correct: number; wrong: number }) => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ level, timeLimit, onGameEnd }) => {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [score, setScore] = useState({ correct: 0, wrong: 0 });
  const [feedback, setFeedback] = useState<{ message: string; isCorrect: boolean } | null>(null);
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [isAnswered, setIsAnswered] = useState(false);

  const nextQuestion = useCallback(() => {
    if (questionIndex + 1 >= level.questions) {
      onGameEnd(score);
    } else {
      setQuestionIndex(prev => prev + 1);
      setIsAnswered(false);
      setFeedback(null);
      setSelectedAnswers([]);
      setTimeLeft(timeLimit);
    }
  }, [questionIndex, level.questions, onGameEnd, score, timeLimit]);

  useEffect(() => {
    setCurrentQuestion(generateQuestionForLevel(level.id, questionIndex));
  }, [level.id, questionIndex]);

  useEffect(() => {
    if (timeLimit > 0 && !isAnswered) {
      if (timeLeft === 0) {
        setScore(s => ({ ...s, wrong: s.wrong + 1 }));
        setFeedback({ message: `Времето изтече! ${currentQuestion?.explanation || ''}`, isCorrect: false });
        setIsAnswered(true);
        setTimeout(nextQuestion, 3000);
        return;
      }

      const timer = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [timeLeft, timeLimit, isAnswered, nextQuestion, currentQuestion]);


  const handleAnswer = (answer: boolean | number[]) => {
    if (isAnswered) return;
    setIsAnswered(true);

    let isCorrect = false;
    if (Array.isArray(answer)) {
        const correctAnswer = (currentQuestion?.correctAnswer as number[]).sort();
        isCorrect = answer.length === correctAnswer.length && answer.sort().every((val, idx) => val === correctAnswer[idx]);
    } else {
        isCorrect = answer === currentQuestion?.correctAnswer;
    }

    if (isCorrect) {
      setScore(s => ({ ...s, correct: s.correct + 1 }));
      setFeedback({ message: 'Правилно!', isCorrect: true });
    } else {
      setScore(s => ({ ...s, wrong: s.wrong + 1 }));
      setFeedback({ message: `Грешка! ${currentQuestion?.explanation || ''}`, isCorrect: false });
    }

    setTimeout(nextQuestion, isCorrect ? 1500 : 4000);
  };

  const toggleMultipleChoice = (option: number) => {
    if (isAnswered) return;
    setSelectedAnswers(prev => 
      prev.includes(option) ? prev.filter(a => a !== option) : [...prev, option]
    );
  };

  if (!currentQuestion) {
    return <div className="flex items-center justify-center min-h-screen">Зареждане...</div>;
  }

  const progress = ((questionIndex + 1) / level.questions) * 100;
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-white">
      <div className="w-full max-w-2xl bg-slate-800 rounded-2xl shadow-2xl p-6 md:p-8 relative">
        <div className="absolute top-4 left-4 right-4 h-2 bg-slate-700 rounded-full">
            <div className="h-full bg-cyan-500 rounded-full transition-all duration-500" style={{width: `${progress}%`}}></div>
        </div>

        <div className="flex justify-between items-center mt-8 mb-4">
          <div className="text-lg">
            <span className="font-bold text-cyan-400">{level.title}</span> - {level.description}
          </div>
          <div className="flex space-x-4">
            <span className="text-emerald-400 font-semibold">Верни: {score.correct}</span>
            <span className="text-red-400 font-semibold">Грешни: {score.wrong}</span>
          </div>
        </div>
        
        {timeLimit > 0 && (
            <div className="absolute top-4 right-6 text-xl font-bold text-yellow-400">
                {timeLeft}
            </div>
        )}

        <div className="text-center my-12">
            <p className="text-2xl text-slate-300 mb-4">
                {currentQuestion.type === 'yes-no' ? `Дели ли се числото на ${level.id === 1 ? 2 : level.id === 2 ? 10 : level.id === 3 ? 5 : level.id === 4 ? 3 : level.id === 8 ? 9 : 4}?` : `Избери всички верни делители:`}
            </p>
            <p className="text-7xl md:text-8xl font-bold tracking-tighter my-4 text-white">{currentQuestion.number}</p>
        </div>

        {feedback && (
          <div className={`text-center p-4 rounded-lg my-4 text-lg font-medium ${feedback.isCorrect ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}`}>
            {feedback.message}
          </div>
        )}

        {!feedback && (
          <div className="mt-8">
            {currentQuestion.type === 'yes-no' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button onClick={() => handleAnswer(true)} className="py-4 px-8 bg-slate-700 text-2xl font-bold rounded-lg hover:bg-emerald-600 transition-colors duration-200">Да</button>
                <button onClick={() => handleAnswer(false)} className="py-4 px-8 bg-slate-700 text-2xl font-bold rounded-lg hover:bg-red-600 transition-colors duration-200">Не</button>
              </div>
            ) : (
              <div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    {currentQuestion.divisors?.map(d => (
                        <button key={d} onClick={() => toggleMultipleChoice(d)} className={`py-4 px-6 rounded-lg text-2xl font-bold transition-all duration-200 ${selectedAnswers.includes(d) ? 'bg-cyan-500 text-white ring-2 ring-cyan-300' : 'bg-slate-700 hover:bg-slate-600'}`}>
                            {d}
                        </button>
                    ))}
                </div>
                <button onClick={() => handleAnswer(selectedAnswers)} className="w-full mt-4 py-4 px-8 bg-emerald-500 text-2xl font-bold rounded-lg hover:bg-emerald-600 transition-colors duration-200">Потвърди</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default GameScreen;