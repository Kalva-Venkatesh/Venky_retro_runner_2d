import React from 'react';
import { GameStats } from '../types/game';
import { Star, Play, RotateCcw, Home, Trophy, Coins, Sparkles, Footprints, Hand, Timer } from 'lucide-react';

interface VictoryModalProps {
  stats: GameStats;
  hasNextStage: boolean;
  onNextStage: () => void;
  onRestart: () => void;
  onMainMenu: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  stats,
  hasNextStage,
  onNextStage,
  onRestart,
  onMainMenu,
}) => {
  return (
    <div className="absolute inset-0 z-40 bg-slate-950/85 flex items-center justify-center p-4 select-none">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl flex flex-col items-center text-center">
        {/* Victory Badge */}
        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-3">
          <Trophy size={28} />
        </div>

        <h2 className="text-2xl font-black text-white tracking-wide mb-1">
          STAGE CLEARED!
        </h2>
        <p className="text-xs text-slate-400 mb-6">
          Tremendous run, Avan reached the golden sanctuary!
        </p>

        {/* Star Rating */}
        <div className="flex items-center gap-3 mb-6">
          {[1, 2, 3].map((star) => (
            <div
              key={star}
              className={`p-2 rounded-xl transition-all ${
                star <= stats.stageStars
                  ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40 scale-110'
                  : 'bg-slate-800/40 text-slate-700 border border-slate-800 scale-95'
              }`}
            >
              <Star
                size={28}
                className={star <= stats.stageStars ? 'fill-amber-400' : 'fill-transparent'}
              />
            </div>
          ))}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-2.5 w-full mb-6 font-mono-numbers text-xs">
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <div className="flex items-center gap-1.5 text-slate-400">
              <Coins size={14} className="text-amber-400" />
              <span>Coins</span>
            </div>
            <span className="font-bold text-slate-100">{stats.coins}</span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <div className="flex items-center gap-1.5 text-slate-400">
              <Sparkles size={14} className="text-sky-400" />
              <span>Gems</span>
            </div>
            <span className="font-bold text-slate-100">{stats.gems}</span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <div className="flex items-center gap-1.5 text-slate-400">
              <Footprints size={14} className="text-rose-400" />
              <span>Stomped</span>
            </div>
            <span className="font-bold text-slate-100">{stats.enemiesStomped}</span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <div className="flex items-center gap-1.5 text-slate-400">
              <Hand size={14} className="text-cyan-400" />
              <span>Waves</span>
            </div>
            <span className="font-bold text-slate-100">{stats.wavesDone}</span>
          </div>

          <div className="col-span-2 flex items-center justify-between p-3.5 rounded-xl bg-slate-950/90 border border-emerald-500/30 text-sm">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <Trophy size={16} />
              <span>Total Score</span>
            </div>
            <span className="font-black text-emerald-300 text-base">
              {stats.score.toLocaleString()} pts
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2.5 w-full">
          {hasNextStage ? (
            <button
              onClick={onNextStage}
              className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-emerald-500/20 active:scale-98"
            >
              <span>Next Stage</span>
              <Play size={18} className="fill-slate-950" />
            </button>
          ) : (
            <div className="py-2.5 px-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold text-xs mb-1">
              GRAND CHAMPION! ALL STAGES COMPLETED!
            </div>
          )}

          <div className="flex items-center gap-2 w-full">
            <button
              onClick={onRestart}
              className="flex-1 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-slate-700"
            >
              <RotateCcw size={14} />
              <span>Replay</span>
            </button>

            <button
              onClick={onMainMenu}
              className="flex-1 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-slate-700"
            >
              <Home size={14} />
              <span>Stages</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
