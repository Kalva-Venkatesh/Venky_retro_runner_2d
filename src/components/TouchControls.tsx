import React from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Zap, Hand } from 'lucide-react';

interface TouchControlsProps {
  onInput: (action: 'left' | 'right' | 'jump' | 'crouch' | 'run' | 'wave', isPressed: boolean) => void;
}

export const TouchControls: React.FC<TouchControlsProps> = ({ onInput }) => {
  const bindTouch = (action: 'left' | 'right' | 'jump' | 'crouch' | 'run' | 'wave') => ({
    onTouchStart: (e: React.TouchEvent) => {
      e.preventDefault();
      onInput(action, true);
    },
    onTouchEnd: (e: React.TouchEvent) => {
      e.preventDefault();
      onInput(action, false);
    },
    onTouchCancel: (e: React.TouchEvent) => {
      e.preventDefault();
      onInput(action, false);
    },
    onMouseDown: (e: React.MouseEvent) => {
      e.preventDefault();
      onInput(action, true);
    },
    onMouseUp: (e: React.MouseEvent) => {
      e.preventDefault();
      onInput(action, false);
    },
    onMouseLeave: (e: React.MouseEvent) => {
      e.preventDefault();
      onInput(action, false);
    },
  });

  return (
    <div className="touch-controls absolute inset-x-0 pointer-events-none z-20 flex items-end justify-between select-none">
      {/* Left: Direction Pad */}
      <div className="flex items-center gap-2 pointer-events-auto">
        <button
          {...bindTouch('left')}
          aria-label="Move Left"
          className="w-14 h-14 rounded-2xl bg-slate-900/80 active:bg-slate-700/90 border border-slate-700 text-white flex items-center justify-center shadow-lg active:scale-95 transition-transform"
        >
          <ArrowLeft size={24} />
        </button>

        <button
          {...bindTouch('right')}
          aria-label="Move Right"
          className="w-14 h-14 rounded-2xl bg-slate-900/80 active:bg-slate-700/90 border border-slate-700 text-white flex items-center justify-center shadow-lg active:scale-95 transition-transform"
        >
          <ArrowRight size={24} />
        </button>

        <button
          {...bindTouch('crouch')}
          aria-label="Crouch"
          className="w-12 h-12 rounded-xl bg-slate-900/70 active:bg-slate-700 border border-slate-700 text-slate-300 flex items-center justify-center active:scale-95 transition-transform"
        >
          <ArrowDown size={20} />
        </button>
      </div>

      {/* Right: Actions (Jump, Sprint, Wave) */}
      <div className="flex items-center gap-2.5 pointer-events-auto">
        {/* Wave Action */}
        <button
          {...bindTouch('wave')}
          aria-label="Wave Greeting"
          title="Wave Greeting (E)"
          className="w-12 h-12 rounded-xl bg-sky-950/80 active:bg-sky-800 border border-sky-600/70 text-sky-300 flex items-center justify-center active:scale-95 transition-transform"
        >
          <Hand size={20} />
        </button>

        {/* Sprint / Run */}
        <button
          {...bindTouch('run')}
          aria-label="Sprint"
          title="Sprint (Shift)"
          className="w-12 h-12 rounded-xl bg-amber-950/80 active:bg-amber-800 border border-amber-600/70 text-amber-300 flex items-center justify-center active:scale-95 transition-transform"
        >
          <Zap size={20} />
        </button>

        {/* Jump */}
        <button
          {...bindTouch('jump')}
          aria-label="Jump"
          title="Jump (Space)"
          className="w-16 h-16 rounded-2xl bg-emerald-600/90 active:bg-emerald-500 border border-emerald-400 text-white flex items-center justify-center shadow-xl active:scale-95 transition-transform font-bold text-sm tracking-wider"
        >
          <ArrowUp size={28} />
        </button>
      </div>
    </div>
  );
};
