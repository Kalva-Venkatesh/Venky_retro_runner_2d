import React, { useEffect, useRef } from 'react';
import { GameEngine } from '../game/engine';
import { GameStats } from '../types/game';

interface GameCanvasProps {
  onEngineReady: (engine: GameEngine) => void;
  onStatsUpdate: (stats: GameStats) => void;
  onVictory: (stats: GameStats) => void;
  onGameOver: () => void;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  onEngineReady,
  onStatsUpdate,
  onVictory,
  onGameOver,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<GameEngine | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set internal resolution
    const updateSize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      const rect = parent.getBoundingClientRect();
      // Ideal crisp internal resolution
      const targetAspect = 16 / 9;
      let width = rect.width;
      let height = rect.height;

      canvas.width = Math.max(960, Math.floor(width));
      canvas.height = Math.max(540, Math.floor(height));
    };

    updateSize();
    window.addEventListener('resize', updateSize);

    const engine = new GameEngine(canvas, {
      onStatsUpdate,
      onVictory,
      onGameOver,
    });

    engineRef.current = engine;
    onEngineReady(engine);

    return () => {
      window.removeEventListener('resize', updateSize);
      engine.stop();
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-slate-950 flex items-center justify-center">
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover block select-none pointer-events-auto"
        tabIndex={0}
      />
    </div>
  );
};
