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
      if (rect.width <= 0 || rect.height <= 0) return;

      // Keep the game world's aspect ratio aligned with the visible viewport.
      const scale = Math.max(960 / rect.width, 540 / rect.height);
      canvas.width = Math.round(rect.width * scale);
      canvas.height = Math.round(rect.height * scale);
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    const resizeObserver = new ResizeObserver(updateSize);
    if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);

    const engine = new GameEngine(canvas, {
      onStatsUpdate,
      onVictory,
      onGameOver,
    });

    engineRef.current = engine;
    onEngineReady(engine);

    return () => {
      window.removeEventListener('resize', updateSize);
      resizeObserver.disconnect();
      engine.stop();
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-slate-950 flex items-center justify-center">
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover block select-none pointer-events-auto touch-none"
        tabIndex={0}
      />
    </div>
  );
};
