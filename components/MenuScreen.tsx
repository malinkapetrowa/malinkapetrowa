import React from 'react';
import { Level } from '../types';
import { LEVELS, TIME_OPTIONS } from '../constants';

interface MenuScreenProps {
  onStartGame: (level: Level, timeLimit: number) => void;
}

const MenuScreen: React.FC<MenuScreenProps> = ({ onStartGame }) => {
  const [selectedLevel, setSelectedLevel] = React.useState<Level>(LEVELS[0]);
  const [selectedTime, setSelectedTime] = React.useState<number>(TIME_OPTIONS[0]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-4xl text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-cyan-400 mb-2">Делимост</h1>
        <p className="text-lg md:text-xl text-slate-300 mb-8">Изберете ниво и тествайте знанията си!</p>

        <div className="bg-slate-800 rounded-xl shadow-2xl p-6 md:p-8">
          <h2 className="text-2xl font-semibold text-white mb-6">Избери Ниво</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-8">
            {LEVELS.map((level) => (
              <button
                key={level.id}
                onClick={() => setSelectedLevel(level)}
                className={`p-2 rounded-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-cyan-500/50 flex items-center justify-center text-center h-24 ${
                  selectedLevel.id === level.id
                    ? 'bg-cyan-500 text-white shadow-lg'
                    : 'bg-slate-700 hover:bg-slate-600'
                }`}
              >
                <span className="text-sm font-semibold leading-tight">{level.description}</span>
              </button>
            ))}
          </div>

          <div className="max-w-md mx-auto mb-8">
            <h2 className="text-2xl font-semibold text-white mb-6">Време за отговор</h2>
            <div className="flex justify-center items-center bg-slate-700 rounded-full p-1 space-x-1">
              {TIME_OPTIONS.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`w-full py-2 px-4 rounded-full transition-colors duration-200 text-sm font-medium focus:outline-none ${
                    selectedTime === time ? 'bg-cyan-500 text-white' : 'hover:bg-slate-600'
                  }`}
                >
                  {time === 0 ? 'Без време' : `${time} сек`}
                </button>
              ))}
            </div>
          </div>
          
          <button
            onClick={() => onStartGame(selectedLevel, selectedTime)}
            className="w-full max-w-md py-4 px-8 bg-emerald-500 text-white font-bold text-xl rounded-lg shadow-lg hover:bg-emerald-600 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-emerald-500/50"
          >
            Старт
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuScreen;