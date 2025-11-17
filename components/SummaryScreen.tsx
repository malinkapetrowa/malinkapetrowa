import React from 'react';

interface SummaryScreenProps {
  score: { correct: number; wrong: number };
  levelTitle: string;
  onPlayAgain: () => void;
  onBackToMenu: () => void;
}

const SummaryScreen: React.FC<SummaryScreenProps> = ({ score, levelTitle, onPlayAgain, onBackToMenu }) => {
  const total = score.correct + score.wrong;
  const percentage = total > 0 ? Math.round((score.correct / total) * 100) : 0;
  
  let performanceMessage = '';
  if (percentage === 100) {
    performanceMessage = 'Отлично! Всички отговори са верни!';
  } else if (percentage >= 80) {
    performanceMessage = 'Много добре! Почти перфектно!';
  } else if (percentage >= 50) {
    performanceMessage = 'Добра работа! Продължавай да тренираш.';
  } else {
    performanceMessage = 'Нуждаеш се от още практика. Не се отказвай!';
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-800 rounded-2xl shadow-2xl p-8 text-center">
        <h1 className="text-3xl font-bold text-cyan-400 mb-2">Нивото е завършено!</h1>
        <p className="text-slate-300 text-lg mb-6">{levelTitle}</p>
        
        <div className="my-8">
            <h2 className="text-xl text-slate-200 mb-4">Твоят резултат:</h2>
            <div className="flex justify-around">
                <div className="flex flex-col items-center">
                    <p className="text-5xl font-bold text-emerald-400">{score.correct}</p>
                    <p className="text-slate-400">Верни</p>
                </div>
                <div className="flex flex-col items-center">
                    <p className="text-5xl font-bold text-red-400">{score.wrong}</p>
                    <p className="text-slate-400">Грешни</p>
                </div>
            </div>
             <div className="w-full bg-slate-700 rounded-full h-4 mt-8">
                <div className="bg-emerald-500 h-4 rounded-full" style={{ width: `${percentage}%` }}></div>
            </div>
            <p className="mt-2 text-lg font-semibold">{percentage}% верни</p>
        </div>
        
        <p className="text-lg text-yellow-300 mb-8">{performanceMessage}</p>

        <div className="flex flex-col space-y-4">
          <button
            onClick={onPlayAgain}
            className="w-full py-3 px-6 bg-cyan-500 text-white font-bold text-lg rounded-lg shadow-lg hover:bg-cyan-600 transition-transform transform hover:scale-105"
          >
            Опитай Отново
          </button>
          <button
            onClick={onBackToMenu}
            className="w-full py-3 px-6 bg-slate-600 text-white font-bold text-lg rounded-lg hover:bg-slate-700 transition-colors"
          >
            Избор на ниво
          </button>
        </div>
      </div>
    </div>
  );
};

export default SummaryScreen;