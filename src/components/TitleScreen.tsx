import React, { useEffect, useRef } from 'react';
import { Play, MapPin, Keyboard, Sparkles, Volume2, VolumeX, Shield, Zap, Flame, Compass, ChevronRight, Star } from 'lucide-react';
import { LEVELS } from '../game/levels';
import { soundManager } from '../audio/soundManager';

interface TitleScreenProps {
  onStart: (stageIndex: number) => void;
  selectedStage: number;
  onSelectStage: (index: number) => void;
  isMuted?: boolean;
  onToggleMute?: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  onStart,
  selectedStage,
  onSelectStage,
  isMuted = false,
  onToggleMute,
}) => {
  const stickerCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Render static character sticker once without any scrolling movement
  useEffect(() => {
    const canvas = stickerCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.src = '/assets/aistudio/Indian_Man_Animation_Spritesheet_e0782f09.png';
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Frame 0 of Idle: x: 252, y: 6, w: 51, h: 143
      const scale = 1.05;
      const dw = 51 * scale;
      const dh = 143 * scale;
      const dx = (canvas.width - dw) / 2;
      const dy = canvas.height - dh - 10;

      // Soft contact shadow under feet
      ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
      ctx.beginPath();
      ctx.ellipse(canvas.width / 2, canvas.height - 12, dw * 0.45, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Draw static, crisp character pose
      ctx.drawImage(img, 252, 6, 51, 143, dx, dy, dw, dh);
    };
  }, []);

  // Keyboard shortcut: Space or Enter starts game
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        onStart(selectedStage);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onStart, selectedStage]);

  const stageThemes: Record<string, { color: string; badge: string; difficulty: string; accent: string }> = {
    emerald: { color: 'text-emerald-400', badge: 'bg-emerald-950/80 text-emerald-300 border-emerald-800/80', difficulty: 'Beginner', accent: '#10b981' },
    sunset: { color: 'text-amber-400', badge: 'bg-amber-950/80 text-amber-300 border-amber-800/80', difficulty: 'Medium', accent: '#f59e0b' },
    citadel: { color: 'text-cyan-400', badge: 'bg-cyan-950/80 text-cyan-300 border-cyan-800/80', difficulty: 'Hard', accent: '#06b6d4' },
    caverns: { color: 'text-purple-400', badge: 'bg-purple-950/80 text-purple-300 border-purple-800/80', difficulty: 'Expert', accent: '#a855f7' },
    summit: { color: 'text-sky-400', badge: 'bg-sky-950/80 text-sky-300 border-sky-800/80', difficulty: 'Master', accent: '#38bdf8' },
    zenith: { color: 'text-yellow-400', badge: 'bg-yellow-950/80 text-yellow-300 border-yellow-800/80', difficulty: 'Ultimate', accent: '#eab308' },
  };

  const currentLevel = LEVELS[selectedStage] || LEVELS[0];
  const currentTheme = stageThemes[currentLevel.theme] || stageThemes.emerald;

  return (
    <div className="title-screen absolute inset-0 z-30 flex flex-col justify-between p-3 sm:p-6 md:p-8 bg-radial from-slate-900/95 via-[#070b14] to-[#04060a] text-slate-100 overflow-y-auto overflow-x-hidden select-none">
      {/* Background ambient grid & lighting */}
      <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:28px_28px]" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[340px] bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header Zone: Brand mark, Audio Toggle */}
      <div className="relative z-10 flex items-center justify-between w-full max-w-6xl mx-auto">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Compass size={18} />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-extrabold tracking-tight text-white text-base">AVAN</span>
            <span className="text-xs text-slate-400 font-mono-numbers">URBAN ODYSSEY · 2D PLATFORMER</span>
          </div>
        </div>

        {/* Status indicator & Audio Mute Button */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono-numbers text-slate-400 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>60 FPS PHYSICS</span>
            <span className="text-slate-600">·</span>
            <span>6 EXPEDITIONS</span>
          </div>

          {onToggleMute && (
            <button
              onClick={() => {
                soundManager.toggleMute();
                onToggleMute();
              }}
              title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
              className="p-2 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer"
            >
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
          )}
        </div>
      </div>

      {/* Main Centerpiece Area: Hero & Stage Selection */}
      <div className="title-main relative z-10 my-auto py-4 w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-5 lg:gap-12">
        {/* Left Column: Atmospheric Intro & Hero Showcase */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-lg">
          {/* Tagline kicker */}
          <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 mb-2 tracking-wide uppercase">
            <Sparkles size={14} />
            <span>PRECISION RUNNER & PLATFORM ADVENTURE</span>
          </div>

          {/* Title Lockup */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-none mb-3">
            AVAN <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-400">CHRONICLES</span>
          </h1>

          {/* Cinematic Storyline Intro */}
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 font-normal">
            Step into the boots of Avan, an agile urban parkourist navigating treacherous sky terraces,
            glowing crystal caverns, and celestial temple summits. Master momentum, bounce across moving lifts,
            stomp roaming sentries, and claim all celestial stars!
          </p>

          {/* Character Collectible Sticker Frame */}
          <div className="title-sticker relative group my-3">
            {/* White Vinyl Die-Cut Sticker Outer Border */}
            <div className="relative bg-gradient-to-b from-white via-slate-100 to-slate-200 p-1.5 rounded-2xl shadow-[0_16px_36px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.2)] -rotate-2 hover:rotate-0 transition-transform duration-300">
              {/* Inner Card Container */}
              <div className="bg-gradient-to-b from-slate-900 via-slate-950 to-[#070b14] rounded-xl p-3 flex flex-col items-center border border-slate-700/60 relative overflow-hidden">
                {/* Sticker Header Bar */}
                <div className="w-full flex items-center justify-between text-[10px] font-mono-numbers text-slate-400 mb-1.5 px-1 border-b border-slate-800/80 pb-1">
                  <span className="text-cyan-400 font-bold tracking-wider">HERO STICKER</span>
                  <span className="text-amber-400 font-semibold">★ NO. 001</span>
                </div>

                {/* Character Static Canvas Frame (No Scrolling Movement) */}
                <div className="relative w-[130px] h-[175px] flex items-center justify-center bg-radial from-cyan-950/40 via-transparent to-transparent rounded-lg">
                  <canvas
                    ref={stickerCanvasRef}
                    width={130}
                    height={175}
                    className="w-[130px] h-[175px] block select-none pointer-events-none"
                  />
                </div>

                {/* Sticker Nameplate Footer */}
                <div className="w-full mt-2 pt-1.5 border-t border-slate-800 flex items-center justify-between text-left">
                  <div>
                    <div className="text-xs font-black tracking-wide text-white">AVAN</div>
                    <div className="text-[10px] text-slate-400 font-mono-numbers">PARKOUR PROTAGONIST</div>
                  </div>
                  <div className="w-6 h-6 rounded-md bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <Sparkles size={12} />
                  </div>
                </div>

                {/* Holographic Glossy Corner Reflection */}
                <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-white/20 to-transparent pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Primary Launch Action */}
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <button
              onClick={() => onStart(selectedStage)}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black text-sm tracking-wider flex items-center justify-center gap-3 shadow-xl shadow-emerald-500/20 active:scale-95 transition-all cursor-pointer"
            >
              <Play size={18} className="fill-slate-950" />
              <span>LAUNCH STAGE 0{selectedStage + 1}</span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-slate-950/20 font-mono-numbers text-slate-900">
                SPACE
              </span>
            </button>
          </div>
        </div>

        {/* Right Column: 6-Stage Mission Hub */}
        <div className="w-full max-w-lg flex flex-col gap-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              SELECT EXPEDITION ({LEVELS.length} STAGES)
            </span>
            <span className="text-xs font-mono-numbers text-cyan-400 font-semibold">
              STAGE 0{selectedStage + 1} ACTIVE
            </span>
          </div>

          {/* Stage Grid */}
          <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
            {LEVELS.map((lvl, idx) => {
              const isSelected = selectedStage === idx;
              const themeInfo = stageThemes[lvl.theme] || stageThemes.emerald;
              const coinCount = lvl.collectibles.filter(c => c.type === 'coin').length;
              const gemCount = lvl.collectibles.filter(c => c.type === 'gem').length;

              return (
                <button
                  key={lvl.id}
                  onClick={() => onSelectStage(idx)}
                  className={`p-2.5 sm:p-3 rounded-xl text-left border transition-all cursor-pointer relative overflow-hidden group ${
                    isSelected
                      ? 'bg-slate-800/90 border-cyan-400 shadow-lg shadow-cyan-500/10 ring-1 ring-cyan-400'
                      : 'bg-slate-900/60 border-slate-800 hover:bg-slate-800/60 hover:border-slate-700 text-slate-400'
                  }`}
                >
                  {/* Subtle active glow stripe */}
                  {isSelected && (
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-emerald-400" />
                  )}

                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`text-[11px] font-bold font-mono-numbers tracking-wider ${isSelected ? 'text-cyan-300' : 'text-slate-500'}`}>
                      EXPEDITION 0{idx + 1}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded border font-medium ${themeInfo.badge}`}>
                      {themeInfo.difficulty}
                    </span>
                  </div>

                  <div className="font-bold text-sm text-slate-100 truncate group-hover:text-white transition-colors">
                    {lvl.title.replace(/Stage \d+:\s*/, '')}
                  </div>

                  <div className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                    {lvl.subtitle}
                  </div>

                  {/* Stage Metrics */}
                  <div className="flex items-center gap-3 mt-2 text-[10px] font-mono-numbers text-slate-400 pt-1.5 border-t border-slate-800/80">
                    <span className="text-amber-400 font-semibold">{coinCount} Coins</span>
                    <span>·</span>
                    <span className="text-sky-400 font-semibold">{gemCount} Gems</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Flat Control Hint Strip */}
      <div className="title-footer relative z-10 w-full max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 border-t border-slate-800/80 pt-3 gap-2">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
          <div className="flex items-center gap-1.5 text-slate-300 font-medium">
            <Keyboard size={14} className="text-cyan-400" />
            <span>CONTROLS:</span>
          </div>
          <span>A/D · Move</span>
          <span>·</span>
          <span>Space · Jump</span>
          <span>·</span>
          <span>Shift · Sprint</span>
          <span>·</span>
          <span>S · Crouch</span>
          <span>·</span>
          <span>E · Friendly Wave</span>
          <span>·</span>
          <span>Esc · Pause</span>
        </div>
        <div className="text-slate-500 font-mono-numbers text-[11px]">
          Keyboard & Multi-Touch Screen Supported
        </div>
      </div>
    </div>
  );
};
