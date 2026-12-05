import React from 'react';
import { GameStats } from '../types/game';
import { Volume2, VolumeX, Pause, Heart, Sparkles, Coins, Trophy, Zap, Magnet, Shield } from 'lucide-react';
import { soundManager } from '../audio/soundManager';

interface GameHUDProps {
  stats: GameStats;
  hp: number;
  maxHp: number;
  hasShield: boolean;
  hasMagnet: boolean;
  magnetTimer: number;
  hasSpeed: boolean;
  speedTimer: number;
  stageTitle: string;
  isMuted: boolean;
  onToggleMute: () => void;
  onPause: () => void;
}

export const GameHUD: React.FC<GameHUDProps> = ({
  stats,
  hp,
  maxHp,
  hasShield,
  hasMagnet,
  magnetTimer,
  hasSpeed,
  speedTimer,
  stageTitle,
  isMuted,
  onToggleMute,
  onPause,
}) => {
  return (
    <div className="game-hud absolute inset-0 pointer-events-none select-none p-4 md:p-6 flex flex-col justify-between z-10">
      {/* Top Header Cluster */}
      <div className="game-hud-top flex items-start justify-between gap-4">
        {/* Left: Health & Powerups */}
        <div className="flex flex-col gap-2">
          {/* Health Hearts */}
          <div className="flex items-center gap-1.5 bg-slate-950/80 px-3 py-2 rounded-lg border border-slate-800 shadow-sm pointer-events-auto">
            {Array.from({ length: maxHp }).map((_, i) => (
              <Heart
                key={i}
                size={18}
                className={`transition-transform duration-200 ${
                  i < hp
                    ? 'text-rose-500 fill-rose-500 scale-100'
                    : 'text-slate-700 fill-transparent scale-90'
                }`}
              />
            ))}
            <span className="ml-2 text-xs font-mono-numbers text-slate-400">
              {hp}/{maxHp}
            </span>
          </div>

          {/* Active Powerup Badges */}
          <div className="flex items-center gap-2">
            {hasShield && (
              <div className="flex items-center gap-1 bg-cyan-950/90 text-cyan-300 border border-cyan-700/60 text-xs px-2.5 py-1 rounded-md">
                <Shield size={13} />
                <span className="font-semibold">SHIELD</span>
              </div>
            )}
            {hasMagnet && (
              <div className="flex items-center gap-1 bg-purple-950/90 text-purple-300 border border-purple-700/60 text-xs px-2.5 py-1 rounded-md font-mono-numbers">
                <Magnet size={13} />
                <span>MAG {Math.ceil(magnetTimer)}s</span>
              </div>
            )}
            {hasSpeed && (
              <div className="flex items-center gap-1 bg-amber-950/90 text-amber-300 border border-amber-700/60 text-xs px-2.5 py-1 rounded-md font-mono-numbers">
                <Zap size={13} />
                <span>SPD {Math.ceil(speedTimer)}s</span>
              </div>
            )}
          </div>
        </div>

        {/* Center: Stage Title */}
        <div className="hidden sm:flex items-center gap-2 bg-slate-950/80 px-4 py-1.5 rounded-lg border border-slate-800 text-xs text-slate-300 font-medium tracking-wide">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>{stageTitle}</span>
        </div>

        {/* Right: Metrics & Controls */}
        <div className="flex items-center gap-3">
          {/* Stats Cluster */}
          <div className="game-hud-stats flex items-center gap-3 bg-slate-950/80 px-3.5 py-2 rounded-lg border border-slate-800 shadow-sm text-xs font-mono-numbers">
            {/* Coins */}
            <div className="flex items-center gap-1.5 text-amber-400">
              <Coins size={15} />
              <span>{stats.coins}</span>
            </div>

            <span className="text-slate-700">|</span>

            {/* Gems */}
            <div className="flex items-center gap-1.5 text-sky-400">
              <Sparkles size={15} />
              <span>{stats.gems}</span>
            </div>

            <span className="game-hud-score-divider text-slate-700">|</span>

            {/* Score */}
            <div className="game-hud-score flex items-center gap-1.5 text-slate-200">
              <Trophy size={15} className="text-emerald-400" />
              <span>{stats.score.toLocaleString()}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1.5 pointer-events-auto">
            <button
              onClick={() => {
                soundManager.toggleMute();
                onToggleMute();
              }}
              title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
              aria-label={isMuted ? 'Unmute Sound' : 'Mute Sound'}
              className="p-2 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 transition-colors"
            >
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>

            <button
              onClick={onPause}
              title="Pause Game (Esc)"
              aria-label="Pause Game (Esc)"
              className="p-2 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 transition-colors"
            >
              <Pause size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Hint Strip */}
      <div className="game-hud-footer flex items-center justify-between text-xs text-slate-400 font-mono-numbers tracking-tight">
        <div className="hidden md:flex items-center gap-3 bg-slate-950/70 px-3 py-1 rounded-md border border-slate-800/80">
          <span>A/D · Move</span>
          <span>·</span>
          <span>Shift · Sprint</span>
          <span>·</span>
          <span>Space · Jump</span>
          <span>·</span>
          <span>S · Crouch</span>
          <span>·</span>
          <span>E · Wave Bonus</span>
        </div>
        <div className="ml-auto bg-slate-950/70 px-3 py-1 rounded-md border border-slate-800/80">
          Time: {Math.floor(stats.timeSeconds)}s
        </div>
      </div>
    </div>
  );
};
