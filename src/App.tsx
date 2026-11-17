/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GameCanvas } from './components/GameCanvas';
import { GameHUD } from './components/GameHUD';
import { TitleScreen } from './components/TitleScreen';
import { PauseModal } from './components/PauseModal';
import { VictoryModal } from './components/VictoryModal';
import { GameOverModal } from './components/GameOverModal';
import { TouchControls } from './components/TouchControls';
import { GameEngine } from './game/engine';
import { GameScreen, GameStats } from './types/game';
import { soundManager } from './audio/soundManager';
import { LEVELS } from './game/levels';
import { Smartphone } from 'lucide-react';

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('TITLE');
  const [selectedStage, setSelectedStage] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(soundManager.getMuted());
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(false);
  const [isPortrait, setIsPortrait] = useState<boolean>(false);
  const [showTouchControls, setShowTouchControls] = useState<boolean>(true);

  // Engine instance
  const engineRef = useRef<GameEngine | null>(null);

  // Active HUD state (synchronized from engine)
  const [stats, setStats] = useState<GameStats>({
    score: 0,
    coins: 0,
    gems: 0,
    enemiesStomped: 0,
    wavesDone: 0,
    timeSeconds: 0,
    stageStars: 3,
  });

  const [hudData, setHudData] = useState({
    hp: 3,
    maxHp: 3,
    hasShield: false,
    hasMagnet: false,
    magnetTimer: 0,
    hasSpeed: false,
    speedTimer: 0,
    stageTitle: 'Stage 1: Emerald Haven',
  });

  // Detect touch device
  useEffect(() => {
    const checkTouch = () => {
      return (
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia('(pointer: coarse)').matches
      );
    };
    const portraitQuery = window.matchMedia('(orientation: portrait)');
    const updateDeviceLayout = () => {
      setIsTouchDevice(checkTouch());
      setIsPortrait(portraitQuery.matches);
    };

    updateDeviceLayout();
    window.addEventListener('resize', updateDeviceLayout);
    portraitQuery.addEventListener('change', updateDeviceLayout);
    return () => {
      window.removeEventListener('resize', updateDeviceLayout);
      portraitQuery.removeEventListener('change', updateDeviceLayout);
    };
  }, []);

  useEffect(() => {
    if (screen !== 'PLAYING' || !isTouchDevice || !engineRef.current) return;
    if (isPortrait) {
      engineRef.current.pause();
    } else {
      engineRef.current.resume();
    }
  }, [screen, isTouchDevice, isPortrait]);

  // Sync HUD on stats update
  const handleStatsUpdate = useCallback((newStats: GameStats) => {
    setStats(newStats);
    if (engineRef.current) {
      setHudData(engineRef.current.getPlayerHUD());
    }
  }, []);

  // Global Escape key for Pause / Resume
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        if (screen === 'PLAYING') {
          if (engineRef.current) engineRef.current.pause();
          setScreen('PAUSED');
        } else if (screen === 'PAUSED') {
          if (engineRef.current) engineRef.current.resume();
          setScreen('PLAYING');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [screen]);

  // Handle stage start
  const handleStartGame = (stageIndex: number) => {
    setSelectedStage(stageIndex);
    setScreen('PLAYING');
    if (engineRef.current) {
      engineRef.current.loadStage(stageIndex);
      engineRef.current.start();
      setHudData(engineRef.current.getPlayerHUD());
    }
  };

  const handlePause = () => {
    if (engineRef.current) {
      engineRef.current.pause();
    }
    setScreen('PAUSED');
  };

  const handleResume = () => {
    if (engineRef.current) {
      engineRef.current.resume();
    }
    setScreen('PLAYING');
  };

  const handleRestart = () => {
    if (engineRef.current) {
      engineRef.current.restartStage();
    }
    setScreen('PLAYING');
  };

  const handleNextStage = () => {
    const nextIdx = (selectedStage + 1) % LEVELS.length;
    setSelectedStage(nextIdx);
    if (engineRef.current) {
      engineRef.current.nextStage();
    }
    setScreen('PLAYING');
  };

  const handleReturnToTitle = () => {
    if (engineRef.current) {
      engineRef.current.stop();
    }
    setScreen('TITLE');
  };

  const handleVictory = useCallback((finalStats: GameStats) => {
    setStats(finalStats);
    setScreen('VICTORY');
  }, []);

  const handleGameOver = useCallback(() => {
    setScreen('GAME_OVER');
  }, []);

  const handleTouchInput = (
    action: 'left' | 'right' | 'jump' | 'crouch' | 'run' | 'wave',
    isPressed: boolean
  ) => {
    if (engineRef.current) {
      engineRef.current.handleTouchInput(action, isPressed);
    }
  };

  return (
    <div className="relative w-screen h-[100dvh] overflow-hidden bg-slate-950 font-sans select-none">
      {/* 2D Platformer Canvas */}
      <GameCanvas
        onEngineReady={(engine) => {
          engineRef.current = engine;
          engine.loadStage(selectedStage);
        }}
        onStatsUpdate={handleStatsUpdate}
        onVictory={handleVictory}
        onGameOver={handleGameOver}
      />

      {/* Title Screen */}
      {screen === 'TITLE' && (
        <TitleScreen
          selectedStage={selectedStage}
          onSelectStage={setSelectedStage}
          onStart={handleStartGame}
          isMuted={isMuted}
          onToggleMute={() => setIsMuted(soundManager.getMuted())}
        />
      )}

      {/* Active Game HUD (During Playing or Paused) */}
      {(screen === 'PLAYING' || screen === 'PAUSED') && (
        <GameHUD
          stats={stats}
          hp={hudData.hp}
          maxHp={hudData.maxHp}
          hasShield={hudData.hasShield}
          hasMagnet={hudData.hasMagnet}
          magnetTimer={hudData.magnetTimer}
          hasSpeed={hudData.hasSpeed}
          speedTimer={hudData.speedTimer}
          stageTitle={hudData.stageTitle}
          isMuted={isMuted}
          onToggleMute={() => setIsMuted(soundManager.getMuted())}
          onPause={handlePause}
        />
      )}

      {/* On-Screen Touch Controls (shown on touch devices or always available during play) */}
      {screen === 'PLAYING' && showTouchControls && (
        <TouchControls onInput={handleTouchInput} />
      )}

      {screen === 'PLAYING' && isTouchDevice && isPortrait && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-slate-950/95 px-8 text-center">
          <div className="flex max-w-xs flex-col items-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
              <Smartphone size={30} className="rotate-90" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-300">Landscape recommended</p>
            <h2 className="mt-2 text-2xl font-black text-white">Rotate your device</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Turn your phone sideways to continue your expedition. The game is paused until you do.
            </p>
          </div>
        </div>
      )}

      {/* Pause Modal */}
      {screen === 'PAUSED' && (
        <PauseModal
          onResume={handleResume}
          onRestart={handleRestart}
          onMainMenu={handleReturnToTitle}
          isMuted={isMuted}
          onToggleMute={() => setIsMuted(soundManager.getMuted())}
        />
      )}

      {/* Victory Modal */}
      {screen === 'VICTORY' && (
        <VictoryModal
          stats={stats}
          hasNextStage={selectedStage < LEVELS.length - 1}
          onNextStage={handleNextStage}
          onRestart={handleRestart}
          onMainMenu={handleReturnToTitle}
        />
      )}

      {/* Game Over Modal */}
      {screen === 'GAME_OVER' && (
        <GameOverModal
          stats={stats}
          onRetry={handleRestart}
          onMainMenu={handleReturnToTitle}
        />
      )}
    </div>
  );
}
