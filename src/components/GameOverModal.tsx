import React from 'react';
import { GameStats } from '../types/game';
import { RotateCcw, Home, Skull, Coins, Sparkles, Trophy } from 'lucide-react';

interface GameOverModalProps {
  stats: GameStats;
  onRetry: () => void;
  onMainMenu: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  stats,
  onRetry,
  onMainMenu,
}) => {
  return (
    <div className="absolute inset-0 z-40 bg-slate-950/85 flex items-center justify-center p-4 select-none">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 max-w-sm w-full shadow-2xl flex flex-col items-center text-center">
        {/* Skull Icon */}
        <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-500 flex items-center justify-center mb-3">
          <Skull size={28} />
        </div>

        <h2 className="text-xl font-black text-white tracking-wide mb-1">
          EXPEDITION ENDED
        </h2>
        <p className="text-xs text-slate-400 mb-6">
          Avan stumbled on the path. Dust yourself off and try again!
        </p>

        {/* Stats summary */}
        <div className="flex items-center justify-around w-full p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 mb-6 font-mono-numbers text-xs">
          <div className="flex items-center gap-1.5 text-amber-400">
            <Coins size={14} />
            <span>{stats.coins}</span>
          </div>
          <span className="text-slate-700">|</span>
          <div className="flex items-center gap-1.5 text-sky-400">
            <Sparkles size={14} />
            <span>{stats.gems}</span>
          </div>
          <span className="text-slate-700">|</span>
          <div className="flex items-center gap-1.5 text-slate-200">
            <Trophy size={14} className="text-emerald-400" />
            <span>{stats.score.toLocaleString()}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2.5 w-full">
          <button
            onClick={onRetry}
            className="w-full py-3 px-4 rounded-xl bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-lg shadow-rose-500/20 active:scale-98"
          >
            <RotateCcw size={16} />
            <span>Try Again</span>
          </button>

          <button
            onClick={onMainMenu}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer border border-slate-700"
          >
            <Home size={14} />
            <span>Return to Title Screen</span>
          </button>
        </div>
      </div>
    </div>
  );
};
